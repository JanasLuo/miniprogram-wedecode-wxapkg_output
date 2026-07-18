$gwx8_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_26 || [];
function gz$gwx8_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'followInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_26=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/follow-notice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_26_1()
var oDH=_v()
_(r,oDH)
if(_oz(z,0,e,s,gg)){oDH.wxVkey=1
}
oDH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/follow-notice/index.wxml'] = [$gwx8_XC_26, './modules/me/pages/orderdetail/aggredriving/components/follow-notice/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/follow-notice/index.wxml'] = $gwx8_XC_26( './modules/me/pages/orderdetail/aggredriving/components/follow-notice/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/follow-notice/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/follow-notice/index.js";define("modules/me/pages/orderdetail/aggredriving/components/follow-notice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../../../../@babel/runtime/regenerator"))&&t.__esModule?t:{default:t},n=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../common/navbar"),r=require("../../common/follow"),a=require("../../common/route/api");var i=getApp().tms,u=function(t){return t.cardTouch="cardTouch",t.heightChange="heightChange",t}(u||{}),h=i.rpxToPx(10),c=!1;Component({data:{top:(0,o.getNavbarOffsetHeight)()+h,followInfo:null},pageLifetimes:{show:function(){var t=this;return n(e.default.mark((function n(){var o,a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(c){e.next=5;break}return e.next=3,(0,r.getFollowStatus)();case 3:null!==(o=e.sent)&&(a=o?null:(0,r.getFollowInfo)(),t.setData({followInfo:a},(function(){return t.reportHeight()})));case 5:case"end":return e.stop()}}),n)})))()}},methods:{onBarTap:function(){(0,a.openH5Page)(this.data.followInfo.h5Url)},onCloseTap:function(){var t=this;c=!0,this.setData({followInfo:null},(function(){return t.reportHeight()}))},onTouchStart:function(){clearTimeout(this.touchEndTimer),this.triggerEvent(u.cardTouch,{isStart:!0})},onTouchEnd:function(){var t=this;this.touchEndTimer=setTimeout((function(){t.triggerEvent(u.cardTouch,{isStart:!1})}),500)},reportHeight:function(){var t=this;if(this.data.followInfo){var e=this.createSelectorQuery();e.select(".follow-bar").boundingClientRect(),e.exec((function(e){var n=e[0].height+h;t.triggerEvent(u.heightChange,{height:n})}))}else this.triggerEvent(u.heightChange,{height:0})}},tmsAutoReport:!0,tmsReportEvents:[{name:"onBarTap",type:"bind:tap"},{name:"onTouchStart",type:"bind:touchstart"},{name:"onTouchEnd",type:"bind:touchend"},{name:"onCloseTap",type:"catch:tap"}],tmsComponentName:"follow-notice"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/follow-notice/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/follow-notice/index.js");