$gwx8_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_15 || [];
function gz$gwx8_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cellContent'])
Z([3,'background:white;position:relative;'])
Z([[7],[3,'logoUrl']])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_15=true;
var x=['./cta/pages/tgBecomeUnits/tgBecomeUnits.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_15_1()
var bQF=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oRF=_v()
_(bQF,oRF)
if(_oz(z,2,e,s,gg)){oRF.wxVkey=1
}
var xSF=_v()
_(bQF,xSF)
if(_oz(z,3,e,s,gg)){xSF.wxVkey=1
}
oRF.wxXCkey=1
xSF.wxXCkey=1
_(r,bQF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/tgBecomeUnits/tgBecomeUnits.wxml'] = [$gwx8_XC_15, './cta/pages/tgBecomeUnits/tgBecomeUnits.wxml'];else __wxAppCode__['cta/pages/tgBecomeUnits/tgBecomeUnits.wxml'] = $gwx8_XC_15( './cta/pages/tgBecomeUnits/tgBecomeUnits.wxml' );
	;__wxRoute = "cta/pages/tgBecomeUnits/tgBecomeUnits";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/tgBecomeUnits/tgBecomeUnits.js";define("cta/pages/tgBecomeUnits/tgBecomeUnits.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../utils/fdUtil"),o=require("../../../utils/util");Page({data:{from:"",id:"",name:"",type:"合作单位",logoUrl:"",province:"",city:"",address:"",corporationName:"",corporationGender:"",corporationIdcard:"",corporationEducation:"",corporationTel:"",directorName:"",directorGender:"",directorIdcard:"",directorEducation:"",directorTel:"",companyCode:"",describeInfo:"",sexList:["男","女"],eduList:["博士研究生","硕士研究生","本科","专科","高中","初中","其他"],descLength:0},descInput:function(t){this.data.describeInfo=t.detail.value;this.setData({descLength:this.data.describeInfo.length})},eduTypeSel:function(t){var a=this.data.eduList[parseInt(t.detail.value)];this.setData({corporationEducation:a})},sexTypeSel:function(t){var a=t.currentTarget.dataset.type,o=this.data.sexList[parseInt(t.detail.value)];"法人"==a?this.setData({corporationGender:o}):this.setData({directorGender:o})},selectImg:function(){var t=this;wx.chooseMedia({count:1,mediaType:["image"],sourceType:["album","camera"],success:function(a){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500});var o=a.tempFiles[0].tempFilePath;console.log("localPath-------\x3e",o),t.uploadFiles(o)}})},uploadFiles:function(a){var o=this;wx.uploadFile({url:getApp().globalData.url+"blade-resource/oss/endpoint/check-put-file?basepath=tourstrategy",filePath:a,name:"file",header:t({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(t){var a=JSON.parse(t.data);if(200===a.code){var e=a.data.link;console.log("图片地址：",e),o.setData({logoUrl:e})}else wx.showToast({title:"上传图片失败",icon:"none",duration:2e3})},fail:function(t){wx.showToast({title:"上传图片失败",icon:"none",duration:2e3})}})},delImg:function(){this.setData({logoUrl:""})},changeArea:function(t){console.log(t.detail.value);var a=t.detail.value,o=a[0],e="";a.length>=2&&(e=a[1]),this.setData({province:o,city:e})},myInputAction:function(t){var a=t.currentTarget.dataset.type,o=t.detail.value;"name"==a?this.data.name=o:"address"==a?this.data.address=o:"corporationName"==a?this.data.corporationName=o:"corporationIdcard"==a?this.data.corporationIdcard=o:"corporationTel"==a?this.data.corporationTel=o:"directorName"==a?this.data.directorName=o:"directorIdcard"==a?this.data.directorIdcard=o:"directorEducation"==a?this.data.directorEducation=o:"directorTel"==a?this.data.directorTel=o:"companyCode"==a&&(this.data.companyCode=o)},pushBtnAction:function(){this.data.name?this.data.province&&this.data.address?this.data.corporationName?this.data.corporationGender?this.data.corporationIdcard?a.checkIdCard(this.data.corporationIdcard,0)?this.data.corporationEducation?this.data.corporationTel?this.data.directorName?this.data.directorGender?this.data.directorIdcard?a.checkIdCard(this.data.directorIdcard,0)?this.data.directorEducation?this.data.directorTel?this.data.companyCode?this.data.companyCode.length>20?a.showFaileAction("请输入正确的代码"):(console.log("===>",this.data),this.upServer()):a.showFaileAction("请输入组织机构代码"):a.showFaileAction("请输入负责人联系电话"):a.showFaileAction("请输入负责人职务"):a.showFaileAction("请输入正确的身份证号码"):a.showFaileAction("请输入负责人身份证号码"):a.showFaileAction("请选择负责人性别"):a.showFaileAction("请输入负责人姓名"):a.showFaileAction("请输入法人联系电话"):a.showFaileAction("请选择法人最高学历"):a.showFaileAction("请输入正确的身份证号码"):a.showFaileAction("请输入法人身份证号码"):a.showFaileAction("请选择法人性别"):a.showFaileAction("请输入法人姓名"):a.showFaileAction("请完善通讯地址"):a.showFaileAction("请输入单位名称")},upServer:function(){var t=this,e={userOpenid:wx.getStorageSync("openId"),name:this.data.name,type:this.data.type,logoUrl:this.data.logoUrl,province:this.data.province,city:this.data.city,address:this.data.address,corporationName:this.data.corporationName,corporationGender:this.data.corporationGender,corporationIdcard:this.data.corporationIdcard,corporationEducation:this.data.corporationEducation,corporationTel:this.data.corporationTel,directorName:this.data.directorName,directorGender:this.data.directorGender,directorIdcard:this.data.directorIdcard,directorEducation:this.data.directorEducation,directorTel:this.data.directorTel,companyCode:this.data.companyCode,describeInfo:this.data.describeInfo};"edit"==this.data.from&&(console.log("编辑---\x3e",this.data.id),e.id=this.data.id),o.post(getApp().globalData.url+"tp-base/api/mini-promoter-info/add",e,(function(o){console.log("westson---\x3e提交推广合作单位接口调用",o.data),200==o.data.code?("edit"==t.data.from?a.showSucAction("提交成功"):a.showSucAction("注册成功"),setTimeout((function(){var t=getCurrentPages();t[t.length-2].getPageData(),wx.navigateBack()}),500)):a.showFaileAction(o.data.msg)}))},getSelfData:function(){var t=this,e=wx.getStorageSync("openId");o.requestGet(getApp().globalData.url+"tp-base/api/mini-promoter-info/getByOpenId/"+e+"/合作单位",{},(function(o){if(console.log("自己的数据==》",o),200==o.data.code){var e=o.data.data;e.id&&t.setData({id:e.id,name:e.name,logoUrl:e.logoUrl,province:e.province,city:e.city,address:e.address,corporationName:e.corporationName,corporationGender:e.corporationGender,corporationIdcard:e.corporationIdcard,corporationEducation:e.corporationEducation,corporationTel:e.corporationTel,directorName:e.directorName,directorGender:e.directorGender,directorIdcard:e.directorIdcard,directorEducation:e.directorEducation,directorTel:e.directorTel,companyCode:e.companyCode,describeInfo:e.describeInfo,descLength:e.describeInfo.length})}else a.showFaileAction(o.data.msg)}))},onLoad:function(t){var a=t.from;"edit"==a&&(this.setData({from:a}),this.getSelfData())},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/tgBecomeUnits/tgBecomeUnits.js'});require("cta/pages/tgBecomeUnits/tgBecomeUnits.js");