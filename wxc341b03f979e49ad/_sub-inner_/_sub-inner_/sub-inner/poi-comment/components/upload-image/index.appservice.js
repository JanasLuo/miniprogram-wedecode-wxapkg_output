$gwx11_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_12 || [];
function gz$gwx11_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'uploads'])
Z([[7],[3,'fakePictures']])
Z([[7],[3,'index']])
Z([[2,'||'],[[2,'<'],[[6],[[7],[3,'item']],[3,'percent']],[1,100]],[[6],[[7],[3,'item']],[3,'reload']]])
Z([[2,'<'],[[6],[[7],[3,'fakePictures']],[3,'length']],[[7],[3,'maxCount']]])
Z([[2,'==='],[[6],[[7],[3,'fakePictures']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_12=true;
var x=['./sub-inner/poi-comment/components/upload-image/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_12_1()
var o0D=_n('view')
_rz(z,o0D,'class',0,e,s,gg)
var hCE=_v()
_(o0D,hCE)
var oDE=function(oFE,cEE,lGE,gg){
var tIE=_v()
_(lGE,tIE)
if(_oz(z,3,oFE,cEE,gg)){tIE.wxVkey=1
}
tIE.wxXCkey=1
return lGE
}
hCE.wxXCkey=2
_2z(z,1,oDE,e,s,gg,hCE,'item','index','{{index}}')
var fAE=_v()
_(o0D,fAE)
if(_oz(z,4,e,s,gg)){fAE.wxVkey=1
}
var cBE=_v()
_(o0D,cBE)
if(_oz(z,5,e,s,gg)){cBE.wxVkey=1
}
fAE.wxXCkey=1
cBE.wxXCkey=1
_(r,o0D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-inner/poi-comment/components/upload-image/index.wxml'] = [$gwx11_XC_12, './sub-inner/poi-comment/components/upload-image/index.wxml'];else __wxAppCode__['sub-inner/poi-comment/components/upload-image/index.wxml'] = $gwx11_XC_12( './sub-inner/poi-comment/components/upload-image/index.wxml' );
	;__wxRoute = "sub-inner/poi-comment/components/upload-image/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-inner/poi-comment/components/upload-image/index.js";define("sub-inner/poi-comment/components/upload-image/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/defineProperty"),a=e(require("../../../../utils/business/errorInfoReport.js")),r=require("../../../../constants.js").serverMaxUploadSize;require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{tip:{type:String}},data:{maxCount:9,fakePictures:[]},attached:function(){this.pictures=[]},methods:{uploadFile:function(e,t){var a=this;this.triggerEvent("uploadFile",{path:e,onUploadSuccessCb:function(e){return a.onUploadSuccessCb(t,e)},onUploadFailCb:function(e){return a.onUploadFailCb(t,e)},onProgressUpdate:function(e){return a.onProgressUpdate(t,e)}})},onUploadSuccessCb:function(e,r){this.setData(t({},"fakePictures[".concat(e,"].reload"),!1)),this.pictures[e]=r,this.triggerEvent("uploadChange",this.pictures.filter(Boolean)),a.default.raptorSetMetric("sg-comment-image-upload",1,{type:"success"})},onUploadFailCb:function(e,r){this.setData(t(t({},"fakePictures[".concat(e,"].percent"),0),"fakePictures[".concat(e,"].reload"),!0));var i=r||{},s=i.message,o=i.type,n=i.errMsg;a.default.raptorSetMetric("sg-comment-image-upload",1,{type:"fail",errMessage:s||n,errType:o})},onProgressUpdate:function(e,a){var r=a.progress;this.setData(t({},"fakePictures[".concat(e,"].percent"),r))},onUploadClick:function(){var e=this,t=this.data,a=t.fakePictures,r=t.maxCount,i=a.length;wx.chooseImage({_mt:{sceneToken:"dj-7f34fc087298fb83"},count:r-i,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(t){var s=t.tempFilePaths,o=void 0===s?[]:s,n=t.tempFiles;o.forEach((function(t,r){a.push({path:t,percent:0,reload:!1});var s=n[r].size,o=void 0===s?0:s;e.matchUploadSize(o)?e.uploadFile(t,(i||0)+r):e.triggerEvent("tip",{type:"toast",message:"第".concat(r,"张图片体积过大，请重新上传")})})),e.setData({fakePictures:a.slice(0,r)})},fail:function(){}})},onRetryClick:function(e){var t=e.currentTarget.dataset.index,a=this.data.fakePictures[t].path;this.uploadFile(a,t)},onDelClick:function(e){var t=e.currentTarget.dataset.index;this.pictures.splice(t,1);var a=this.data.fakePictures;a.splice(t,1),this.setData({fakePictures:a}),this.triggerEvent("uploadChange",this.pictures.filter(Boolean))},matchUploadSize:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;return e<=r}}});
},{isPage:false,isComponent:true,currentFile:'sub-inner/poi-comment/components/upload-image/index.js'});require("sub-inner/poi-comment/components/upload-image/index.js");