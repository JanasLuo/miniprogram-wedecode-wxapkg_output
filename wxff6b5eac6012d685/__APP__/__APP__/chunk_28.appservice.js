$gwx_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_21 || [];
function gz$gwx_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_21=true;
var x=['./pages/apply/apply.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_21_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/apply/apply.wxml'] = [$gwx_XC_21, './pages/apply/apply.wxml'];else __wxAppCode__['pages/apply/apply.wxml'] = $gwx_XC_21( './pages/apply/apply.wxml' );
	;__wxRoute = "pages/apply/apply";__wxRouteBegin = true;__wxAppCurrentFile__="pages/apply/apply.js";define("pages/apply/apply.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/defineProperty"),t=getApp(),a=require("../../utils/util");Page({data:{cursor:0,positives:"",reverseSides:"",businessLicenses:"",positives1:"",reverseSides1:"",businessLicenses1:"",cartIds:"",region:["选择省","选择市","选择区"],openId:"",submitFlag:!1},showHelp:function(e){var t=e.currentTarget.dataset.id;a.gotoHelp(t)},bindRegionChange:function(e){this.setData({region:e.detail.value})},uploader2:function(a){a.currentTarget.dataset.cart;var i=this;wx.chooseImage({count:6,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(a){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500});for(var s=0;s<a.tempFiles.length;s++)a.tempFiles[s].size>1048576&&wx.showModal({content:"图片太大，不允许上传",showCancel:!1,success:function(e){e.confirm}});a.tempFiles.length>1&&wx.showModal({content:"最多能上传1张图片",showCancel:!1,success:function(e){e.confirm}}),a.tempFiles.length<=1&&i.setData({imagesList:a.tempFiles[0].path}),wx.uploadFile({url:t.globalData.url+"blade-resource/oss/endpoint/check-put-file",filePath:a.tempFiles[0].path,name:"file",header:e({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(e){400===(e=JSON.parse(e.data)).code?wx.showToast({title:e.msg,icon:"none",duration:2e3}):i.setData({businessLicenses1:e.data.link})}})}})},count:function(e){this.setData({cursor:e.detail.cursor})},formSubmit:function(e){if(!this.data.submitFlag){this.setData({submitFlag:!0});var i=e.detail.value,s=i.name,n=i.phone,o=i.remarks,c=i.cartId,r=i.organizationName,l=this.data.region;if(""===s||""===n||""===c||""===r||"选择省"===l[0]||"选择市"===l[1]||"选择区"===l[2])return this.setData({submitFlag:!1}),wx.showToast({title:"姓名、电话、身份证号、机构名/个人、所在地信息不能为空",icon:"none",duration:2e3}),!1;a.post(t.globalData.url+"xqwl-competition/api/venderapplyinfo/save",{applicantIdcard:c,applicantName:s,applicantOpenid:this.data.openId,applicantOrganizationLicense:"",applicantOrganizationName:r,applicantTel:n,applyMsg:"",applyReason:o,applyStatus:"",applyTime:"",applyType:"",createBy:"",createTime:"",delFlag:"",formId:"",handleBy:"",handleSummary:"",handleTime:"",id:"",idcardPictureBack:this.data.reverseSides1,idcardPictureFront:this.data.positives1,licensePicture:this.data.businessLicenses1,locationCity:this.data.region[1],locationDistrict:this.data.region[2],locationProvince:this.data.region[0],payMsg:"",payStatus:"",payTime:"",updateBy:"",updateTime:""},(function(e){"200"==e.data.code?(wx.showToast({title:"提交成功",icon:"success",duration:3e3,success:function(e){}}),setTimeout((function(){wx.navigateBack({delta:1})}),1e3)):wx.showModal({title:"提示",content:e.data.msg,showCancel:!1,success:function(e){}})}))}},onLoad:function(e){var t=wx.getStorageSync("openId");this.setData({openId:t});try{"ios"==wx.getSystemInfoSync().platform&&(a.msg("警告","IOS系统暂不支持拍照，请从相册选择照片"),this.setData({sourceType:["album"]}))}catch(e){}}});
},{isPage:true,isComponent:true,currentFile:'pages/apply/apply.js'});require("pages/apply/apply.js");