$gwx_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_30 || [];
function gz$gwx_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'uploader__wrapper'])
Z([[7],[3,'files']])
Z([3,'index'])
Z([3,'onPreview'])
Z([3,'uploader__preview'])
Z([[7],[3,'index']])
Z([[12],[[6],[[7],[3,'computed']],[3,'size']],[[5],[[7],[3,'previewSize']]]])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'tempFilePath']],[[6],[[7],[3,'item']],[3,'url']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'video']])
Z([3,'#fff'])
Z([3,'play'])
Z([3,'48rpx'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'image']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'uploading']],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'failed']]])
Z([[6],[[7],[3,'item']],[3,'message']])
Z([[7],[3,'deletable']])
Z([3,'onDeleteFile'])
Z([3,'uploader__preview-delete'])
Z(z[5])
Z([3,'uploader__preview-delete-icon'])
Z([3,'cross'])
Z([[2,'<'],[[6],[[7],[3,'files']],[3,'length']],[[7],[3,'maxCount']]])
Z([3,'onChooseMedia'])
Z([3,'uploader__upload'])
Z(z[6])
Z([3,'#a3a3a3'])
Z([3,'photograph'])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_30=true;
var x=['./components/UploaderFile/UploaderFile.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_30_1()
var oLG=_n('view')
_rz(z,oLG,'class',0,e,s,gg)
var cNG=_v()
_(oLG,cNG)
var hOG=function(cQG,oPG,oRG,gg){
var aTG=_mz(z,'view',['bindtap',3,'class',1,'data-index',2,'style',3],[],cQG,oPG,gg)
var tUG=_v()
_(aTG,tUG)
if(_oz(z,7,cQG,oPG,gg)){tUG.wxVkey=1
}
var eVG=_v()
_(aTG,eVG)
if(_oz(z,8,cQG,oPG,gg)){eVG.wxVkey=1
var oZG=_mz(z,'van-icon',['color',9,'name',1,'size',2],[],cQG,oPG,gg)
_(eVG,oZG)
}
var bWG=_v()
_(aTG,bWG)
if(_oz(z,12,cQG,oPG,gg)){bWG.wxVkey=1
}
var oXG=_v()
_(aTG,oXG)
if(_oz(z,13,cQG,oPG,gg)){oXG.wxVkey=1
var f1G=_v()
_(oXG,f1G)
if(_oz(z,14,cQG,oPG,gg)){f1G.wxVkey=1
}
f1G.wxXCkey=1
}
var xYG=_v()
_(aTG,xYG)
if(_oz(z,15,cQG,oPG,gg)){xYG.wxVkey=1
var c2G=_mz(z,'view',['catch:tap',16,'class',1,'data-index',2],[],cQG,oPG,gg)
var h3G=_mz(z,'van-icon',['class',19,'name',1],[],cQG,oPG,gg)
_(c2G,h3G)
_(xYG,c2G)
}
tUG.wxXCkey=1
eVG.wxXCkey=1
eVG.wxXCkey=3
bWG.wxXCkey=1
oXG.wxXCkey=1
xYG.wxXCkey=1
xYG.wxXCkey=3
_(oRG,aTG)
return oRG
}
cNG.wxXCkey=4
_2z(z,1,hOG,e,s,gg,cNG,'item','index','index')
var fMG=_v()
_(oLG,fMG)
if(_oz(z,21,e,s,gg)){fMG.wxVkey=1
var o4G=_mz(z,'view',['bind:tap',22,'class',1,'style',2],[],e,s,gg)
var c5G=_n('slot')
_(o4G,c5G)
var o6G=_mz(z,'van-icon',['color',25,'name',1,'size',2],[],e,s,gg)
_(o4G,o6G)
_(fMG,o4G)
}
fMG.wxXCkey=1
fMG.wxXCkey=3
_(r,oLG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/UploaderFile/UploaderFile.wxml'] = [$gwx_XC_30, './components/UploaderFile/UploaderFile.wxml'];else __wxAppCode__['components/UploaderFile/UploaderFile.wxml'] = $gwx_XC_30( './components/UploaderFile/UploaderFile.wxml' );
	;__wxRoute = "components/UploaderFile/UploaderFile";__wxRouteBegin = true;__wxAppCurrentFile__="components/UploaderFile/UploaderFile.js";define("components/UploaderFile/UploaderFile.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/slicedToArray"),t=require("../../@babel/runtime/helpers/defineProperty"),a=require("@/request/common"),i=require("@/utils/common");Component({options:{addGlobalClass:!0,virtualHost:!0},externalClasses:["custom-class"],properties:{fileList:{type:Array,value:[],observer:function(e){Array.isArray(e)&&this.setData({files:e})}},selectBefore:{type:null,value:function(){}},maxCount:{type:Number,value:1},previewSize:{type:null,value:80},deletable:{type:Boolean,value:!0},maxSize:{type:Number,value:10485760},sizeType:{type:Array,value:["original","compressed"]},sourceType:{type:Array,value:["album","camera"]},mediaType:{type:Array,value:["image","video"]},maxDuration:{type:Number,value:10},camera:{type:String,value:"back"}},lifetimes:{attached:function(){},detached:function(){}},data:{files:[],waterShow:!1},methods:{onChooseMedia:function(){var e=this;if("function"==typeof this.data.selectBefore&&!1===this.data.selectBefore())return;var t=this.data,a=t.mediaType,r=t.sourceType,s=t.sizeType,l=t.maxDuration,n=t.camera,o=t.maxCount,u=t.fileList;wx.chooseMedia({count:o-u.length,mediaType:a,sourceType:r,sizeType:s,maxDuration:l,camera:n,success:function(t){console.log("[选择的文件]：",t);var a=-1;if(t.tempFiles.forEach((function(t,i){t.size>e.data.maxSize&&(a=i)})),a>=0)return e.triggerEvent("fail",{type:1,errMsg:"chooseMedia:fail size exceed ".concat(e.data.maxSize),total:t.tempFiles.length,index:a},{}),void wx.showModal({content:"单个文件大小不能超过 "+(0,i.byteConvert)(e.data.maxSize),showCancel:!1});var r=e.data.files.length,s=e.formatMedia(t),l=e.data.files.concat(s),n=l.length;e.setData({fileList:l,files:l}),e.triggerEventChange();for(var o=r;o<n;o++){var u=e.data.files[o];e.upload(u,o)}}})},triggerEventChange:function(){this.triggerEvent("change",{fileList:this.data.fileList})},upload:function(e,t){var i=this;e.uploadTask=(0,a.uploadFileV2)(e.tempFilePath,(function(a){e.status="done",e.url=a.data,i.updateFile(e,t),i.triggerEventChange()}),(function(a){a&&"uploadFile:fail abort"===a.errMsg||(e.status="failed",i.updateFile(e,t),i.triggerEventChange())}))},updateFile:function(e,a){this.setData(t(t({},"fileList["+a+"]",e),"files["+a+"]",e))},formatMedia:function(e){return e.tempFiles.map((function(e){return{status:"uploading",message:"",url:"",type:e.fileType,tempFilePath:e.tempFilePath,poster:"video"===e.fileType?e.thumbTempFilePath:e.tempFilePath,size:e.size}}))},onDeleteFile:function(t){var a=t.currentTarget.dataset.index,i=this.data.files,r=i.splice(a,1),s=e(r,1)[0];s.uploadTask&&s.uploadTask.abort&&s.uploadTask.abort(),this.setData({files:i,fileList:i}),this.triggerEventChange()},onPreview:function(e){var t=this.data.fileList,a=e.currentTarget.dataset.index,i=t.map((function(e){return{type:e.type,url:e.tempFilePath||e.url,poster:e.poster}}));wx.previewMedia({current:a,sources:i})}}});
},{isPage:false,isComponent:true,currentFile:'components/UploaderFile/UploaderFile.js'});require("components/UploaderFile/UploaderFile.js");