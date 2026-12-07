/* 01-lab-sim.js — learning curves, early stopping, generalisation gap. */
(function (root) {
'use strict';
var BIO = root.BIO || (typeof globalThis !== 'undefined' ? globalThis.BIO : null);
if (!BIO || !BIO.sims) { return; }
var NP=100,BS=10;
function lcg(s){return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function nrm(r){var s=0;for(var i=0;i<12;i++)s+=r();return s-6;}
function sig(x){return 1.7*Math.tanh(1.3*x)+0.35*Math.sin(1.9*x);}
function loss(t,H,S){var s=0,f,e,i,j;for(i=0;i<S.length;i++){f=t[3*H];for(j=0;j<H;j++)f+=t[2*H+j]*Math.tanh(t[j]*S[i][0]+t[H+j]);e=f-S[i][1];s+=e*e;}return s/S.length;}
function mk(n,sg,r){var a=[],x;for(var i=0;i<n;i++){x=-3+6*(i+0.5)/n;a.push([x,sig(x)+sg*nrm(r)]);}return a;}
function data(sg,fr){
var r=lcg(20240117),i,x,A=[],nT=Math.max(6,Math.round(fr*NP));
for(i=0;i<nT;i++){x=-3+6*((i*37)%NP)/(NP-1);A.push([x,sig(x)+sg*nrm(r)]);}
return {A:A,B:mk(60,sg,r),C:mk(40,sg,r)};
}
function train(d,H,eta,ep){
var P=3*H+1,N=d.A.length,i,j,e,s,b,n,o,x,y,f,dO,dh,gn,sc,tl,vl;
var t=new Float64Array(P),g=Array(P),h=Array(H);
var r=lcg(7654321),a1=Math.sqrt(6/(1+H)),a2=Math.sqrt(6/(H+1));
for(j=0;j<H;j++){t[j]=(2*r()-1)*a1;t[H+j]=(2*r()-1)*0.8;t[2*H+j]=(2*r()-1)*a2;}
var tr=[],va=[],bv=Infinity,bt=Infinity,be=1,best=null;
for(e=1;e<=ep;e++){
var off=(e*7)%N;
for(s=0;s<N;s+=BS){
n=Math.min(BS,N-s);
for(j=0;j<P;j++)g[j]=0;
for(b=0;b<n;b++){
o=(off+s+b)%N;x=d.A[o][0];y=d.A[o][1];f=t[3*H];
for(j=0;j<H;j++){h[j]=Math.tanh(t[j]*x+t[H+j]);f+=t[2*H+j]*h[j];}
dO=2*(f-y)/n;
for(j=0;j<H;j++){g[2*H+j]+=dO*h[j];dh=dO*t[2*H+j]*(1-h[j]*h[j]);g[j]+=dh*x;g[H+j]+=dh;}
g[3*H]+=dO;
}
for(j=0,gn=0;j<P;j++)gn+=g[j]*g[j];
gn=Math.sqrt(gn);sc=gn>1?1/gn:1;
for(j=0;j<P;j++)t[j]-=eta*sc*g[j];
}
tl=loss(t,H,d.A);vl=loss(t,H,d.B);
if(!isFinite(tl)||!isFinite(vl))break;
tr.push(tl);va.push(vl);
if(vl<bv){bv=vl;bt=tl;be=e;best=t.slice();}
}
if(!best){best=t.slice();be=1;bv=va.length?va[0]:1;bt=tr.length?tr[0]:1;}
if(tr.length<2){tr=[bt,bt];va=[bv,bv];}
return {tr:tr,va:va,best:best,bv:bv,bt:bt,be:be};
}
BIO.sims.register({
id:'overfitting-lab-sim',
name:'Learning curves, early stopping and the generalisation gap',
topic:'Model training and validation',
topicIds:['model-training-and-validation','neural-networks-for-biology','ml-foundations-and-methods'],
description:'Training loss keeps falling while validation loss turns upward: the plot marks where overfitting starts and where to stop.',
model:'<p>MLP with \\(W\\) \\(\\tanh\\) units, mini-batch gradient descent (batch 10) on \\(y(x) = 1.7\\tanh(1.3x) + 0.35\\sin(1.9x)\\), \\(x \\in [-3,3]\\), with label noise \\(y_i = y(x_i) + \\sigma z_i\\). Loss \\(L(\\theta) = \\frac{1}{N}\\sum_i (y_i - f_\\theta(x_i))^2\\); update \\(\\theta_{t+1} = \\theta_t - \\eta \\nabla_\\theta L\\), the gradient rescaled to unit length, so no step exceeds \\(\\eta\\). Early stopping keeps \\(t^* = \\operatorname{argmin}_t L_{val}(t)\\); the generalisation gap is \\(\\mathrm{Gap}(t) = L_{val}(t) - L_{train}(t)\\). The net is \\(1 \\to W \\to 1\\): \\(3W+1\\) parameters. Fixed seeds make runs reproducible.</p>',
params:[
{id:'eta',label:'Learning rate',symbol:'η',min:0.05,max:0.8,step:0.01,value:0.3,unit:'',description:'Step size η; large η amplifies batch noise and jitters the curve.'},
{id:'width',label:'Hidden width',symbol:'W',min:4,max:64,step:1,value:32,unit:'',description:'Hidden neurons (3 parameters each); capacity memorises noise.'},
{id:'sigma',label:'Label noise',symbol:'σ',min:0,max:0.5,step:0.01,value:0.3,unit:'',description:'SD of label noise; σ = 0 cannot be overfitted, larger σ raises test RMSE.'},
{id:'epochs',label:'Epochs',symbol:'T',min:10,max:500,step:10,value:400,unit:'',description:'Training length; epochs past t* only widen the gap.'},
{id:'trainFrac',label:'Training fraction',symbol:'f',min:0.2,max:0.9,step:0.01,value:0.4,unit:'',description:'Fraction of the 100-point pool trained on; fewer points fit noise.'}
],
compute:function(p){
var H=p.width|0,T=p.epochs|0;
var d=data(p.sigma,p.trainFrac),res=train(d,H,p.eta,T);
var tr=res.tr,va=res.va,ran=tr.length,i;
var gap=res.bv-res.bt,rmse=Math.sqrt(loss(res.best,H,d.C));
var tOvf=ran;
for(i=res.be;i<ran;i++){if(va[i]>1.05*res.bv){tOvf=i+1;break;}}
var tp=[],vp=[],gp=[];
for(i=0;i<ran;i++){tp.push([i+1,tr[i]]);vp.push([i+1,va[i]]);gp.push([i+1,va[i]-tr[i]]);}
return {
scalars:[
['Best epoch t*',res.be,'','t* = argmin_t L_val(t)'],
['Overfitting starts at epoch',tOvf,'','first t > t* with L_val(t) > 1.05·L_val(t*)'],
['Train loss at t*',res.bt,'','L(θ(t*)) = (1/N)·Σ(y_i − f(x_i))²'],
['Val loss at t*',res.bv,'','L_val(t*)'],
['Generalisation gap at t*',gap,'','Gap(t) = L_val(t) − L_train(t)'],
['Test RMSE at t*',rmse,'','RMSE = √((1/M)·Σ(y_i − f(x_i))²)'],
['Train loss at T',tr[ran-1],'','L(θ(T))'],
['Val loss at T',va[ran-1],'','L_val(T)'],
['Parameters',3*H+1,'','3W + 1']
].map(function(a){return {label:a[0],value:a[1],unit:a[2],formula:a[3]};}),
plots:[
{
title:'Training and validation loss against epoch',
xLabel:'Epoch t',
yLabel:'Loss (MSE, dimensionless)',
series:[
{label:'Training loss',points:tp,color:'#0e7490'},
{label:'Validation loss',points:vp,color:'#d97706'}
],
markers:[
{x:res.be,y:res.bv,label:'t* (stop here)'},
{x:tOvf,y:va[tOvf-1],label:va[tOvf-1]>1.05*res.bv?'overfitting starts':'last epoch'}
],
refLines:[{y:p.sigma*p.sigma,label:'noise floor σ²',color:'#94a3b8'}]
},
{
title:'Generalisation gap against epoch',
xLabel:'Epoch t',
yLabel:'Gap = L_val − L_train',
series:[{label:'Generalisation gap',points:gp,color:'#be123c'}],
markers:[{x:res.be,y:gap,label:'gap at t*'}]
}
]
};
},
observations:[
'Training loss falls all run; validation loss falls only until t*, then turns upward — where overfitting starts and where early stopping should cut the run.',
'By the last epoch the training loss is below the noise floor σ² but the validation loss is above it: the label noise has been memorised.',
'Widening the hidden layer lowers the training loss at t* but raises the gap; more σ or fewer training points widen it further.',
'At η = 0.05 the curve creeps down; at η = 0.8 it jitters and settles at a higher training loss, since batch noise is multiplied by the step size. T = 10 under-trains the net; T = 500 kept to the end gives the lowest training loss and one of the worst validation losses.'
],
conclusions:[
'Early stopping at t* = argmin_t L_val(t) is a regulariser: it trades a slightly worse training loss for a lower validation loss.',
'Gap(t) = L_val(t) − L_train(t) is the price of capacity: it grows with hidden width and label noise, and shrinks with more training data.',
'The validation set decides when to stop; the test set is used once at the end, where the last epoch would be worse.'
]
});
})(typeof window !== 'undefined' ? window : globalThis);
