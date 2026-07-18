$gwx57_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_44 || [];
function gz$gwx57_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'visit-gift-container'])
Z([[7],[3,'showCouponIcon']])
Z([[4],[[5],[1,'mobile']]])
Z([3,'handleLogin'])
Z([3,'closeVisitGift'])
Z([3,'toggleSubscribeMask'])
Z([3,'showRule'])
Z([[7],[3,'detail']])
Z([[7],[3,'showGiftPop']])
Z([[7],[3,'source']])
Z(z[6])
Z([[6],[[7],[3,'detail']],[3,'shopName']])
Z([[7],[3,'ruleVisible']])
Z([[6],[[7],[3,'detail']],[3,'typeRule']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_44=true;
var x=['./packages/async-minor/components/shop-pop-manager/components/visit-gift/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_44_1()
var oPI=_n('view')
_rz(z,oPI,'class',0,e,s,gg)
var lQI=_v()
_(oPI,lQI)
if(_oz(z,1,e,s,gg)){lQI.wxVkey=1
var aRI=_mz(z,'c',['authTypeList',2,'bind:next',1],[],e,s,gg)
_(lQI,aRI)
}
var tSI=_mz(z,'a',['bind:close',4,'bind:toggle-subscribe-mask',1,'bind:toggleRules',2,'detail',3,'show',4,'source',5],[],e,s,gg)
_(oPI,tSI)
var eTI=_mz(z,'b',['bind:toggleRules',10,'shopName',1,'show',2,'typeRule',3],[],e,s,gg)
_(oPI,eTI)
lQI.wxXCkey=1
lQI.wxXCkey=3
_(r,oPI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/index.wxml'] = [$gwx57_XC_44, './packages/async-minor/components/shop-pop-manager/components/visit-gift/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/index.wxml'] = $gwx57_XC_44( './packages/async-minor/components/shop-pop-manager/components/visit-gift/index.wxml' );
	;__wxRoute = "packages/async-minor/components/shop-pop-manager/components/visit-gift/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/shop-pop-manager/components/visit-gift/index.js";define("packages/async-minor/components/shop-pop-manager/components/visit-gift/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("7Pl9",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"7Pl9":function(t,e,o){o.r(e);var i=o("Fcif"),s=o("rqVN"),r=o("BoIy"),a=o("Jth9"),h=o("ayAB"),n=o("3cdT"),c=o("Yfvy"),l=o("JxL/"),d=getApp(),{logger:g}=d;Object(s.b)({behaviors:[l.a],properties:{source:{type:Number,value:null}},data:{showGiftPop:!1,showCouponIcon:!1,ruleVisible:!1,detail:{}},attached(){this.cloudLoggerInfo=Object(c.b)("shop_ad_pop",Object(i.a)({},this.getCloudLoggerInfo("enter_shop"))),this.joinVisitGift()},detached(){this.iconController&&this.iconController.destroy(this)},methods:{getAdImageInfo:()=>"",sendViewLogger(){g&&g.log({et:"view",ei:"Ad_view",en:"图片广告曝光",si:d.getKdtId(),params:Object(i.a)({component:"popup_ad"},this.cloudLoggerInfo)})},joinVisitGift(t){void 0===t&&(t=!1);var{source:e}=this.data,o=d.getKdtId();Object(h.b)(e).then(t=>{var e=Object(a.a)(t,o);this.setYZData({showGiftPop:!0,detail:e}),this.sendViewLogger()}).catch(e=>{var i,{code:s}=e;if(t||s===n.c.ASYNC_SEND){var h=Object(a.a)({},o,s);return this.setYZData({showGiftPop:!0,detail:h}),void this.sendViewLogger()}s===n.c.BIND_MOBILE&&(this.setYZData({showCouponIcon:!0}),this.iconController=null==(i=new r.a)?void 0:i.setIcon(this,{priority:70,height:48,cb:[t=>{this.setYZData({bottom:t+"px"})},t=>{this.setYZData({goaway:t})}]}));this.triggerEvent("close-pop",{currentShow:this.data.showCouponIcon})})},closeVisitGift(t,e){void 0===e&&(e=!1),this.setYZData({showGiftPop:!1}),e||this.triggerEvent("close-pop",{currentShow:!1,isRealClose:!0})},showRule(t){this.setYZData({ruleVisible:t.detail})},handleLogin(){this.setYZData({showCouponIcon:!1}),this.joinVisitGift(!0)},toggleSubscribeMask(t){this.triggerEvent("toggle-subscribe-mask",t.detail)}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/shop-pop-manager/components/visit-gift/index.js'});require("packages/async-minor/components/shop-pop-manager/components/visit-gift/index.js");