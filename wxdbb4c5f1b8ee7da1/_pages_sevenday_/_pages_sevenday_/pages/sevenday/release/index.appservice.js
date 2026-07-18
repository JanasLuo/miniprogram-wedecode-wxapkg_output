$gwx30_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_4 || [];
function gz$gwx30_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'modalType']],[1,'previewContainer']])
Z([[2,'<'],[[6],[[7],[3,'releaseImgs']],[3,'length']],[1,9]])
Z([[2,'!'],[[7],[3,'nullData']]])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_4=true;
var x=['./pages/sevenday/release/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_4_1()
var eBF=e_[x[0]].j
var bCF=_v()
_(r,bCF)
if(_oz(z,0,e,s,gg)){bCF.wxVkey=1
var oDF=_v()
_(bCF,oDF)
if(_oz(z,1,e,s,gg)){oDF.wxVkey=1
}
oDF.wxXCkey=1
}
else{bCF.wxVkey=2
var xEF=_v()
_(bCF,xEF)
if(_oz(z,2,e,s,gg)){xEF.wxVkey=1
}
xEF.wxXCkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
bCF.wxXCkey=1
eBF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/sevenday/release/index.wxml'] = [$gwx30_XC_4, './pages/sevenday/release/index.wxml'];else __wxAppCode__['pages/sevenday/release/index.wxml'] = $gwx30_XC_4( './pages/sevenday/release/index.wxml' );
	;__wxRoute = "pages/sevenday/release/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/sevenday/release/index.js";define("pages/sevenday/release/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../../../scripts/axios"),a=require("../scripts/getclouddata"),i=(e=a)&&e.__esModule?e:{default:e},s=getApp();s.MoviePage({val_cid:"c_movie_go76rhad",data:{professText:"",controlStatus:"ready",modalType:"editImageContainer",previewEditedImage:!1,autoPlay:!1,imageModal:"widthFix",baseLineWidth:0,userInfo:null,createTime:(0,t.formatTime)(Date.now(),"Y-M-D"),releaseImgs:[],imgheights:[],current:0,needCheckAuth:!1},deleteIcon:{},onLoad:function(e){this.options=e;var a=this.options,n=a.id,o=a.hasConfession,r=s.get("confessionReleaseObj");this.setData({id:n,hasConfession:o,userInfo:s.$user.wxUserInfo.userInfo,createTime:(0,t.formatTime)(Date.now(),"Y-M-D"),releaseImgs:r.imgUrlList,picIdList:r.imgIdList,professText:r.professText||""}),i.default.getCloudData(this)},dealCloudData:function(e){var t=(e.data&&e.data.data&&e.data.data.custom||{}).common;wx.setNavigationBarTitle({title:t&&t.title||""})},deletePhoto:function(e){var t=e.currentTarget.dataset.index,a=this.data,i=a.releaseImgs,n=a.picIdList;i.splice(t,1),n.splice(t,1),this.setData({releaseImgs:i,picIdList:n}),s.set("confessionReleaseObj",{imgUrlList:i,imgIdList:n})},createProfess:function(){var e=this;return s.$user.token?this.chooseImage():s.checkLogin({success:function(){e.chooseImage()}})},chooseImage:function(){var e=this,a=this.data,i=a.id,n=a.releaseImgs,o=a.picIdList,r=a.professText;s.request().get(t.sevenDayDomain+"/uni/"+i+"/card/mine.json").header({Token:s.$user.token,"content-type":"application/json"}).end().then((function(t){t.body,wx.chooseImage({count:1,success:function(t){console.log("res:",t);var a=t.tempFiles,i=[];a.forEach((function(t,a){t.size/1024/1024<10?i.push(t.path):e.page.toast("第"+a+"张照片超过了10M，已自动移除!")})),s.set("confessionSelectedImgs",i);var d={imgUrlList:n,imgIdList:o};r&&(d.professText=r),s.set("confessionReleaseObj",d),wx.redirectTo({url:"/pages/sevenday/myprofession/index?id="+e.data.id})}})}))},upLoadFile:function(e,a,i){var n=this,o=this.data.id,r=0===e?"图片":"录音";return i&&this.loading("正在上传"),s.wx2promiseify(wx.uploadFile,{url:t.sevenDayDomain+"/"+o+"/upload.json",filePath:a,name:"file",header:{token:s.$user.token,"content-type":"multipart/form-data"},formData:{fileType:e},success:function(e){return n.loading(!1),JSON.parse(e.data).data.id},fail:function(e){n.loading(!1),i&&n.toast(r+"上传失败")}})},textAreaInputHandler:function(e){var t=e.detail.value.replace(/\n/g,"");this.setData({professText:t})},changeModalContainer:function(e){var t=e.currentTarget.dataset.modal;this.setData({previewEditedImage:!1,previewImgURL:"",modalType:t})},createCard:function(e){var a=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,a){return function i(s,n){try{var o=t[s](n),r=o.value}catch(e){return void a(e)}if(!o.done)return Promise.resolve(r).then((function(e){i("next",e)}),(function(e){i("throw",e)}));e(r)}("next")}))}}(regeneratorRuntime.mark((function i(){var n,o,r,d,c,u;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(!a.isRequesting){i.next=2;break}return i.abrupt("return");case 2:if(a.isRequesting=!0,n=e.currentTarget.dataset.sendtype,o=a.data,r=o.professText,d=o.picIdList,c=o.id,u=o.hasConfession,d.length){i.next=8;break}return a.toast("请添加图片～"),i.abrupt("return");case 8:u&&a.stats("b_movie_2h1u0wfg_mv",{id:c}),a.loading(!0),s.request().post(t.sevenDayDomain+"/uni/"+c+"/card.json").header("token",s.$user.token).query().send({content:r.trim(),picIds:d.join(","),sendType:n}).end((function(e,t){a.loading(!1),t.body.success?wx.redirectTo({url:"/pages/sevenday/detail/index?id="+c+"&tabIndex=0&showToast=true&cardid="+s.getPropSafely("body.data.id",t,0)+"&prePage=home"}):a.toast(t.body.error.message),a.isRequesting=!1}));case 11:case"end":return i.stop()}}),i,a)})))()},imageLoad:function(e){var t=750/(e.detail.width/e.detail.height),a=this.data.imgheights;a[e.target.dataset.id]=t,this.setData({imgheights:a})},onSwiperChange:function(e){this.setData({current:e.detail.current})},collectFormId:function(e){s.collectFormId(e.detail.formId)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/sevenday/release/index.js'});require("pages/sevenday/release/index.js");