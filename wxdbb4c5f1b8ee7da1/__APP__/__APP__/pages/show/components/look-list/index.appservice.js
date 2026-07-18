$gwx_XC_95=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_95 || [];
function gz$gwx_XC_95_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_95_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_95_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_95_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'formatList']],[[2,'>'],[[6],[[7],[3,'formatList']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_95_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_95_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_95=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_95=true;
var x=['./pages/show/components/look-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_95_1()
var eLIB=_v()
_(r,eLIB)
if(_oz(z,0,e,s,gg)){eLIB.wxVkey=1
}
eLIB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_95";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_95();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/look-list/index.wxml'] = [$gwx_XC_95, './pages/show/components/look-list/index.wxml'];else __wxAppCode__['pages/show/components/look-list/index.wxml'] = $gwx_XC_95( './pages/show/components/look-list/index.wxml' );
	;__wxRoute = "pages/show/components/look-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/components/look-list/index.js";define("pages/show/components/look-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var r=getApp();r.MovieComponent({properties:{list:{type:Array,value:null,observer:function(){this.formatCoverUrl()}}},data:{formatList:[],bgImageList:["linear-gradient(134deg, #73583F 0%, #73583F 38%, rgba(115,88,63,0.80) 67%, rgba(115,88,63,0.50) 100%)","linear-gradient(135deg, #4A4773 0%, #4D4B73 37%, rgba(77,75,115,0.80) 68%, rgba(77,75,115,0.50) 100%)","linear-gradient(135deg, #6E4242 0%, #6E4242 38%, rgba(110,66,66,0.80) 67%, rgba(110,66,66,0.50) 100%)","linear-gradient(136deg, #42506E 0%, #42506E 40%, rgba(66,80,110,0.80) 69%, rgba(66,80,110,0.50) 100%)","linear-gradient(136deg, #3E5D63 0%, #3E5D63 42%, rgba(62,93,99,0.80) 69%, rgba(62,93,99,0.50) 100%)"]},methods:{formatCoverUrl:function(){var a=this,t=this.data.list.map((function(t,e){return t.coverUrl=r.img(t.coverUrl,{w:204,h:172}),t.style="background-image: "+a.data.bgImageList[e%5],t}));this.setData({formatList:t})},toShowMore:function(a){var t=a.currentTarget.dataset,e=t.rankid,i=t.indexnum;this.stats("b_movie_gz7nw8g1_mc",{billboard_id:e,index:i}),r.goto("/pages/showsubs/top/index?type=1&id="+e)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/components/look-list/index.js'});require("pages/show/components/look-list/index.js");