$gwx43_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_6 || [];
function gz$gwx43_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'touchEnd'])
Z([3,'touchStart'])
Z([3,'touchMove'])
Z([3,'source-layer-box'])
Z([a,[3,'margin-top: '],[[2,'+'],[[12],[[6],[[7],[3,'mtools']],[3,'getTopOrBottomHeight']],[[5],[[5],[[5],[[5],[[5],[[5],[[6],[[7],[3,'layerInfo']],[3,'direction']]],[[7],[3,'hasTabBar']]],[[7],[3,'isWXMT']]],[[7],[3,'navHeight']]],[[7],[3,'bottomSafeAreaHeight']]],[[7],[3,'sourcePositionConfig']]]],[1,'rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_6=true;
var x=['./asyncPackages/standardLanding/1d18.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_6_1()
var lUE=_mz(z,'view',['bind:touchend',0,'bind:touchstart',1,'catch:touchmove',1,'class',2,'style',3],[],e,s,gg)
var aVE=_n('slot')
_(lUE,aVE)
_(r,lUE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/1d18.wxml'] = [$gwx43_XC_6, './asyncPackages/standardLanding/1d18.wxml'];else __wxAppCode__['asyncPackages/standardLanding/1d18.wxml'] = $gwx43_XC_6( './asyncPackages/standardLanding/1d18.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/1d18";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/1d18.js";define("asyncPackages/standardLanding/1d18.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,i=e().yx_req("./7ad3.js"),s=e().yx_req("./1838.js"),a=s(e().yx_req("./9af8.js")),r=require("./24f9.js"),n=e().yx_req("./b1d6.js");e().yx_req("./4958.js");var o,c,h=s(e().yx_req("./b232.js")),u=e().yx_req("./2ed2.js"),f=e().yx_req("./76a9.js");e().yx_req("./b8a1.js")(t),(c=o||(o={})).TOP="top",c.BOTTOM="bottom";var v,d={direction:o.TOP};(0,r.defineComponent)({properties:{disappearTime:{type:Number,value:10},sourcePositionConfig:{type:Object,value:{top:0,bottom:18}}},data:{layerInfo:d,hasTabBar:!1,isWXMT:!0,navHeight:(v=f.getMenuButtonBoundingClientRect(),(0,n.convertPxToRpx)(v.height+v.top)),layerShow:!1,animationStart:!1,bottomSafeAreaHeight:function(){var e=0;try{var t,i=h.default.$systemInfo.systemInfo;e=(0,n.convertPxToRpx)(i.screenHeight-(null==i||null==(t=i.safeArea)?void 0:t.bottom))}catch(e){u.log.error("get safe area failed")}return e}()},pageLifetimes:{hide:function(){this.clearHideTimer(),this.closeLayer()}},lifetimes:{attached:function(){this.layerInit()},detached:function(){this.clearHideTimer(),this.closeLayer()}},methods:{clearHideTimer:function(){this.hideTimer&&(clearTimeout(this.hideTimer),this.hideTimer=null)},touchStart:function(e){this.startPos=e.touches[0].pageY||0,this.startTime=Date.now()},touchMove:function(e){var t=this.data.layerInfo.direction||o.TOP,i=e.touches[0].pageY||0;(t===o.TOP?i>this.startPos:i<this.startPos)&&(this.startPos=0,this.startTime=0)},touchEnd:function(e){var t=this.data.layerInfo.direction||o.TOP,i=e.changedTouches[0].pageY||0,s=t===o.TOP?this.startPos-i:i-this.startPos,a=Date.now()-this.startTime;s>10&&a<400&&this.closeLayer()},closeLayer:function(){var e=this;this.loadPassiveConfig(),this.setData({layerShow:!1},(function(){setTimeout((function(){e.triggerEvent("closeLayer")}),300)}))},setHideTimer:function(e){var t=this;this.clearHideTimer(),this.hideTimer=setTimeout((function(){t.closeLayer()}),1e3*e)},layerInit:function(){var e=this.data.disappearTime;this.setHideTimer(e),this.setData({layerShow:!0,animationStart:!0})},savePassiveConfig:function(){var e=this;return"function"!=typeof this.getPassiveEvent?Promise.resolve():new Promise((function(t){e.getPassiveEvent((function(i){e.passiveConfig=i,t()}))}))},disablePassiveConfig:function(){var e=this;return(0,a.default)(i.mark((function t(){return i.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if("function"==typeof e.setPassiveEvent){t.next=2;break}return t.abrupt("return");case 2:if(e.passiveConfig){t.next=5;break}return t.next=5,e.savePassiveConfig();case 5:e.setPassiveEvent({touchstart:!1,touchmove:!1,scroll:!1});case 6:case"end":return t.stop()}}),t)})))()},loadPassiveConfig:function(){var e=this.passiveConfig;"function"==typeof this.setPassiveEvent&&e&&this.setPassiveEvent(e)}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/1d18.js'});require("asyncPackages/standardLanding/1d18.js");