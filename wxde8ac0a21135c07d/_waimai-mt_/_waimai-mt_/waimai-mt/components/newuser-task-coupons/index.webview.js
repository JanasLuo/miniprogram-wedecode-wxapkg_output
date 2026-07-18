$gwx65_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_24 || [];
function gz$gwx65_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'countdown'])
Z([3,'countdown-line'])
Z([3,'num'])
Z([a,[[6],[[7],[3,'time']],[3,'day']]])
Z([3,'word'])
Z([3,'天'])
Z(z[2])
Z([a,[[6],[[7],[3,'time']],[3,'hour']]])
Z(z[4])
Z([3,'时'])
Z(z[2])
Z([a,[[6],[[7],[3,'time']],[3,'minutes']]])
Z(z[4])
Z([3,'分后失效'])
Z([3,'coupon'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'clickCouponIndex']]],[1,'onClickCoupon'],[1,'']])
Z([a,[3,'redpac '],[[2,'?:'],[[2,'<'],[[6],[[7],[3,'coupon']],[3,'strategyStatus']],[1,2]],[1,'close-redpac'],[1,'open-redpac']]])
Z([[7],[3,'index']])
Z([a,[3,'left: '],[[6],[[6],[[7],[3,'position']],[3,'leftList']],[[7],[3,'index']]]])
Z([[2,'>='],[[7],[3,'index']],[1,1]])
Z([3,'concat-line'])
Z([[6],[[6],[[7],[3,'constant']],[3,'lineMap']],[[6],[[7],[3,'coupon']],[3,'strategyStatus']]])
Z([a,[3,'width: '],[[6],[[7],[3,'position']],[3,'concatWidth']]])
Z([a,[3,'price-line '],[[2,'?:'],[[2,'<'],[[6],[[7],[3,'coupon']],[3,'strategyStatus']],[1,2]],[1,'white'],[1,'red']]])
Z([3,'rmb'])
Z([3,'¥'])
Z([3,'price-int'])
Z([a,[[6],[[12],[[6],[[7],[3,'format']],[3,'splitPrice']],[[5],[[6],[[7],[3,'coupon']],[3,'couponAmount']]]],[1,1]]])
Z([3,'price-float'])
Z([a,[[6],[[12],[[6],[[7],[3,'format']],[3,'splitPrice']],[[5],[[6],[[7],[3,'coupon']],[3,'couponAmount']]]],[1,2]]])
Z([a,[3,'bubble '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'coupon']],[3,'couponStatus']],[1,0]],[1,'dark'],[1,'light']],[3,' '],[[2,'?:'],[[2,'&&'],[[7],[3,'showAnimation']],[[2,'==='],[[7],[3,'index']],[[7],[3,'clickCouponIndex']]]],[1,'bubble-animation'],[1,'']]])
Z([a,[3,' '],[[6],[[7],[3,'coupon']],[3,'couponName']],[3,' ']])
Z([a,[3,'triangle '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'coupon']],[3,'couponStatus']],[1,0]],[1,'dark-border'],[1,'light-border']]])
Z([[2,'==='],[[7],[3,'countdownIndex']],[[7],[3,'index']]])
Z([[8],'time',[[7],[3,'time']]])
Z(z[0])
Z([3,'coupon-container'])
Z([a,[3,'top: '],[[6],[[7],[3,'position']],[3,'top']]])
Z([[7],[3,'couponList']])
Z(z[17])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'coupon',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'time',[[7],[3,'time']]]],[[8],'countdownIndex',[[7],[3,'countdownIndex']]]],[[8],'clickCouponIndex',[[7],[3,'clickCouponIndex']]]],[[8],'position',[[7],[3,'position']]]],[[8],'showAnimation',[[7],[3,'showAnimation']]]])
Z(z[14])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_24=true;
var x=['./waimai-mt/components/newuser-task-coupons/index.wxml'];d_[x[0]]={}
d_[x[0]]["countdown"]=function(e,s,r,gg){
var z=gz$gwx65_XC_24_1()
var b=x[0]+':countdown'
r.wxVkey=b
gg.f=$gdc(f_["./waimai-mt/components/newuser-task-coupons/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_n('text')
_rz(z,xC,'class',2,e,s,gg)
var oD=_oz(z,3,e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_n('text')
_rz(z,fE,'class',4,e,s,gg)
var cF=_oz(z,5,e,s,gg)
_(fE,cF)
_(oB,fE)
var hG=_n('text')
_rz(z,hG,'class',6,e,s,gg)
var oH=_oz(z,7,e,s,gg)
_(hG,oH)
_(oB,hG)
var cI=_n('text')
_rz(z,cI,'class',8,e,s,gg)
var oJ=_oz(z,9,e,s,gg)
_(cI,oJ)
_(oB,cI)
var lK=_n('text')
_rz(z,lK,'class',10,e,s,gg)
var aL=_oz(z,11,e,s,gg)
_(lK,aL)
_(oB,lK)
var tM=_n('text')
_rz(z,tM,'class',12,e,s,gg)
var eN=_oz(z,13,e,s,gg)
_(tM,eN)
_(oB,tM)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["coupon"]=function(e,s,r,gg){
var z=gz$gwx65_XC_24_1()
var b=x[0]+':coupon'
r.wxVkey=b
gg.f=$gdc(f_["./waimai-mt/components/newuser-task-coupons/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',15,'class',1,'data-index',2,'style',3],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,19,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'image',['class',20,'src',1,'style',2],[],e,s,gg)
_(xC,fE)
}
var cF=_n('view')
_rz(z,cF,'class',23,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',24,e,s,gg)
var oH=_oz(z,25,e,s,gg)
_(hG,oH)
_(cF,hG)
var cI=_n('view')
_rz(z,cI,'class',26,e,s,gg)
var oJ=_oz(z,27,e,s,gg)
_(cI,oJ)
_(cF,cI)
var lK=_n('view')
_rz(z,lK,'class',28,e,s,gg)
var aL=_oz(z,29,e,s,gg)
_(lK,aL)
_(cF,lK)
_(oB,cF)
var tM=_n('view')
_rz(z,tM,'class',30,e,s,gg)
var eN=_oz(z,31,e,s,gg)
_(tM,eN)
var bO=_n('view')
_rz(z,bO,'class',32,e,s,gg)
_(tM,bO)
_(oB,tM)
var oD=_v()
_(oB,oD)
if(_oz(z,33,e,s,gg)){oD.wxVkey=1
var oP=_v()
_(oD,oP)
var xQ=_oz(z,35,e,s,gg)
var oR=_gd(x[0],xQ,e_,d_)
if(oR){
var fS=_1z(z,34,e,s,gg) || {}
var cur_globalf=gg.f
oP.wxXCkey=3
oR(fS,fS,oP,gg)
gg.f=cur_globalf
}
else _w(xQ,x[0],4,962)
}
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_24_1()
var h1P=_mz(z,'view',['class',36,'style',1],[],e,s,gg)
var o2P=_v()
_(h1P,o2P)
var c3P=function(l5P,o4P,a6P,gg){
var e8P=_v()
_(a6P,e8P)
var b9P=_oz(z,41,l5P,o4P,gg)
var o0P=_gd(x[0],b9P,e_,d_)
if(o0P){
var xAQ=_1z(z,40,l5P,o4P,gg) || {}
var cur_globalf=gg.f
e8P.wxXCkey=3
o0P(xAQ,xAQ,e8P,gg)
gg.f=cur_globalf
}
else _w(b9P,x[0],5,138)
return a6P
}
o2P.wxXCkey=2
_2z(z,38,c3P,e,s,gg,o2P,'item','index','{{index}}')
_(r,h1P)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_24";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/components/newuser-task-coupons/index.wxml'] = [$gwx65_XC_24, './waimai-mt/components/newuser-task-coupons/index.wxml'];else __wxAppCode__['waimai-mt/components/newuser-task-coupons/index.wxml'] = $gwx65_XC_24( './waimai-mt/components/newuser-task-coupons/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['waimai-mt/components/newuser-task-coupons/index.wxss'] = setCssToHead([".",[1],"coupon-container{left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:100%}\n.",[1],"open-redpac{background:url(https://p0.meituan.net/travelcube/75ba415986dd0af3cd82950921e0e29b7336.png) no-repeat}\n.",[1],"close-redpac{background:url(https://p1.meituan.net/travelcube/c7a8cbf321c95cf3197bcb96da55663811855.png) no-repeat}\n.",[1],"redpac{background-size:100% auto;height:",[0,118],";top:",[0,68],";width:",[0,106],"}\n.",[1],"bubble,.",[1],"redpac{position:absolute}\n.",[1],"bubble{border-radius:",[0,17],";color:#fff;font-family:PingFangSC-Medium;font-size:",[0,20],";height:",[0,34],";left:50%;line-height:",[0,34],";padding:0 ",[0,20],";text-align:center;top:",[0,-41],";-webkit-transform:translateX(-50%);transform:translateX(-50%);white-space:nowrap}\n.",[1],"dark{background:#ff624c}\n.",[1],"light{background:rgba(255,98,76,.6)}\n.",[1],"triangle{border:",[0,6]," solid hsla(0,0%,100%,0);border-top-color:rgba(255,98,76,.6);height:0;left:50%;position:absolute;-webkit-transform:translateX(",[0,-6],");transform:translateX(",[0,-6],");width:0}\n.",[1],"dark-border{border-color:#ff624c hsla(0,0%,100%,0) hsla(0,0%,100%,0)}\n.",[1],"light-border{border-color:rgba(255,98,76,.6) hsla(0,0%,100%,0) hsla(0,0%,100%,0)}\n.",[1],"countdown-line{left:50%;position:absolute;top:",[0,116],";-webkit-transform:translateX(-50%);transform:translateX(-50%);white-space:nowrap}\n.",[1],"countdown-line .",[1],"num{color:#fb4e44;font-family:PingFangSC-Semibold;font-size:",[0,26],";line-height:",[0,20],";text-align:center}\n.",[1],"countdown-line .",[1],"word{color:#fb4e44;font-family:PingFangSC-Regular;font-size:",[0,20],";line-height:",[0,22],"}\n.",[1],"price-line{-webkit-box-pack:center;-webkit-box-align:baseline;-webkit-align-items:baseline;align-items:baseline;display:-webkit-box;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;left:50%;position:absolute;top:",[0,20],";-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"red{color:#fb4e44}\n.",[1],"white{color:#fff}\n.",[1],"rmb{font-family:PingFangSC-Medium;font-size:",[0,20],";letter-spacing:0;line-height:",[0,20],";margin-right:",[0,4],"}\n.",[1],"price-float{font-size:",[0,24],"}\n.",[1],"price-float,.",[1],"price-int{font-family:PingFangSC-Medium;line-height:",[0,36],"}\n.",[1],"price-int{font-size:",[0,36],"}\n.",[1],"bubble-animation{-webkit-animation-delay:1s;animation-delay:1s;-webkit-animation-duration:3s;animation-duration:3s;-webkit-animation-iteration-count:infinite;animation-iteration-count:infinite;-webkit-animation-name:transforming;animation-name:transforming}\n@-webkit-keyframes transforming{0%{-webkit-transform:translate(-50%) scale(1);transform:translate(-50%) scale(1)}\n5%{-webkit-transform:translate(-50%,10.8%) scale(.96);transform:translate(-50%,10.8%) scale(.96)}\n10%{-webkit-transform:translate(-50%) scale(1);transform:translate(-50%) scale(1)}\n20%{-webkit-transform:translate(-50%) scale(1);transform:translate(-50%) scale(1)}\n25%{-webkit-transform:translate(-50%,10.8%) scale(.96);transform:translate(-50%,10.8%) scale(.96)}\n30%{-webkit-transform:translate(-50%) scale(1);transform:translate(-50%) scale(1)}\nto{-webkit-transform:translate(-50%) scale(1);transform:translate(-50%) scale(1)}\n}@keyframes transforming{0%{-webkit-transform:translate(-50%) scale(1);transform:translate(-50%) scale(1)}\n5%{-webkit-transform:translate(-50%,10.8%) scale(.96);transform:translate(-50%,10.8%) scale(.96)}\n10%{-webkit-transform:translate(-50%) scale(1);transform:translate(-50%) scale(1)}\n20%{-webkit-transform:translate(-50%) scale(1);transform:translate(-50%) scale(1)}\n25%{-webkit-transform:translate(-50%,10.8%) scale(.96);transform:translate(-50%,10.8%) scale(.96)}\n30%{-webkit-transform:translate(-50%) scale(1);transform:translate(-50%) scale(1)}\nto{-webkit-transform:translate(-50%) scale(1);transform:translate(-50%) scale(1)}\n}.",[1],"concat-line{height:",[0,8],";position:absolute;right:",[0,104],";top:",[0,50],"}\n",],undefined,{path:"./waimai-mt/components/newuser-task-coupons/index.wxss"});
}