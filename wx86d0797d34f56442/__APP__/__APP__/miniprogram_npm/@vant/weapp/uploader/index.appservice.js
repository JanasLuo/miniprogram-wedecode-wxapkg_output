$gwx_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_28 || [];
function gz$gwx_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'van-uploader__wrapper'])
Z([[7],[3,'lists']])
Z([3,'index'])
Z([[7],[3,'previewImage']])
Z([3,'onClickPreview'])
Z([3,'van-uploader__preview'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'isImage']])
Z([[6],[[7],[3,'item']],[3,'isVideo']])
Z([3,'onPreviewFile'])
Z([3,'van-uploader__file'])
Z(z[6])
Z([[12],[[6],[[7],[3,'computed']],[3,'sizeStyle']],[[5],[[8],'previewSize',[[7],[3,'previewSize']]]]])
Z([3,'van-uploader__file-icon'])
Z([3,'description'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'uploading']],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'failed']]])
Z([3,'van-uploader__mask'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'failed']])
Z([3,'van-uploader__mask-icon'])
Z([3,'close'])
Z([3,'van-uploader__loading'])
Z([[6],[[7],[3,'item']],[3,'message']])
Z([[2,'&&'],[[7],[3,'deletable']],[[6],[[7],[3,'item']],[3,'deletable']]])
Z([3,'deleteItem'])
Z([3,'van-uploader__preview-delete'])
Z(z[6])
Z([3,'van-uploader__preview-delete-icon'])
Z([3,'cross'])
Z([[7],[3,'isInCount']])
Z([3,'startUpload'])
Z([3,'van-uploader__slot'])
Z([[7],[3,'showUpload']])
Z(z[29])
Z([a,[3,'van-uploader__upload '],[[2,'?:'],[[7],[3,'disabled']],[1,'van-uploader__upload--disabled'],[1,'']]])
Z(z[12])
Z([3,'van-uploader__upload-icon'])
Z([[7],[3,'uploadIcon']])
Z([[7],[3,'uploadText']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_28=true;
var x=['./miniprogram_npm/@vant/weapp/uploader/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_28_1()
var hUH=_n('view')
_rz(z,hUH,'class',0,e,s,gg)
var cWH=_v()
_(hUH,cWH)
var oXH=function(aZH,lYH,t1H,gg){
var b3H=_v()
_(t1H,b3H)
if(_oz(z,3,aZH,lYH,gg)){b3H.wxVkey=1
var o4H=_mz(z,'view',['bindtap',4,'class',1,'data-index',2],[],aZH,lYH,gg)
var x5H=_v()
_(o4H,x5H)
if(_oz(z,7,aZH,lYH,gg)){x5H.wxVkey=1
}
else if(_oz(z,8,aZH,lYH,gg)){x5H.wxVkey=2
}
else{x5H.wxVkey=3
var c8H=_mz(z,'view',['bindtap',9,'class',1,'data-index',2,'style',3],[],aZH,lYH,gg)
var h9H=_mz(z,'van-icon',['class',13,'name',1],[],aZH,lYH,gg)
_(c8H,h9H)
_(x5H,c8H)
}
var o6H=_v()
_(o4H,o6H)
if(_oz(z,15,aZH,lYH,gg)){o6H.wxVkey=1
var o0H=_n('view')
_rz(z,o0H,'class',16,aZH,lYH,gg)
var cAI=_v()
_(o0H,cAI)
if(_oz(z,17,aZH,lYH,gg)){cAI.wxVkey=1
var lCI=_mz(z,'van-icon',['class',18,'name',1],[],aZH,lYH,gg)
_(cAI,lCI)
}
else{cAI.wxVkey=2
var aDI=_n('van-loading')
_rz(z,aDI,'customClass',20,aZH,lYH,gg)
_(cAI,aDI)
}
var oBI=_v()
_(o0H,oBI)
if(_oz(z,21,aZH,lYH,gg)){oBI.wxVkey=1
}
cAI.wxXCkey=1
cAI.wxXCkey=3
cAI.wxXCkey=3
oBI.wxXCkey=1
_(o6H,o0H)
}
var f7H=_v()
_(o4H,f7H)
if(_oz(z,22,aZH,lYH,gg)){f7H.wxVkey=1
var tEI=_mz(z,'view',['catch:tap',23,'class',1,'data-index',2],[],aZH,lYH,gg)
var eFI=_mz(z,'van-icon',['class',26,'name',1],[],aZH,lYH,gg)
_(tEI,eFI)
_(f7H,tEI)
}
x5H.wxXCkey=1
x5H.wxXCkey=3
o6H.wxXCkey=1
o6H.wxXCkey=3
f7H.wxXCkey=1
f7H.wxXCkey=3
_(b3H,o4H)
}
b3H.wxXCkey=1
b3H.wxXCkey=3
return t1H
}
cWH.wxXCkey=4
_2z(z,1,oXH,e,s,gg,cWH,'item','index','index')
var oVH=_v()
_(hUH,oVH)
if(_oz(z,28,e,s,gg)){oVH.wxVkey=1
var oHI=_mz(z,'view',['bindtap',29,'class',1],[],e,s,gg)
var xII=_n('slot')
_(oHI,xII)
_(oVH,oHI)
var bGI=_v()
_(oVH,bGI)
if(_oz(z,31,e,s,gg)){bGI.wxVkey=1
var oJI=_mz(z,'view',['bindtap',32,'class',1,'style',2],[],e,s,gg)
var cLI=_mz(z,'van-icon',['class',35,'name',1],[],e,s,gg)
_(oJI,cLI)
var fKI=_v()
_(oJI,fKI)
if(_oz(z,37,e,s,gg)){fKI.wxVkey=1
}
fKI.wxXCkey=1
_(bGI,oJI)
}
bGI.wxXCkey=1
bGI.wxXCkey=3
}
oVH.wxXCkey=1
oVH.wxXCkey=3
_(r,hUH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['miniprogram_npm/@vant/weapp/uploader/index.wxml'] = [$gwx_XC_28, './miniprogram_npm/@vant/weapp/uploader/index.wxml'];else __wxAppCode__['miniprogram_npm/@vant/weapp/uploader/index.wxml'] = $gwx_XC_28( './miniprogram_npm/@vant/weapp/uploader/index.wxml' );
	;__wxRoute = "miniprogram_npm/@vant/weapp/uploader/index";__wxRouteBegin = true;__wxAppCurrentFile__="miniprogram_npm/@vant/weapp/uploader/index.js";define("miniprogram_npm/@vant/weapp/uploader/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(){return(e=Object.assign||function(e){for(var t,i=1,a=arguments.length;i<a;i++)for(var n in t=arguments[i])Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n]);return e}).apply(this,arguments)};Object.defineProperty(exports,"__esModule",{value:!0});var t=require("../common/component"),i=require("./utils"),a=require("./shared"),n=require("../common/validator");(0,t.VantComponent)({props:e(e(e(e({disabled:Boolean,multiple:Boolean,uploadText:String,useBeforeRead:Boolean,afterRead:null,beforeRead:null,previewSize:{type:null,value:80},name:{type:null,value:""},accept:{type:String,value:"image"},fileList:{type:Array,value:[],observer:"formatFileList"},maxSize:{type:Number,value:Number.MAX_VALUE},maxCount:{type:Number,value:100},deletable:{type:Boolean,value:!0},showUpload:{type:Boolean,value:!0},previewImage:{type:Boolean,value:!0},previewFullImage:{type:Boolean,value:!0},videoFit:{type:String,value:"contain"},imageFit:{type:String,value:"scaleToFill"},uploadIcon:{type:String,value:"photograph"}},a.imageProps),a.videoProps),a.mediaProps),a.messageFileProps),data:{lists:[],isInCount:!0},methods:{formatFileList:function(){var t=this.data,a=t.fileList,r=void 0===a?[]:a,o=t.maxCount,l=r.map((function(t){return e(e({},t),{isImage:(0,i.isImageFile)(t),isVideo:(0,i.isVideoFile)(t),deletable:!(0,n.isBoolean)(t.deletable)||t.deletable})}));this.setData({lists:l,isInCount:l.length<o})},getDetail:function(e){return{name:this.data.name,index:null==e?this.data.fileList.length:e}},startUpload:function(){var t=this,a=this.data,n=a.maxCount,r=a.multiple,o=a.lists;a.disabled||(0,i.chooseFile)(e(e({},this.data),{maxCount:n-o.length})).then((function(e){t.onBeforeRead(r?e:e[0])})).catch((function(e){t.$emit("error",e)}))},onBeforeRead:function(t){var i=this,a=this.data,r=a.beforeRead,o=a.useBeforeRead,l=!0;"function"==typeof r&&(l=r(t,this.getDetail())),o&&(l=new Promise((function(a,n){i.$emit("before-read",e(e({file:t},i.getDetail()),{callback:function(e){e?a():n()}}))}))),l&&((0,n.isPromise)(l)?l.then((function(e){return i.onAfterRead(e||t)})):this.onAfterRead(t))},onAfterRead:function(t){var i=this.data,a=i.maxSize,n=i.afterRead;(Array.isArray(t)?t.some((function(e){return e.size>a})):t.size>a)?this.$emit("oversize",e({file:t},this.getDetail())):("function"==typeof n&&n(t,this.getDetail()),this.$emit("after-read",e({file:t},this.getDetail())))},deleteItem:function(t){var i=t.currentTarget.dataset.index;this.$emit("delete",e(e({},this.getDetail(i)),{file:this.data.fileList[i]}))},onPreviewImage:function(e){if(this.data.previewFullImage){var t=e.currentTarget.dataset.index,a=this.data,n=a.lists,r=a.showmenu,o=n[t];wx.previewImage({urls:n.filter((function(e){return(0,i.isImageFile)(e)})).map((function(e){return e.url})),current:o.url,showmenu:r,fail:function(){wx.showToast({title:"预览图片失败",icon:"none"})}})}},onPreviewVideo:function(t){if(this.data.previewFullImage){var a=t.currentTarget.dataset.index,n=this.data.lists,r=[],o=n.reduce((function(t,n,o){return(0,i.isVideoFile)(n)?(r.push(e(e({},n),{type:"video"})),o<a&&t++,t):t}),0);wx.previewMedia({sources:r,current:o,fail:function(){wx.showToast({title:"预览视频失败",icon:"none"})}})}},onPreviewFile:function(e){var t=e.currentTarget.dataset.index;wx.openDocument({filePath:this.data.lists[t].url,showMenu:!0})},onClickPreview:function(t){var i=t.currentTarget.dataset.index,a=this.data.lists[i];this.$emit("click-preview",e(e({},a),this.getDetail(i)))}}});
},{isPage:false,isComponent:true,currentFile:'miniprogram_npm/@vant/weapp/uploader/index.js'});require("miniprogram_npm/@vant/weapp/uploader/index.js");