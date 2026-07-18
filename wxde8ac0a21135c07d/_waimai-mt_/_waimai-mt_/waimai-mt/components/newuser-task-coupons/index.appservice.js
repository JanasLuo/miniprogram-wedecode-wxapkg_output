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
Z([3,'coupon'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'clickCouponIndex']]],[1,'onClickCoupon'],[1,'']])
Z([a,[3,'redpac '],[[2,'?:'],[[2,'<'],[[6],[[7],[3,'coupon']],[3,'strategyStatus']],[1,2]],[1,'close-redpac'],[1,'open-redpac']]])
Z([[7],[3,'index']])
Z([a,[3,'left: '],[[6],[[6],[[7],[3,'position']],[3,'leftList']],[[7],[3,'index']]]])
Z([[2,'>='],[[7],[3,'index']],[1,1]])
Z([3,'concat-line'])
Z([[6],[[6],[[7],[3,'constant']],[3,'lineMap']],[[6],[[7],[3,'coupon']],[3,'strategyStatus']]])
Z([a,[3,'width: '],[[6],[[7],[3,'position']],[3,'concatWidth']]])
Z([[2,'==='],[[7],[3,'countdownIndex']],[[7],[3,'index']]])
Z([[8],'time',[[7],[3,'time']]])
Z(z[0])
Z([[7],[3,'couponList']])
Z(z[4])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'coupon',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'time',[[7],[3,'time']]]],[[8],'countdownIndex',[[7],[3,'countdownIndex']]]],[[8],'clickCouponIndex',[[7],[3,'clickCouponIndex']]]],[[8],'position',[[7],[3,'position']]]],[[8],'showAnimation',[[7],[3,'showAnimation']]]])
Z(z[1])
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
var oB=_mz(z,'view',['bind:tap',2,'class',1,'data-index',2,'style',3],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,6,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'image',['class',7,'src',1,'style',2],[],e,s,gg)
_(xC,fE)
}
var oD=_v()
_(oB,oD)
if(_oz(z,10,e,s,gg)){oD.wxVkey=1
var cF=_v()
_(oD,cF)
var hG=_oz(z,12,e,s,gg)
var oH=_gd(x[0],hG,e_,d_)
if(oH){
var cI=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
cF.wxXCkey=3
oH(cI,cI,cF,gg)
gg.f=cur_globalf
}
else _w(hG,x[0],4,962)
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
var hQL=_v()
_(r,hQL)
var oRL=function(oTL,cSL,lUL,gg){
var tWL=_v()
_(lUL,tWL)
var eXL=_oz(z,16,oTL,cSL,gg)
var bYL=_gd(x[0],eXL,e_,d_)
if(bYL){
var oZL=_1z(z,15,oTL,cSL,gg) || {}
var cur_globalf=gg.f
tWL.wxXCkey=3
bYL(oZL,oZL,tWL,gg)
gg.f=cur_globalf
}
else _w(eXL,x[0],5,138)
return lUL
}
hQL.wxXCkey=2
_2z(z,13,oRL,e,s,gg,hQL,'item','index','{{index}}')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/components/newuser-task-coupons/index.wxml'] = [$gwx65_XC_24, './waimai-mt/components/newuser-task-coupons/index.wxml'];else __wxAppCode__['waimai-mt/components/newuser-task-coupons/index.wxml'] = $gwx65_XC_24( './waimai-mt/components/newuser-task-coupons/index.wxml' );
	;__wxRoute = "waimai-mt/components/newuser-task-coupons/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/components/newuser-task-coupons/index.js";define("waimai-mt/components/newuser-task-coupons/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../mt-app-adaptor.js").Component,e=require("../../npm/babel/runtime7_2_0/helpers/interopRequireDefault.js")(require("../../utils/countdown.js"));t({properties:{showAnimation:{type:Boolean,value:!1},couponList:{type:Object,value:{},observer:function(t){var n=this;if(t&&3===t.length){var o=t.findIndex((function(t){return t.strategyStatus<2}));this.setData({clickCouponIndex:o});var i=t[0].strategyStatus<2?-1:t.findIndex((function(t){return t.strategyStatus<2&&t.strategyRemainTime>0}));-1!==i&&(this.countdown&&this.countdown.stop(),this.countdown=new e.default({timeRemain:t[i].strategyRemainTime,separate:60}),this.countdown.start((function(t){n.setTime(t)}))),this.setData({countdownIndex:i})}}},position:{type:Object,value:{leftList:["71rpx","292rpx","513rpx"],top:0,concatWidth:"121rpx"}}},detached:function(){this.countdown&&this.countdown.stop()},data:{countdownIndex:-1,time:{},isNewuser:!1,clickCouponIndex:-1},methods:{setTime:function(t){this.setData({time:t})},onClickCoupon:function(t){this.triggerEvent("clickCoupon",t.currentTarget.dataset)}},countdown:{}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/components/newuser-task-coupons/index.js'});require("waimai-mt/components/newuser-task-coupons/index.js");