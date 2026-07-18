$gwx_XC_108=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_108 || [];
function gz$gwx_XC_108_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_108_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_108_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_108_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'longPressCheck']],[1,'eh'],[1,null]])
Z([[2,'?:'],[[7],[3,'clickCheck']],[1,'eh'],[1,null]])
Z([a,[3,'m-midas m-'],[[7],[3,'childTag']]])
Z([[6],[[7],[3,'childData']],[3,'a']])
Z([[6],[[7],[3,'childData']],[3,'e']])
Z([[7],[3,'midasId']])
Z([[7],[3,'childStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_108_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_108_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_108=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_108=true;
var x=['./npm/r2x/module-container/lib/renderer/components/midas/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_108_1()
var lU7=_mz(z,'view',['catchlongpress',0,'catchtap',1,'class',1,'data-a',2,'data-e',3,'id',4,'style',5],[],e,s,gg)
var aV7=_n('slot')
_(lU7,aV7)
_(r,lU7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_108";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_108();	if (__vd_version_info__.delayedGwx) __wxAppCode__['npm/r2x/module-container/lib/renderer/components/midas/index.wxml'] = [$gwx_XC_108, './npm/r2x/module-container/lib/renderer/components/midas/index.wxml'];else __wxAppCode__['npm/r2x/module-container/lib/renderer/components/midas/index.wxml'] = $gwx_XC_108( './npm/r2x/module-container/lib/renderer/components/midas/index.wxml' );
	;__wxRoute = "npm/r2x/module-container/lib/renderer/components/midas/index";__wxRouteBegin = true;__wxAppCurrentFile__="npm/r2x/module-container/lib/renderer/components/midas/index.js";define("npm/r2x/module-container/lib/renderer/components/midas/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e,t,i=require("../../util/event.js");Component({options:{pureDataPattern:/^_/,virtualHost:!0},properties:{viewId:{type:null,value:""},templateId:{type:String,value:""},childTag:{type:null,value:""},childData:{type:null,value:{}},visibleCheck:{type:null,value:!1},clickCheck:{type:null,value:!1},longPressCheck:{type:null,value:!1},childStyle:{type:null,value:""},useOldViewLogic:{type:null,value:!1}},data:{_isImpressionSent:!1,_intersectionObserver:null},observers:{viewId:function(){(this.data._intersectionObserver||this.properties.useOldViewLogic)&&this.resetObserver()}},lifetimes:{created:function(){this.data._isImpressionSent=!1},ready:function(){this.resetObserver()},detached:function(){this.disconnectObserver()}},pageLifetimes:{show:function(){(this.properties.useOldViewLogic||this.data._intersectionObserver)&&this.resetObserver()}},methods:{disconnectObserver:function(){try{this.data._intersectionObserver&&this.data._intersectionObserver.disconnect()}catch(e){}},resetObserver:function(){var i=this;this.disconnectObserver(),this.data._isImpressionSent=!1;var s=!0;this.getPageId&&this.getPageId()&&"function"==typeof getCurrentPages&&getCurrentPages()&&getCurrentPages()[getCurrentPages().length-1]&&(s=this.getPageId()===getCurrentPages()[getCurrentPages().length-1].getPageId());var r=this.properties.templateId;if(this.properties.useOldViewLogic&&!s){if(this.properties.visibleCheck)try{var n=this.createSelectorQuery();n&&n.selectViewport().fields({size:!0,rect:!0,scrollOffset:!0}),n.select(".m-midas").boundingClientRect().exec((function(s){if(!i.data._isImpressionSent){var n=s[0]||function(){if(e&&t)return{width:e,height:t};var i=wx.getSystemInfoSync();return e=i.windowWidth,t=i.windowHeight,{width:e,height:t}}(),a=s[1];if(a&&n){var o=a.top<n.height-1&&a.bottom>1,c=a.left<n.width-1&&a.right>1;o&&c&&i.handleImpression({dataset:a.dataset},r)}}}))}catch(i){}}else this.properties.visibleCheck&&wx.createIntersectionObserver&&(this.data._intersectionObserver=wx.createIntersectionObserver(this).relativeToViewport(),this.data._intersectionObserver.observe(".m-midas",(function(e){i.handleImpression(e,r)})))},eh:function(e){this.triggerEvent("event",i.createMachEvent(e.type,e,{}))},handleImpression:function(e,t){var s;this.data._isImpressionSent||(this.data._isImpressionSent=!0,null===(s=this.data._intersectionObserver)||void 0===s||s.disconnect(),e.dataset=Object.assign({},e.dataset,this.properties.childData),e.templateId=t,this.triggerEvent("event",i.createMachEvent("mv",e,{})))}}});
},{isPage:false,isComponent:true,currentFile:'npm/r2x/module-container/lib/renderer/components/midas/index.js'});require("npm/r2x/module-container/lib/renderer/components/midas/index.js");