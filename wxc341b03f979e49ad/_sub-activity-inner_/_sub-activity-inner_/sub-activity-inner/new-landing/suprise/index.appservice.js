$gwx5_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_8 || [];
function gz$gwx5_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content'])
Z([[6],[[7],[3,'supriseCoupon']],[3,'title']])
Z([[2,'==='],[[6],[[6],[[7],[3,'supriseCoupon']],[3,'couponList']],[3,'length']],[1,1]])
Z([3,'coupon-1'])
Z([[8],'coupons',[[6],[[7],[3,'supriseCoupon']],[3,'couponList']]])
Z([3,'coupon'])
Z([[9],[[9],[[8],'buttonName',[[6],[[7],[3,'supriseCoupon']],[3,'buttonName']]],[[8],'showTime',[[6],[[6],[[7],[3,'timeCount']],[1,0]],[3,'showTime']]]],[[8],'threeDay',[[6],[[6],[[6],[[7],[3,'supriseCoupon']],[3,'couponList']],[1,0]],[3,'threeDay']]]])
Z([3,'go-use'])
Z([[2,'==='],[[6],[[6],[[7],[3,'supriseCoupon']],[3,'couponList']],[3,'length']],[1,2]])
Z([3,'coupon-2'])
Z([[9],[[8],'coupons',[[6],[[7],[3,'supriseCoupon']],[3,'couponList']]],[[8],'timeCount',[[7],[3,'timeCount']]]])
Z(z[5])
Z([[8],'buttonName',[[6],[[7],[3,'supriseCoupon']],[3,'buttonName']]])
Z(z[7])
Z([[2,'>'],[[6],[[6],[[7],[3,'supriseCoupon']],[3,'couponList']],[3,'length']],[1,2]])
Z([3,'coupon-n'])
Z(z[10])
Z(z[5])
Z(z[12])
Z(z[7])
Z(z[5])
Z([3,'index'])
Z(z[5])
Z([[7],[3,'coupons']])
Z([3,'coupon.couponConfigId'])
Z([a,[3,'coupon-content '],[[2,'?:'],[[2,'>='],[[6],[[7],[3,'coupons']],[3,'length']],[1,2]],[1,'coupon-content-2'],[1,'coupon-content-1']]])
Z([[2,'==='],[[6],[[7],[3,'coupons']],[3,'length']],[1,1]])
Z([[9],[[9],[[8],'showTime',[[6],[[6],[[7],[3,'timeCount']],[[7],[3,'index']]],[3,'showTime']]],[[8],'threeDay',[[6],[[7],[3,'coupon']],[3,'threeDay']]]],[[8],'type',[1,'mult']]])
Z([3,'time-show'])
Z(z[7])
Z([3,'goUse'])
Z([3,'go-use-btn'])
Z([[9],[[9],[[8],'showTime',[[7],[3,'showTime']]],[[8],'threeDay',[[7],[3,'threeDay']]]],[[8],'type',[1,'single']]])
Z(z[28])
Z(z[28])
Z([[2,'&&'],[[7],[3,'showTime']],[[6],[[7],[3,'showTime']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_8=true;
var x=['./sub-activity-inner/new-landing/suprise/index.wxml'];d_[x[0]]={}
d_[x[0]]["coupon"]=function(e,s,r,gg){
var z=gz$gwx5_XC_8_1()
var b=x[0]+':coupon'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-landing/suprise/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_n('view')
_rz(z,oH,'class',25,fE,oD,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,26,fE,oD,gg)){cI.wxVkey=1
}
else{cI.wxVkey=2
var oJ=_v()
_(cI,oJ)
var lK=_oz(z,28,fE,oD,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,27,fE,oD,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],1,2483)
}
cI.wxXCkey=1
_(cF,oH)
return cF
}
oB.wxXCkey=2
_2z(z,23,xC,e,s,gg,oB,'coupon','index','coupon.couponConfigId')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["go-use"]=function(e,s,r,gg){
var z=gz$gwx5_XC_8_1()
var b=x[0]+':go-use'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-landing/suprise/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',30,'class',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=_oz(z,33,e,s,gg)
var fE=_gd(x[0],oD,e_,d_)
if(fE){
var cF=_1z(z,32,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[0],1,2759)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["time-show"]=function(e,s,r,gg){
var z=gz$gwx5_XC_8_1()
var b=x[0]+':time-show'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/new-landing/suprise/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,35,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_8_1()
var oND=_n('view')
_rz(z,oND,'class',0,e,s,gg)
var lOD=_v()
_(oND,lOD)
if(_oz(z,1,e,s,gg)){lOD.wxVkey=1
}
var aPD=_v()
_(oND,aPD)
if(_oz(z,2,e,s,gg)){aPD.wxVkey=1
var bSD=_n('view')
_rz(z,bSD,'class',3,e,s,gg)
var oTD=_v()
_(bSD,oTD)
var xUD=_oz(z,5,e,s,gg)
var oVD=_gd(x[0],xUD,e_,d_)
if(oVD){
var fWD=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
oTD.wxXCkey=3
oVD(fWD,fWD,oTD,gg)
gg.f=cur_globalf
}
else _w(xUD,x[0],1,324)
var cXD=_v()
_(bSD,cXD)
var hYD=_oz(z,7,e,s,gg)
var oZD=_gd(x[0],hYD,e_,d_)
if(oZD){
var c1D=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
cXD.wxXCkey=3
oZD(c1D,c1D,cXD,gg)
gg.f=cur_globalf
}
else _w(hYD,x[0],1,467)
_(aPD,bSD)
}
var tQD=_v()
_(oND,tQD)
if(_oz(z,8,e,s,gg)){tQD.wxVkey=1
var o2D=_n('view')
_rz(z,o2D,'class',9,e,s,gg)
var l3D=_v()
_(o2D,l3D)
var a4D=_oz(z,11,e,s,gg)
var t5D=_gd(x[0],a4D,e_,d_)
if(t5D){
var e6D=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
l3D.wxXCkey=3
t5D(e6D,e6D,l3D,gg)
gg.f=cur_globalf
}
else _w(a4D,x[0],1,742)
var b7D=_v()
_(o2D,b7D)
var o8D=_oz(z,13,e,s,gg)
var x9D=_gd(x[0],o8D,e_,d_)
if(x9D){
var o0D=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
b7D.wxXCkey=3
x9D(o0D,o0D,b7D,gg)
gg.f=cur_globalf
}
else _w(o8D,x[0],1,896)
_(tQD,o2D)
}
var eRD=_v()
_(oND,eRD)
if(_oz(z,14,e,s,gg)){eRD.wxVkey=1
var fAE=_n('view')
_rz(z,fAE,'class',15,e,s,gg)
var cBE=_v()
_(fAE,cBE)
var hCE=_oz(z,17,e,s,gg)
var oDE=_gd(x[0],hCE,e_,d_)
if(oDE){
var cEE=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
cBE.wxXCkey=3
oDE(cEE,cEE,cBE,gg)
gg.f=cur_globalf
}
else _w(hCE,x[0],1,1088)
var oFE=_v()
_(fAE,oFE)
var lGE=_oz(z,19,e,s,gg)
var aHE=_gd(x[0],lGE,e_,d_)
if(aHE){
var tIE=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
oFE.wxXCkey=3
aHE(tIE,tIE,oFE,gg)
gg.f=cur_globalf
}
else _w(lGE,x[0],1,1242)
_(eRD,fAE)
}
lOD.wxXCkey=1
aPD.wxXCkey=1
tQD.wxXCkey=1
eRD.wxXCkey=1
_(r,oND)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_8";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-landing/suprise/index.wxml'] = [$gwx5_XC_8, './sub-activity-inner/new-landing/suprise/index.wxml'];else __wxAppCode__['sub-activity-inner/new-landing/suprise/index.wxml'] = $gwx5_XC_8( './sub-activity-inner/new-landing/suprise/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-landing/suprise/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-landing/suprise/index.js";define("sub-activity-inner/new-landing/suprise/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/defineProperty"),o=require("../../../utils/timeTool.js"),i=require("../../../api/analytics.js").event,a={properties:{supriseCoupon:{type:Object,value:{}},autoCloseTime:{type:Number,value:-1},from:{type:String,value:""},Lxparams:{type:Object,value:{}}},data:{timeCount:[],isShow:!0},ready:function(){this.handleCouponTimeShow(this.data.supriseCoupon.couponList||[]),this.__log("view","b_waimai_74zvu4h6_mv")},methods:{closeDialog:function(){this.triggerEvent("onCloseSupirseClick")},onCloseClick:function(){this.__log("click","b_waimai_p73hsip6_mc"),this.closeDialog()},goUse:function(){this.__log("click","b_waimai_r0vdyepc_mc"),this.closeDialog()},handleCouponTimeShow:function(e){var i=this;e.forEach((function(e,a){var n=e.threeDay,c=e.etime;if(i.data.timeCount[a]||i.setData(t({},"timeCount[".concat(a,"]"),{})),n){if(!c||Number(c)<0)return;e.countTime=c;var s=(0,o.formatSeconds)({showCountDown:!0,seconds:c,HH_high_limit:72}),r=s.HH,l=s.MM,u=s.SS;i.setData(t({},"timeCount[".concat(a,"].showTime"),[r,l,u])),o.interval.clearInterval(i.countDownInterval),e.countDownInterval=o.interval.setInterval((function(){if(e.countTime-=1,e.countTime<=0)o.interval.clearInterval(e.countDownInterval);else{var n=(0,o.formatSeconds)({seconds:e.countTime,HH_high_limit:72});0===n.DD&&i.setData(t({},"timeCount[".concat(a,"].showTime"),[n.HH,n.MM,n.SS]))}}),1e3)}else i.data.timeCount[a]||i.setData(t({},"timeCount[".concat(a,"]"),{})),i.setData(t({},"timeCount[".concat(a,"].showTime"),"有效期至".concat(c)))}))},__log:function(t,o){try{i({event_type:t,val_bid:o,val_lab:e({cancel_from:this.data.from},this.data.Lxparams)}),console.log("__log 埋点成功",o)}catch(e){console.log("__log 埋点失败",e)}}}};require("../../../npm/@sgfe/sg-replace-comp/index.js").component(a);
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-landing/suprise/index.js'});require("sub-activity-inner/new-landing/suprise/index.js");