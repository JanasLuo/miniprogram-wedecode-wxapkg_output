$gwx59_XC_83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_83 || [];
function gz$gwx59_XC_83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_83_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_83_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleViewClick'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_83_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_83_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_83=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_83=true;
var x=['./sub_drug/sub-drug-inner/search-new/components/lxevent/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_83_1()
var o68=_n('slot')
_rz(z,o68,'bindtap',0,e,s,gg)
_(r,o68)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_drug/sub-drug-inner/search-new/components/lxevent/index.wxml'] = [$gwx59_XC_83, './sub_drug/sub-drug-inner/search-new/components/lxevent/index.wxml'];else __wxAppCode__['sub_drug/sub-drug-inner/search-new/components/lxevent/index.wxml'] = $gwx59_XC_83( './sub_drug/sub-drug-inner/search-new/components/lxevent/index.wxml' );
	;__wxRoute = "sub_drug/sub-drug-inner/search-new/components/lxevent/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_drug/sub-drug-inner/search-new/components/lxevent/index.js";define("sub_drug/sub-drug-inner/search-new/components/lxevent/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("./lx.js"));Component({properties:{cid:{type:String,value:""},pageName:{type:String,value:""},rootTag:{type:String,value:""},view:{type:Object},click:{type:Object}},lifetimes:{ready:function(){try{this.validExpose=!0,this.createLx(),this._observer=this.createIntersectionObserver([0]),this.observeView()}catch(e){console.log("error",e)}},detached:function(){this._observer&&this._observer.disconnect()}},pageLifetimes:{show:function(){this.createLx(),this._observer=this.createIntersectionObserver([0]),this.observeView()},hide:function(){this.validExpose=!0,this._observer&&this._observer.disconnect()}},methods:{observeView:function(){var e=this;(this.data.rootTag?this._observer.relativeTo(this.data.rootTag):this._observer.relativeToViewport()).observe(".lxevent",(function(t){t.intersectionRatio>0&&e.expose()}))},expose:function(){this.lx&&this.data.view&&this.validExpose&&(this.lx.view(this.data.view.bid,this.data.view.lab||{},this.data.view.uniqueKey),this.validExpose=!1,this._observer&&this._observer.disconnect())},handleViewClick:function(){this.lx&&this.data.click&&this.lx.click(this.data.click.bid,this.data.click.lab||{})},getCurrentLx:function(t,i){var s=global.lxMap[i];return s||(s=new e.default(t,i),global.lxMap[i]=s),s},createLx:function(){global.lxMap||(global.lxMap={});var e=this.data.cid||this.data.pageName;this.lx=this.getCurrentLx(this.data.cid,e)}}});
},{isPage:false,isComponent:true,currentFile:'sub_drug/sub-drug-inner/search-new/components/lxevent/index.js'});require("sub_drug/sub-drug-inner/search-new/components/lxevent/index.js");