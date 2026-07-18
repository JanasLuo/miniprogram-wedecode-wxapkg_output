$gwx40_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx40_XC_16 || [];
function gz$gwx40_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx40_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx40_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx40_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx40_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx40_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx40_XC_16=true;
var x=['./youxuan-sub-3/1cf5.wxml','./2934.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx40_XC_16_1()
var eDK=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
eDK.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx40_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx40_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-3/1cf5.wxml'] = [$gwx40_XC_16, './youxuan-sub-3/1cf5.wxml'];else __wxAppCode__['youxuan-sub-3/1cf5.wxml'] = $gwx40_XC_16( './youxuan-sub-3/1cf5.wxml' );
	;__wxRoute = "youxuan-sub-3/1cf5";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-3/1cf5.js";define("youxuan-sub-3/1cf5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=require("./_api.js").qw.Component,a=t().yx_req("./1838.js")(t().yx_req("./b232.js"));t().yx_req("./b8a1.js")(e)({properties:{pxProps:{type:null,value:null},previewData:{type:null,value:null},styleMode:{type:String}},data:{dimensionStars:[10,20,30,40,50],starIcon:["https://p0.meituan.net/mpe/39c77ae45c5aafa46c2485d53867573d990.png","https://p0.meituan.net/mpe/6e836c9dc88af16fdc3a90269dd972d7961.png"]},methods:{gotoComment:function(t){var e,i,r,l,d,c,n,o,u,s,p=this.data.pxProps,v=p.skuId,g=p.productPattern,m=p.originalSkuId,I=p.trafficSource,f=p.productId,P=p.activityId,h=p.scene,w=p.skuDetailAB,y=p.interactiveQADTO,D=p.realShotList,S={tagId:(null==(e=t.detail)||null==(i=e.tagItem)?void 0:i.code)||(null==(r=t.currentTarget.dataset)||null==(l=r.tagItem)?void 0:l.code),activePic:(null==(d=t.detail)?void 0:d.activePic)||(null==(c=t.currentTarget.dataset)?void 0:c.activePic),skuId:v,productPattern:g,originalSkuId:m,trafficSource:I,productId:f,activityId:P,scene:h,skuDetailAB:w,interactiveQADTO:y,realShotList:D,previewData:{rightPrice:null==(n=this.data.previewData)?void 0:n.rightPrice,leftPrice:null==(o=this.data.previewData)?void 0:o.leftPrice,leftPriceExplain:null==(u=this.data.previewData)?void 0:u.leftPriceExplain,titleImageList:null==(s=this.data.previewData)?void 0:s.titleImageList}};a.default.$router.goto("igrocery://www.grocery.com/comment_list",S)}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-3/1cf5.js'});require("youxuan-sub-3/1cf5.js");