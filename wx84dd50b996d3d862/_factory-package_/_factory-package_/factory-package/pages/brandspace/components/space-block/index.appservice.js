$gwx12_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_35 || [];
function gz$gwx12_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'title']])
Z([a,[3,'space__block '],[[7],[3,'type']]])
Z([[7],[3,'moretitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_35=true;
var x=['./factory-package/pages/brandspace/components/space-block/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_35_1()
var cXK=_v()
_(r,cXK)
if(_oz(z,0,e,s,gg)){cXK.wxVkey=1
var hYK=_n('view')
_rz(z,hYK,'class',1,e,s,gg)
var oZK=_v()
_(hYK,oZK)
if(_oz(z,2,e,s,gg)){oZK.wxVkey=1
}
var c1K=_n('slot')
_(hYK,c1K)
oZK.wxXCkey=1
_(cXK,hYK)
}
cXK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandspace/components/space-block/index.wxml'] = [$gwx12_XC_35, './factory-package/pages/brandspace/components/space-block/index.wxml'];else __wxAppCode__['factory-package/pages/brandspace/components/space-block/index.wxml'] = $gwx12_XC_35( './factory-package/pages/brandspace/components/space-block/index.wxml' );
	;__wxRoute = "factory-package/pages/brandspace/components/space-block/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandspace/components/space-block/index.js";define("factory-package/pages/brandspace/components/space-block/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../../utils/debounce"))&&e.__esModule?e:{default:e};Component({properties:{type:String,title:{type:String,value:""},moretitle:{type:String,value:""}},data:{},methods:{morePageClick:(0,t.default)((function(e){var t=this.data.type,a="";"brands"===t&&(a="/factory-package/pages/brandfans/index",getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_brand_more_click")),"equity"===t&&(a="/factory-package/pages/equity-center/index",getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_equity_more_click")),"topic"===t&&(a="/factory-package/pages/hottopic/index",getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_topic_more_click")),a&&wx.navigateTo({url:a,fail:function(e){"navigateTo:fail webview count limit exceed"===e.errMsg&&wx.redirectTo({url:a})}})}),100)}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/brandspace/components/space-block/index.js'});require("factory-package/pages/brandspace/components/space-block/index.js");