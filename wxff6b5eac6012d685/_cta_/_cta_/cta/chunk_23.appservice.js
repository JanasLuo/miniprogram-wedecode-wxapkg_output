$gwx8_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_16 || [];
function gz$gwx8_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cellContent'])
Z([3,'background:white;position:relative;'])
Z([[7],[3,'logoUrl']])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_16=true;
var x=['./cta/pages/tgBecomeVolunteers/tgBecomeVolunteers.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_16_1()
var fUF=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,2,e,s,gg)){cVF.wxVkey=1
}
var hWF=_v()
_(fUF,hWF)
if(_oz(z,3,e,s,gg)){hWF.wxVkey=1
}
cVF.wxXCkey=1
hWF.wxXCkey=1
_(r,fUF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/tgBecomeVolunteers/tgBecomeVolunteers.wxml'] = [$gwx8_XC_16, './cta/pages/tgBecomeVolunteers/tgBecomeVolunteers.wxml'];else __wxAppCode__['cta/pages/tgBecomeVolunteers/tgBecomeVolunteers.wxml'] = $gwx8_XC_16( './cta/pages/tgBecomeVolunteers/tgBecomeVolunteers.wxml' );
	;__wxRoute = "cta/pages/tgBecomeVolunteers/tgBecomeVolunteers";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/tgBecomeVolunteers/tgBecomeVolunteers.js";define("cta/pages/tgBecomeVolunteers/tgBecomeVolunteers.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../utils/fdUtil"),a=require("../../../utils/util");Page({data:{from:"",id:"",type:"志愿者",logoUrl:"",province:"",city:"",address:"",name:"",volunteerGender:"",volunteerIdcard:"",volunteerEducation:"",volunteerTel:"",volunteerEmail:"",describeInfo:"",sexList:["男","女"],eduList:["研究生及以上","大学本科","大学专科","高中/职中","初中","其他"],volunteerNation:"",nationList:["汉族","满族","蒙古族","回族","藏族","维吾尔族","苗族","彝族","壮族","布依族","侗族","瑶族","白族","土家族","哈尼族","哈萨克族","傣族","黎族","傈僳族","佤族","畲5族","高山族","拉祜族","水族","东乡族","纳西族","景颇族","柯尔克孜族","土族","达斡尔族","仫佬族","羌族","布朗族","撒拉族","毛南族","仡佬族","锡伯族","阿昌族","普米族","朝鲜族","塔吉克族","怒族","乌孜别克族","俄罗斯族","鄂温克族","德昂族","保安族","裕固族","京族","塔塔尔族","独龙族","鄂伦春族","赫哲族","门巴族","珞巴族","基诺族"],volunteerVocation:"",workList:["市场/销售/商务","行政","产品/运营人员","财务/会计/出纳/审计","律师/法务","服务业人员","农林牧渔劳动者全职家庭主妇/夫","离休/退休","老师","科研人员","采购","人力","个体经营者","企业管理者设计从业者","技术开发/工程师","工人劳动者","自由职业","学生","医护人员","党政机关人员","其他"],descLength:0,expList:[{title:"有网球经验"},{title:"有网球行业从业经验"},{title:"都没有"}],areaList:[{title:"进家庭"},{title:"进幼儿园"},{title:"进校园"},{title:"进社区"},{title:"进乡村"}],serverList:[{title:"无"},{title:"1-10/小时"},{title:"10-100/小时"},{title:"100小时以上"}],volunteerServiceExperience:"",volunteerServiceArea:"",tennisExperience:""},descInput:function(e){this.data.describeInfo=e.detail.value;this.setData({descLength:this.data.describeInfo.length})},selOptionItem:function(e){var t=e.currentTarget.dataset.index,a=e.currentTarget.dataset.type,i=[];"option1"==a?i=this.data.expList:"option2"==a&&(i=this.data.areaList);i.forEach((function(e,a){t==a&&(e.isSel=!e.isSel)})),"option1"==a?this.setData({expList:this.data.expList}):"option2"==a&&this.setData({areaList:this.data.areaList})},selItem:function(e){var t=e.currentTarget.dataset.index;this.data.serverList.forEach((function(e,a){e.isSel=!1,t==a&&(e.isSel=!0)}));this.setData({serverList:this.data.serverList})},eduTypeSel:function(e){var t=this.data.eduList[parseInt(e.detail.value)];this.setData({volunteerEducation:t})},nationSel:function(e){var t=this.data.nationList[parseInt(e.detail.value)];this.setData({volunteerNation:t})},workSel:function(e){var t=this.data.workList[parseInt(e.detail.value)];this.setData({volunteerVocation:t})},sexTypeSel:function(e){var t=this.data.sexList[parseInt(e.detail.value)];this.setData({volunteerGender:t})},selectImg:function(){var e=this;wx.chooseMedia({count:1,mediaType:["image"],sourceType:["album","camera"],success:function(t){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500});var a=t.tempFiles[0].tempFilePath;console.log("localPath-------\x3e",a),e.uploadFiles(a)}})},uploadFiles:function(t){var a=this;wx.uploadFile({url:getApp().globalData.url+"blade-resource/oss/endpoint/check-put-file?basepath=tourstrategy",filePath:t,name:"file",header:e({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(e){var t=JSON.parse(e.data);if(200===t.code){var i=t.data.link;console.log("图片地址：",i),a.setData({logoUrl:i})}else wx.showToast({title:"上传图片失败",icon:"none",duration:2e3})},fail:function(e){wx.showToast({title:"上传图片失败",icon:"none",duration:2e3})}})},delImg:function(){this.setData({logoUrl:""})},changeArea:function(e){console.log(e.detail.value);var t=e.detail.value,a=t[0],i="";t.length>=2&&(i=t[1]),this.setData({province:a,city:i})},myInputAction:function(e){var t=e.currentTarget.dataset.type,a=e.detail.value;"name"==t?this.data.name=a:"address"==t?this.data.address=a:"volunteerIdcard"==t?this.data.volunteerIdcard=a:"volunteerTel"==t?this.data.volunteerTel=a:"volunteerEmail"==t&&(this.data.volunteerEmail=a)},endInputIdcard:function(e){var a=e.detail.value;if(a){t.checkIdCard(a,0);if(t.checkIdCard(a,0)){var i=a.substring(6,10),n=(new Date).getFullYear()-parseInt(i);this.setData({ageGroup:n}),console.log("===>>>",n)}else t.showFaileAction("请输入正确的身份证号码")}},pushBtnAction:function(){if(this.data.name)if(this.data.volunteerIdcard)if(t.checkIdCard(this.data.volunteerIdcard,0))if(this.data.volunteerGender)if(this.data.volunteerNation)if(this.data.volunteerEducation)if(this.data.province&&this.data.address)if(this.data.volunteerEmail)if(this.data.volunteerTel)if(this.data.volunteerVocation){var e=[];if(this.data.expList.forEach((function(t){t.isSel&&e.push(t.title)})),e.length>0&&(this.data.volunteerServiceExperience=e.join(",")),this.data.volunteerServiceExperience){var a=[];if(this.data.areaList.forEach((function(e){e.isSel&&a.push(e.title)})),a.length>0&&(this.data.volunteerServiceArea=a.join(",")),this.data.volunteerServiceArea){var i=[];this.data.serverList.forEach((function(e){e.isSel&&i.push(e.title)})),i.length>0&&(this.data.tennisExperience=i.join(",")),this.data.tennisExperience?(console.log("===>",this.data),this.upServer()):t.showFaileAction("请选择服务经验")}else t.showFaileAction("请选择服务领域")}else t.showFaileAction("请选择网球基础和从业经验")}else t.showFaileAction("请选择职业");else t.showFaileAction("请输入联系电话");else t.showFaileAction("请输入联系邮箱");else t.showFaileAction("请完善通讯地址");else t.showFaileAction("请选择最高学历");else t.showFaileAction("请选择民族");else t.showFaileAction("请选择性别");else t.showFaileAction("请输入正确的身份证号码");else t.showFaileAction("请输入身份证号码");else t.showFaileAction("请输入姓名")},upServer:function(){var e=this,i={userOpenid:wx.getStorageSync("openId"),name:this.data.name,type:this.data.type,logoUrl:this.data.logoUrl,province:this.data.province,city:this.data.city,address:this.data.address,volunteerGender:this.data.volunteerGender,volunteerIdcard:this.data.volunteerIdcard,volunteerEducation:this.data.volunteerEducation,volunteerTel:this.data.volunteerTel,volunteerEmail:this.data.volunteerEmail,volunteerNation:this.data.volunteerNation,volunteerVocation:this.data.volunteerVocation,volunteerServiceExperience:this.data.volunteerServiceExperience,volunteerServiceArea:this.data.volunteerServiceArea,tennisExperience:this.data.tennisExperience,describeInfo:this.data.describeInfo};"edit"==this.data.from&&(console.log("编辑---\x3e",this.data.id),i.id=this.data.id),a.post(getApp().globalData.url+"tp-base/api/mini-promoter-info/add",i,(function(a){console.log("westson---\x3e提交申请成为志愿者接口调用",a.data),200==a.data.code?("edit"==e.data.from?t.showSucAction("提交成功"):t.showSucAction("申请成功"),setTimeout((function(){var e=getCurrentPages();e[e.length-2].getPageData(),wx.navigateBack()}),500)):t.showFaileAction(a.data.msg)}))},getSelfData:function(){var e=this,i=wx.getStorageSync("openId");a.requestGet(getApp().globalData.url+"tp-base/api/mini-promoter-info/getByOpenId/"+i+"/志愿者",{},(function(a){if(console.log("自己的数据==》",a),200==a.data.code){var i=a.data.data;if(i.id){var n="";if(i.volunteerIdcard){var o=i.volunteerIdcard.substring(6,10);n=(new Date).getFullYear()-parseInt(o)}var r=i.volunteerServiceExperience;r&&e.data.expList.forEach((function(e){r.includes(e.title)&&(e.isSel=!0)}));var s=i.volunteerServiceArea;s&&e.data.areaList.forEach((function(e){s.includes(e.title)&&(e.isSel=!0)}));var l=i.tennisExperience;l&&e.data.serverList.forEach((function(e){l.includes(e.title)&&(e.isSel=!0)})),e.setData({id:i.id,logoUrl:i.logoUrl,name:i.name,province:i.province,city:i.city,address:i.address,volunteerGender:i.volunteerGender,volunteerIdcard:i.volunteerIdcard,ageGroup:n,volunteerEducation:i.volunteerEducation,volunteerTel:i.volunteerTel,volunteerEmail:i.volunteerEmail,volunteerNation:i.volunteerNation,volunteerVocation:i.volunteerVocation,volunteerServiceExperience:i.volunteerServiceExperience,volunteerServiceArea:i.volunteerServiceArea,tennisExperience:i.tennisExperience,describeInfo:i.describeInfo,descLength:i.describeInfo.length,expList:e.data.expList,areaList:e.data.areaList,serverList:e.data.serverList})}}else t.showFaileAction(a.data.msg)}))},onLoad:function(e){var t=e.from;"edit"==t&&(this.setData({from:t}),this.getSelfData())},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/tgBecomeVolunteers/tgBecomeVolunteers.js'});require("cta/pages/tgBecomeVolunteers/tgBecomeVolunteers.js");