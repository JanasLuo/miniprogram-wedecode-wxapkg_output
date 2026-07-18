$gwx11_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_1 || [];
function gz$gwx11_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'Data']],[3,'fieldBirthday']],[1,'M']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_1=true;
var x=['./register/pages/applicant/applicantedit/applicantedit.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_1_1()
var oP=_v()
_(r,oP)
if(_oz(z,0,e,s,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['register/pages/applicant/applicantedit/applicantedit.wxml'] = [$gwx11_XC_1, './register/pages/applicant/applicantedit/applicantedit.wxml'];else __wxAppCode__['register/pages/applicant/applicantedit/applicantedit.wxml'] = $gwx11_XC_1( './register/pages/applicant/applicantedit/applicantedit.wxml' );
	;__wxRoute = "register/pages/applicant/applicantedit/applicantedit";__wxRouteBegin = true;__wxAppCurrentFile__="register/pages/applicant/applicantedit/applicantedit.js";define("register/pages/applicant/applicantedit/applicantedit.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=getApp(),t=require("../../../../utils/util"),i=function(e,t){if(0==t){return!1!==/(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(e)}if(1==t)return e.substring(6,10)+"-"+e.substring(10,12)+"-"+e.substring(12,14);if(2==t)return e.length<18?"":parseInt(e.substr(16,1))%2==1?"M":"F";if(3==t){var i=new Date,a=i.getFullYear(),n=i.getFullYear()-e.substring(6,10)-1;return e.substring(6,10)<a&&n++,n}},a=function(e,t){return!!e||(wx.showToast({title:t,icon:"none",duration:1500}),!1)};Page({data:{name:"",indexIdType:0,arrayIdType:["居民身份证","中国护照","港澳居民来往内地通行证","台湾居民来往大陆通行证","中华人民共和国港澳居民居住证","中华人民共和国台湾居民居住证","外国护照","外国人永久居留身份证（外国人永久居留证）","中华人民共和国外国人工作许可证（A类）","中华人民共和国外国人工作许可证（B类）","中华人民共和国外国人工作许可证（C类）"],phone:"",username:"",unit:"",option:[{level:"0",name:"请选择网球水平"},{level:"1.5",name:"CTR5-10（1.5）"},{level:"2.0",name:"CTR10-15（2.0）"},{level:"2.5",name:"CTR15-30（2.5）"},{level:"3.0",name:"CTR25-40（3.0）"},{level:"3.5",name:"CTR40-55（3.5）"},{level:"4.0",name:"CTR50-65（4.0）"},{level:"4.5",name:"CTR65-80（4.5）"},{level:"5.0",name:"CTR80-90（5.0）"},{level:"5.5",name:"CTR90-105（5.5）"},{level:"6.0",name:"CTR100+（6.0+）"}],memberInfo:{idType:"居民身份证"},sexArr:["保密","男","女"],submitButtonDisable:!1},onLoad:function(e){var t={};"undefined"!=e.item&&(t=JSON.parse(e.item)),this.setData({memberInfo:t});var i="添加常用报名人";null!=t.id&&""!=t.id&&(i="编辑常用报名人"),wx.setNavigationBarTitle({title:i})},bindPickerChangeIdType:function(e){this.setData({indexIdType:e.detail.value})},phone:function(e){var t=e.detail.value;this.setData({phone:t})},username:function(e){var t=e.detail.value;this.setData({username:t})},submit:function(){var i=this.data.memberInfo;if(a(i.name,"请填写姓名")&&a(i.idcard,"请填写身份证号")&&a(i.mobile,"请填写手机号")){if(!/^1[3456789]\d{9}$/.test(i.mobile))return wx.showToast({title:"请填写正确的手机号",icon:"none",duration:1500}),!1;if(a(i.sex,"请选择性别")&&a(i.birthday,"请填写生日")){var n=wx.getStorageSync("openId"),l=wx.getStorageSync("unionid");i.wxOpenid=n,i.wxUnionid=l,i.idType=this.data.arrayIdType[this.data.indexIdType],this.setData({submitButtonDisable:!0}),t.post(e.globalData.url+"tp-base/api/applyinfo/submitPlayers",i,(function(e){wx.showModal({content:"常用人信息保存成功",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(e){wx.redirectTo({url:"/register/pages/applicant/applicant?xiangmuId=true&opt=edit"})}})}),(function(e){console.error("加载失败"+e.errMsg)}),"正在加载...",!1)}}},inputValue:function(e){var t=e.currentTarget.id,a=e.detail.value,n=this.data.memberInfo;if("fieldName"===t)n.name=a;else if("fieldIdcard"===t){if(n.idcard=a,i(a,0)){var l=i(a,1),r=i(a,2),o=i(a,3);n.birthday=l,n.sex=r,n.old=o}}else"fieldSex"===t?n.sex=a:"fieldBirthday"===t?n.birthday=a:"fieldMobile"===t?n.mobile=a:"fieldUnit"===t?n.unit=a:"fieldLevel"===t&&(console.log("value=",a),n.level=this.data.option[a].level);this.setData({memberInfo:n,level:e.detail.value})},onShow:function(){}});
},{isPage:true,isComponent:true,currentFile:'register/pages/applicant/applicantedit/applicantedit.js'});require("register/pages/applicant/applicantedit/applicantedit.js");