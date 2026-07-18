$gwx104_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx104_XC_0 || [];
function gz$gwx104_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx104_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx104_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx104_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickCard'])
Z([3,'card-container'])
Z([3,'cc__bg-container'])
Z([3,'cc__cover-image'])
Z([3,'heightFix'])
Z([[7],[3,'coverImage']])
Z([[2,'&&'],[[7],[3,'productTagList']],[[2,'>'],[[6],[[7],[3,'productTagList']],[3,'length']],[1,0]]])
Z([[7],[3,'markUrl']])
Z([3,'cc__mark'])
Z([3,'widthFix'])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx104_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx104_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx104_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx104_XC_0=true;
var x=['./minsu-advertisement/detail/card.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx104_XC_0_1()
var oB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var cF=_mz(z,'image',['class',3,'mode',1,'src',2],[],e,s,gg)
_(xC,cF)
var oD=_v()
_(xC,oD)
if(_oz(z,6,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,7,e,s,gg)){fE.wxVkey=1
var hG=_mz(z,'image',['class',8,'mode',1,'src',2],[],e,s,gg)
_(fE,hG)
}
oD.wxXCkey=1
fE.wxXCkey=1
fE.wxXCkey=3
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx104_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx104_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['minsu-advertisement/detail/card.wxml'] = [$gwx104_XC_0, './minsu-advertisement/detail/card.wxml'];else __wxAppCode__['minsu-advertisement/detail/card.wxml'] = $gwx104_XC_0( './minsu-advertisement/detail/card.wxml' );
	;__wxRoute = "minsu-advertisement/detail/card";__wxRouteBegin = true;__wxAppCurrentFile__="minsu-advertisement/detail/card.js";define("minsu-advertisement/detail/card.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(){return(t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(t[o]=r[o])}return t}).apply(this,arguments)}var e=require("../common/helpers").ProductTagType,r="https://p0.meituan.net/travelcube/8b4781084710c02563d519a70afa563c4698.png";Component({properties:{info:{type:Object,observer:function(t){this.buildCardData(t)}}},data:{arrowStyle:"",markUrl:null,coverImage:null,title:"",score:"",scoreDesc:"",extraDesc:"",priceList:[],productTagList:[],url:""},methods:{buildCardData:function(t){var e=t||this.properties.info;if(e&&e.coverUrl){var o="";e.avgScoreDesc&&(o+=" "+e.avgScoreDesc),e.ugcDesc&&(o+=" "+e.ugcDesc);var i=r;try{i=r}catch(t){console.error(t)}this.setData({coverImage:e.coverUrl,title:e.title||"附近热销品质民宿",score:(e.avgScore/10).toFixed(1),scoreDesc:o,productTagList:this.getProductTagList(e),priceList:this.getPriceList(e),markUrl:i,arrowStyle:'background:url("'+this.getArrowBgImageStyle("#DF162E")+'") no-repeat top left;',url:e.url})}},getProductTagList:function(r){return r&&r.productTagInfoList&&r.productTagInfoList.length?r.productTagInfoList.filter((function(t){return t&&t.tagName&&[e.Landlord,e.Optimal,e.Platform].indexOf(t.tagType)})).map((function(r){return t({},r,{className:r.tagType===e.Optimal?"blue":""})})).slice(0,5):[]},getPriceList:function(t){if(!t)return["价格优惠"];var e=(t.lowestPrice||0)/100,r=(t.lowestPriceDesc||"价格低至"+e+"元起").split(e);return 2!==r.length&&(r=["价格低至","元起"]),[r[0],e,r[1]]},getArrowBgImageStyle:function(t){return void 0===t&&(t="#DF162E"),"data:image/svg+xml,%3Csvg width='6' height='10' viewBox='0 0 6 10' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4 4-4 4' stroke='"+encodeURIComponent(t)+"' stroke-width='1.2' fill='none' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"},onClickCard:function(){this.triggerEvent("goToLanding",{url:this.data.url})}}});
},{isPage:false,isComponent:true,currentFile:'minsu-advertisement/detail/card.js'});require("minsu-advertisement/detail/card.js");