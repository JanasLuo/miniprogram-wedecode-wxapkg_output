$gwx9_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_8 || [];
function gz$gwx9_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_8=true;
var x=['./club/pages/setUpClub/setUpClub.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['club/pages/setUpClub/setUpClub.wxml'] = [$gwx9_XC_8, './club/pages/setUpClub/setUpClub.wxml'];else __wxAppCode__['club/pages/setUpClub/setUpClub.wxml'] = $gwx9_XC_8( './club/pages/setUpClub/setUpClub.wxml' );
	;__wxRoute = "club/pages/setUpClub/setUpClub";__wxRouteBegin = true;__wxAppCurrentFile__="club/pages/setUpClub/setUpClub.js";define("club/pages/setUpClub/setUpClub.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),e=getApp(),a=require("../../../utils/util");Page({data:{region:["选择省","选择市","选择区"],natures:["公开","非公开"],tags:["高校校友俱乐部","高校教职工俱乐部","大学网球社","中小学校园俱乐部","公司企业","培训教学组织"],tag:"",nature:"",shuomingLength:0,clubData:{address:"",bannerUrl:"",city:"",createDate:"",delFlag:"",establishDate:"",hostCourt:"",hostCourtAddress:"",id:"",introduce:"",memberCount:0,name:"",ownerOpenid:"",province:"",publicFlag:""},picture:"",openId:"",clubId:"",name:"",membershipDuration:"",membershipFee:"",introduce:"",createBut:!0},bindRegionChange:function(t){this.setData({region:t.detail.value});var e=this.data.clubData;e.province=this.data.region[0],e.city=this.data.region[1],e.address=this.data.region[2]},bindPicker:function(t){var e=this.data.natures,a=this.data.clubData;a.publicFlag=t.detail.value,this.setData({nature:e[t.detail.value],clubData:a})},bindTags:function(t){var e=this.data.tags,a=this.data.clubData;a.tags=e[t.detail.value],this.setData({tag:e[t.detail.value],clubData:a})},shuoming:function(t){this.setData({shuomingLength:t.detail.value.length})},uploader:function(a){var i=this,n=this.data.clubData;wx.chooseMedia({count:1,sizeType:["compressed"],sourceType:["album","camera"],success:function(a){console.log(a),wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500}),console.log(a.tempFiles.tempFilePath),console.log(a.tempFiles.size),wx.uploadFile({url:e.globalData.url+"blade-resource/oss/endpoint/check-put-file?basepath=club&width=500&height=400",filePath:a.tempFiles[0].tempFilePath,name:"file",header:t({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(t){400===(t=JSON.parse(t.data)).code?wx.showToast({title:t.msg,icon:"none",duration:2e3}):(n.bannerUrl=t.data.link,i.setData({clubData:n,picture:a.tempFiles[0].tempFilePath}))}})}})},formSubmit:function(t){var i=this.data.clubData,n=t.detail.value,o=this;if(i.name=n.name,i.introduce=n.introduce,i.membershipFee=n.money,i.membershipDuration=n.Date,""==i.name)return wx.showToast({title:"俱乐部名称不能为空",duration:2e3,icon:"none"}),!1;if(""==i.bannerUrl)return wx.showToast({title:"俱乐部图片不能为空",duration:2e3,icon:"none"}),!1;if(""==i.introduce)return wx.showToast({title:"俱乐部说明不能为空",duration:2e3,icon:"none"}),!1;if(""==i.publicFlag)return wx.showToast({title:"俱乐部性质不能为空",duration:2e3,icon:"none"}),!1;if(""==i.province||""==i.city||""==i.address)return wx.showToast({title:"俱乐部所在城市不能为空",duration:2e3,icon:"none"}),!1;if(this.data.clubId)a.post(e.globalData.url+"xqwl-club/api/info/update",i,(function(t){200===t.data.code?(wx.showToast({title:"成功",duration:3e3}),wx.navigateBack({delta:1})):400===t.data.code&&wx.showToast({title:t.data.msg,icon:"none",duration:3e3})}));else if(this.data.createBut){console.log("btn"),o.setData({createBut:!1});var s=setTimeout((function(){o.setData({createBut:!0}),clearTimeout(s)}),3e4);i.ownerOpenid=this.data.openId,a.post(e.globalData.url+"xqwl-club/api/info/createClub",i,(function(t){if(200===t.data.code)if("俱乐部名已存在"===t.data.msg)wx.showToast({title:"俱乐部名已存在",icon:"none",duration:3e3});else{wx.showToast({title:"成功",duration:3e3});var e=setTimeout((function(){wx.navigateBack({delta:1}),clearTimeout(e)}),2e3)}else 400===t.data.code&&wx.showToast({title:t.data.msg,icon:"none",duration:3e3})}))}},onLoad:function(t){var e=wx.getStorageSync("openId");this.setData({openId:e}),t.clubId&&(this.setData({clubId:t.clubId}),this.getClub())},getClub:function(){var t=this;a.requestGet(e.globalData.url+"xqwl-club/api/info/getClubDetail",{id:this.data.clubId,openId:this.data.openId},(function(e){var a=e.data.data.info;"0"===a.publicFlag?t.setData({nature:"公开"}):"1"===a.publicFlag&&t.setData({nature:"非公开"});var i=t.data.region;i[0]=a.province,i[1]=a.city,i[2]=a.address;var n=t.data.picture;n=a.bannerUrl,t.setData({clubData:a,createOpenId:e.data.data.info.ownerOpenid,relation:e.data.data.relation,region:i,picture:n,name:a.name,membershipDuration:a.membershipDuration,membershipFee:a.membershipFee,introduce:a.introduce,tag:a.tags})}))},onShow:function(){}});
},{isPage:true,isComponent:true,currentFile:'club/pages/setUpClub/setUpClub.js'});require("club/pages/setUpClub/setUpClub.js");