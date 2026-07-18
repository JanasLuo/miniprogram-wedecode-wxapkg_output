$gwx52_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_50 || [];
function gz$gwx52_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-18']])
Z([[7],[3,'_d2']])
Z([3,'_e0'])
Z([[7],[3,'_d1']])
Z([[7],[3,'_d0']])
Z([[7],[3,'_d3']])
Z([[7],[3,'_d4']])
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_50=true;
var x=['./oversea-hotel/pages/facility-detail/modules/navigator/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_50_1()
var fOL=_v()
_(r,fOL)
if(_oz(z,0,e,s,gg)){fOL.wxVkey=1
var cPL=_mz(z,'c-0eab2f',['__tagId',1,'navigatorHeight',1,'onBackPress',2,'paddingTop',3,'scrollY',4,'selectedIndex',5,'showNavigator',6],[],e,s,gg)
_(fOL,cPL)
}
fOL.wxXCkey=1
fOL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['oversea-hotel/pages/facility-detail/modules/navigator/index.wxml'] = [$gwx52_XC_50, './oversea-hotel/pages/facility-detail/modules/navigator/index.wxml'];else __wxAppCode__['oversea-hotel/pages/facility-detail/modules/navigator/index.wxml'] = $gwx52_XC_50( './oversea-hotel/pages/facility-detail/modules/navigator/index.wxml' );
	;__wxRoute = "oversea-hotel/pages/facility-detail/modules/navigator/index";__wxRouteBegin = true;__wxAppCurrentFile__="oversea-hotel/pages/facility-detail/modules/navigator/index.js";define("oversea-hotel/pages/facility-detail/modules/navigator/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/_babel/runtime_7.18.3/helpers/interopRequireDefault.js"),t=e(require("../../../npm/_babel/runtime_7.18.3/helpers/classCallCheck.js")),r=e(require("../../../npm/_babel/runtime_7.18.3/helpers/createClass.js")),a=e(require("../../../npm/_babel/runtime_7.18.3/helpers/inherits.js")),n=e(require("../../../npm/_babel/runtime_7.18.3/helpers/possibleConstructorReturn.js")),i=e(require("../../../npm/_babel/runtime_7.18.3/helpers/getPrototypeOf.js")),o=require("../../../npm/@max/jsx2mp-runtime_1.0.17");function s(e){var t=function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch(e){return!1}}();return function(){var r,a,o=(0,i.default)(e);return t?(a=(0,i.default)(this).constructor,r=Reflect.construct(o,arguments,a)):r=o.apply(this,arguments),(0,n.default)(this,r)}}var u=function(e){(0,a.default)(i,e);var n=s(i);function i(){return(0,t.default)(this,i),n.apply(this,arguments)}return(0,r.default)(i,[{key:"setup",value:function(e){return{onBackPress:e.NavigatorService.onBackPress}}},{key:"selector",value:function(e){return{selectedIndex:e.navigator.selectedIndex,showNavigator:e.navigator.showNavigator,paddingTop:e.navigator.navigatorPadding,navigatorHeight:e.navigator.navigatorHeight,animatedScrollY:e.animation.scrollY}}},{key:"render",value:function(){var e=this.viewData,t=e.selectedIndex,r=e.paddingTop,a=e.navigatorHeight,n=e.animatedScrollY,i=e.showNavigator;this._updateChildProps("18",{scrollY:n,paddingTop:r,navigatorHeight:a,selectedIndex:t,showNavigator:i,onBackPress:this.viewData.onBackPress}),this._updateData({_d0:n,_d1:r,_d2:a,_d3:t,_d4:i}),this._updateMethods({_e0:this.viewData.onBackPress})}}]),i}(require("../../../npm/_hfe/mad-max_0.1.1-alpha.21/lib/index.js").MadModule);Component((0,o.createComponent)(u,{events:["_e0"]}));
},{isPage:false,isComponent:true,currentFile:'oversea-hotel/pages/facility-detail/modules/navigator/index.js'});require("oversea-hotel/pages/facility-detail/modules/navigator/index.js");