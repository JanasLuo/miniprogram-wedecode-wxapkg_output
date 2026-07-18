$gwx11_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_41 || [];
function gz$gwx11_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goToProductDetail'])
Z([3,'lXAnalytics'])
Z([3,'lxFirstNav'])
Z([3,'lxFirstNavMv'])
Z([3,'lxSecondNav'])
Z([3,'lxSecondNavMv'])
Z([[7],[3,'channel']])
Z([[7],[3,'cityid']])
Z([[7],[3,'env']])
Z([[7],[3,'isListPage']])
Z([[7],[3,'lx']])
Z([[7],[3,'poiid']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_41=true;
var x=['./gnc/pages/product-shelf/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_41_1()
var l1M=_mz(z,'productShelf',['bind:goToProductDetail',0,'bind:lXAnalytics',1,'bind:lxFirstNav',1,'bind:lxFirstNavMv',2,'bind:lxSecondNav',3,'bind:lxSecondNavMv',4,'channel',5,'cityid',6,'env',7,'isListPage',8,'lx',9,'poiid',10],[],e,s,gg)
_(r,l1M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gnc/pages/product-shelf/index.wxml'] = [$gwx11_XC_41, './gnc/pages/product-shelf/index.wxml'];else __wxAppCode__['gnc/pages/product-shelf/index.wxml'] = $gwx11_XC_41( './gnc/pages/product-shelf/index.wxml' );
	;__wxRoute = "gnc/pages/product-shelf/index";__wxRouteBegin = true;__wxAppCurrentFile__="gnc/pages/product-shelf/index.js";define("gnc/pages/product-shelf/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("gnc",{privacyMode:!0}),t=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,a=getApp(),o=require("../../../utils/lx.js");t({data:{poiid:{type:Number|String},cityid:{type:Number|String},shelfnavtagid:{type:Number|String},channel:"mt",isListPage:!0,env:"prod",lxDone:!1},onLoad:function(i){this.setData({poiid:i.poiid,shelfnavtagid:i&&i.shelfnavtagid||"",cityid:a.globalData&&a.globalData.cityId||1,lng:a.globalData&&a.globalData.cityInfo&&a.globalData.cityInfo.lng||"",lat:a.globalData&&a.globalData.cityInfo&&a.globalData.cityInfo.lat||""})},goToProductDetail:function(t){var a=t.detail;o&&o.moduleClick("b_gc_bcyk5j9n_mc",{poi_id:this.data.poiid}),a&&setTimeout((function(){i.navigateTo({url:a})}),200)},lXAnalytics:function(i){var t=i.detail;this.data.lxDone||(o&&o.pageView("c_gc_2nk2u8l3",{poi_id:this.data.poiid,product_id:t}),o&&o.moduleView("b_gc_bcyk5j9n_mv",{poi_id:this.data.poiid}),this.setData({lxDone:!0}))},lxSecondNav:function(){o&&o.moduleClick("b_gc_pledvfxr_mc",{poi_id:this.data.poiid})},lxFirstNav:function(){o&&o.moduleClick("b_gc_5pwpfupz_mc",{poi_id:this.data.poiid})},lxFirstNavMv:function(){o&&o.moduleView("b_gc_5pwpfupz_mv",{poi_id:this.data.poiid})},lxSecondNavMv:function(){o&&o.moduleView("b_gc_pledvfxr_mv",{poi_id:this.data.poiid})}});
},{isPage:true,isComponent:true,currentFile:'gnc/pages/product-shelf/index.js'});require("gnc/pages/product-shelf/index.js");