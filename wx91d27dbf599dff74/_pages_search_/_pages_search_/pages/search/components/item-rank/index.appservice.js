$gwx29_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_7 || [];
function gz$gwx29_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_7=true;
var x=['./pages/search/components/item-rank/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/item-rank/index.wxml'] = [$gwx29_XC_7, './pages/search/components/item-rank/index.wxml'];else __wxAppCode__['pages/search/components/item-rank/index.wxml'] = $gwx29_XC_7( './pages/search/components/item-rank/index.wxml' );
	;__wxRoute = "pages/search/components/item-rank/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/item-rank/index.js";define("pages/search/components/item-rank/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),r=require("../../common/js/base"),t=require("../../list/managers/report.manager"),o=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}(require("../../constants/ptag")),i=require("../../list/stores/filter.store"),s={data:{},props:{item:{type:Object,value:{}},listMode:{type:Number,value:1},openSilverHair:{type:Boolean,value:!1}},methods:{onRank:function(){var e=this.item||{},s=e.h5JumpUrl,n=e.index,u=e.iType,d=e.order,a=e.rankId;(0,t.reportClick)("CLICK_PSEUDO_RANK_"+(n+1),{index:n+1,type:u,listMode:this.listMode,sort_type:(0,i.genSortType)()}),(0,t.reportClick)("CLICK_PSEUDO_RANK_I"+(n+1),{index:n+1,type:u,listMode:this.listMode,sort_type:(0,i.genSortType)()}),(0,t.reportClick)("W_jdgwxcx_searchresult_ProductListRanklist",{},{eparam:{SubPage:"ProductList",activityurl:s,keyWord:this.$root.keyword,floorid:d,listid:a},pageId:"W_jdgwxcx_searchresult "}),(0,r.xgoto)({xcx:r.JD.url.addUrlParam(s,{ptag:o["CLICK_PSEUDO_RANK_I"+(n+1)]})})}},computed:{skuComputed:function(){return this.item.skus.map(function(e){return e.num=e.buyedStr.slice(0,e.buyedStr.length-3),e.word2=e.buyedStr.slice(e.buyedStr.length-3,e.buyedStr.length),e})}},ready:function(){var e=this,o=this.item||{},s=o.index,n=o.iType,u=o.order,d=o.h5JumpUrl;this._exposure=function(){e._observer&&e._observer.disconnect&&e._observer.disconnect(),e._observer=(0,r.observe)(e,".custom-rank",function(){(0,t.reportExposure)("EXPOSE_PSEUDO_RANK_"+(s+1),{index:s+1,type:n,listMode:e.listMode,sort_type:(0,i.genSortType)()}),(0,t.reportExposure)("W_jdgwxcx_searchresult_ProductListRanklistexpo",{},{eparam:{SubPage:"ProductList",keyWord:e.$root.keyWord,activityurl:d,floorid:u,cardinfo:""},pageId:"W_jdgwxcx_searchresult"})})},this._exposure()},detached:function(){this._observer&&this._observer.disconnect&&this._observer.disconnect()}};new e.WqComponent(s,"item-rank");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/item-rank/index.js'});require("pages/search/components/item-rank/index.js");