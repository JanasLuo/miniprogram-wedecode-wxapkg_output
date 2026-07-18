$gwx98_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx98_XC_54 || [];
function gz$gwx98_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx98_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx98_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx98_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[7],[3,'_d0']])
Z([a,[[7],[3,'__tagId']],[3,'-0']])
})(__WXML_GLOBAL__.ops_cached.$gwx98_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx98_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx98_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx98_XC_54=true;
var x=['./ugc/pages/meituan/max/npm/_max/max-priority_1.1.0/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx98_XC_54_1()
var cLI=_v()
_(r,cLI)
if(_oz(z,0,e,s,gg)){cLI.wxVkey=1
var hMI=_v()
_(cLI,hMI)
if(_oz(z,1,e,s,gg)){hMI.wxVkey=1
var oNI=_n('slot')
_rz(z,oNI,'__tagId',2,e,s,gg)
_(hMI,oNI)
}
hMI.wxXCkey=1
}
cLI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx98_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx98_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ugc/pages/meituan/max/npm/_max/max-priority_1.1.0/lib/wechat-miniprogram/index.wxml'] = [$gwx98_XC_54, './ugc/pages/meituan/max/npm/_max/max-priority_1.1.0/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['ugc/pages/meituan/max/npm/_max/max-priority_1.1.0/lib/wechat-miniprogram/index.wxml'] = $gwx98_XC_54( './ugc/pages/meituan/max/npm/_max/max-priority_1.1.0/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "ugc/pages/meituan/max/npm/_max/max-priority_1.1.0/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="ugc/pages/meituan/max/npm/_max/max-priority_1.1.0/lib/wechat-miniprogram/index.js";define("ugc/pages/meituan/max/npm/_max/max-priority_1.1.0/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../_babel/runtime_7.21.0/helpers/interopRequireDefault.js"),r=e(require("../../../../_babel/runtime_7.21.0/helpers/slicedToArray.js")),t=require("../../../../@max/jsx2mp-runtime_1.0.11"),n=e(require("./PriorityManager")),a=1;Component((0,t.createComponent)((function(e){var u=(0,t.useState)(!1),d=(0,r.default)(u,2),i=d[0],o=d[1],s=e.priority,l=e.didRenderFinish,f=e.contextClass,c=(0,t.useContext)(f),m=(0,t.useRef)(a++);(0,t.useEffect)((function(){return function(){n.default.unregisterComponent(c.maxPageId,m.current)}}),[]),(0,t.useEffect)((function(){n.default.isRendered(c.maxPageId,m.current)||Boolean(void 0===l||l)&&n.default.allowRenderSelf(c.maxPageId,m.current)&&n.default.componentDidRendered(c.maxPageId,m.current)})),n.default.isRegistered(c.maxPageId,m.current)||n.default.registerComponent(c.maxPageId,m.current,s,(function(){o(!0)}));var p=i||n.default.allowRenderSelf(c.maxPageId,m.current);this._updateData({_d0:p}),this._updateMethods({})}),{}));
},{isPage:false,isComponent:true,currentFile:'ugc/pages/meituan/max/npm/_max/max-priority_1.1.0/lib/wechat-miniprogram/index.js'});require("ugc/pages/meituan/max/npm/_max/max-priority_1.1.0/lib/wechat-miniprogram/index.js");