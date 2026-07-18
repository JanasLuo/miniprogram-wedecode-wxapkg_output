$gwx83_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_0 || [];
function gz$gwx83_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'skuList']])
Z([3,'sku'])
Z([3,'goToDetail'])
Z([3,'sku-item'])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([3,'sku-item-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'indexImage']])
Z([3,'128'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_0=true;
var x=['./pages/jd_live/components/channel/anchorRecommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_0_1()
var hG=_v()
_(r,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_mz(z,'view',['bindtap',2,'class',1,'data-detail',2,'data-position',3],[],oJ,cI,gg)
var eN=_mz(z,'jfs-image',['lazyLoad',-1,'class',6,'mode',1,'src',2,'width',3],[],oJ,cI,gg)
_(tM,eN)
_(lK,tM)
return lK
}
hG.wxXCkey=4
_2z(z,0,oH,e,s,gg,hG,'item','index','sku')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/channel/anchorRecommend/index.wxml'] = [$gwx83_XC_0, './pages/jd_live/components/channel/anchorRecommend/index.wxml'];else __wxAppCode__['pages/jd_live/components/channel/anchorRecommend/index.wxml'] = $gwx83_XC_0( './pages/jd_live/components/channel/anchorRecommend/index.wxml' );
	;__wxRoute = "pages/jd_live/components/channel/anchorRecommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/channel/anchorRecommend/index.js";define("pages/jd_live/components/channel/anchorRecommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../../bases/component"),o=e(require("../../../utils/mping")),i=require("../../../behaviors/exposureBP"),r=e(require("../../../utils/jumpUtils"));new t.JDComponent({options:{styleIsolation:"shared"},behaviors:[(0,i.exposureBP)(".sku-item","exposureBanner")],properties:{skuList:{type:Array,value:[]},floor:{type:Number,value:0},withBanner:{type:Boolean,value:!1}},data:{},methods:{exposureBanner:function(e){var t=this.properties.floor,o=e.dataset,i=o.detail,r=o.position,n=i.sku,s={eventId:"WJDLive_List_AnchorRecommendExpo",payload:{item:i,position:r,floor:t}};this.triggerEvent("exposure",{eventOption:s,eventId:"WJDLive_List_AnchorRecommendExpo_"+n+"_"+t+"_"+r},{bubbles:!0})},goToDetail:function(e){var t=e.currentTarget.dataset,i=t.detail,n=t.position,s=i.liveId,a=i.sku,u=r.default.navigateToLiveRoom({liveId:s,sku:a});o.default.click({eventId:"WJDLive_List_AnchorRecommend",payload:{position:n,item:i},target:u,event:e})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/channel/anchorRecommend/index.js'});require("pages/jd_live/components/channel/anchorRecommend/index.js");