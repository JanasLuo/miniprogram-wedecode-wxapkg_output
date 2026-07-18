$gwx46_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_6 || [];
function gz$gwx46_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_6=true;
var x=['./pages/ugc/place/upload/upload.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_6_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ugc/place/upload/upload.wxml'] = [$gwx46_XC_6, './pages/ugc/place/upload/upload.wxml'];else __wxAppCode__['pages/ugc/place/upload/upload.wxml'] = $gwx46_XC_6( './pages/ugc/place/upload/upload.wxml' );
	;__wxRoute = "pages/ugc/place/upload/upload";__wxRouteBegin = true;__wxAppCurrentFile__="pages/ugc/place/upload/upload.js";define("pages/ugc/place/upload/upload.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../cwx/cwx.js");e.cwx.config.init(),(0,e.CPage)({pageId:"",data:{viewClicked:!1,path:"",type:"",poiId:0,poiType:0,districtId:0,poiName:"",topicId:0,topicType:0,topicName:"",topicImageUrl:"",contentText:"",actId:0,source:""},onLoad:function(t){console.log("options",t),this.cacheOptions=t;var e=t.type?t.type:"uploadImg",i=t.poiId?parseInt(t.poiId):0,o=t.poiType?parseInt(t.poiType):0,c=t.districtId?parseInt(t.districtId):0,p=t.poiName?t.poiName:"",a=t.topicId?parseInt(t.topicId):0,n=t.topicType?parseInt(t.topicType):0,r=t.topicName?t.topicName:"",s=t.topicImageUrl?t.topicImageUrl:"",d=t.contentText?t.contentText:"",I=t.actId?t.actId:0,u=t.source?t.source:"";this.setData({type:e,poiId:i,poiType:o,districtId:c,poiName:p,topicId:a,topicType:n,topicName:r,topicImageUrl:s,contentText:d,actId:I,source:u})},jumpToUploadImg:function(){var i=this;wx.j("7VD");var o=this,c=o.data,p="";c.type,c.poiId,c.poiType,c.districtId,c.poiName,c.topicId,c.topicType,c.topicName,c.topicImageUrl,c.contentText,c.actId,c.source;o.data.viewClicked||(o.setData({viewClicked:!0}),setTimeout((function(){wx.j("bKv"),o.setData({viewClicked:!1})}),1e3),e.cwx.user.getToken((function(o){wx.j("wXw");var c="";Object.keys(i.cacheOptions).forEach((function(e,o){wx.j("eIz");var p=i.cacheOptions[e];if("[object Object]"==Object.prototype.toString.call(p)){var a=t({},p);try{p=JSON.stringify(a)}catch(t){p=i.cacheOptions[e]}}c+="&"+e+"="+p})),p="/pages/upload/upload?fromMini=yes"+c,o&&(p+="&__userToken="+o),console.log("跳转的path为: ",p),e.cwx.cwx_navigateToMiniProgram({appId:"wx5c0ef406698d0e86",path:p,envVersion:"release",success:function(t){},fail:function(t){}})})))}});
},{isPage:true,isComponent:true,currentFile:'pages/ugc/place/upload/upload.js'});require("pages/ugc/place/upload/upload.js");