$gwx63_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_62 || [];
function gz$gwx63_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rotate-loading-image'])
Z([3,'http://p1.meituan.net/scarlett/56522f43378cb1098584168b5e5baf098090.gif'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_62=true;
var x=['./sub_medicine_pages/medicine/msc-components/component/base-view/hudloading-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_62_1()
var bW2=_mz(z,'image',['class',0,'src',1],[],e,s,gg)
_(r,bW2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/msc-components/component/base-view/hudloading-view/index.wxml'] = [$gwx63_XC_62, './sub_medicine_pages/medicine/msc-components/component/base-view/hudloading-view/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/msc-components/component/base-view/hudloading-view/index.wxml'] = $gwx63_XC_62( './sub_medicine_pages/medicine/msc-components/component/base-view/hudloading-view/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/msc-components/component/base-view/hudloading-view/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/msc-components/component/base-view/hudloading-view/index.js";define("sub_medicine_pages/medicine/msc-components/component/base-view/hudloading-view/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../../base/owl/owlReportManger.js"),t=require("../../../../base/zIndex.js"),o=e(require("../../../../base/commonComponent-require.js"));Component({behaviors:[o.default],loading5sTimeout:null,loading10sTimeout:null,lifetimes:{attached:function(){var e,t,o=null===(e=this.getCurrentPage)||void 0===e||null===(t=e.call(this))||void 0===t?void 0:t.is;this.loading5sTimeout=setTimeout((function(){(0,i.owlSetMetric)("MEDHudLoading5sError","MSC加载页面展示5s上报",{page_name:o})}),5e3),this.loading10sTimeout=setTimeout((function(){(0,i.owlSetMetric)("MEDHudLoading10sError","MSC加载页面展示10s上报",{page_name:o})}),1e4)},detached:function(){clearTimeout(this.loading5sTimeout),clearTimeout(this.loading10sTimeout)}},properties:{},data:{zIndex:t.MSCZIndex.ZINDEX_MASK_XXL},methods:{}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/msc-components/component/base-view/hudloading-view/index.js'});require("sub_medicine_pages/medicine/msc-components/component/base-view/hudloading-view/index.js");