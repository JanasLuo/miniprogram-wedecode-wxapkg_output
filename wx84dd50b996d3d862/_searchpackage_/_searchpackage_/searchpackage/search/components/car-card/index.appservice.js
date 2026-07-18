$gwx4_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_7 || [];
function gz$gwx4_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_7=true;
var x=['./searchpackage/search/components/car-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/components/car-card/index.wxml'] = [$gwx4_XC_7, './searchpackage/search/components/car-card/index.wxml'];else __wxAppCode__['searchpackage/search/components/car-card/index.wxml'] = $gwx4_XC_7( './searchpackage/search/components/car-card/index.wxml' );
	;__wxRoute = "searchpackage/search/components/car-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/components/car-card/index.js";define("searchpackage/search/components/car-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../utils/debounce.js"))&&e.__esModule?e:{default:e};Component({properties:{itemdata:Object,keyWord:String,index:Number},data:{},methods:{tapSeries:(0,t.default)((function(){var e=this.data,t=e.itemdata,i=t.__pvInfo,r=t.seriesId,a=e.keyWord;getApp().AH_STAT.Event.stat("evt","click","auto_search_findchanner_carpage_click"),this.triggerEvent("jump",{clickEvent:"auto_mini_search_result_list_car_list_click",jumptype:2,jumpto:"/car-package/pages/series/index?openfrom=search&query=".concat(a,"&seriesid=").concat(r),clickExt:{seriesid:r}}),this.triggerEvent("click",{object_id:null,stra:i})}),300),inquiry:(0,t.default)((function(e){var t=this.data,i=t.itemdata,r=i.seriesId,a=i.isState,s=i.linkType,c=t.index;a&&this.triggerEvent("inquiry",{seriesid:r,position:c,linkType:s})}),300)}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/search/components/car-card/index.js'});require("searchpackage/search/components/car-card/index.js");