$gwx59_XC_79=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_79 || [];
function gz$gwx59_XC_79_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_79_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_79_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_79_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'medical-user-wrapper'])
Z([[7],[3,'loading']])
Z([3,'getInquiryUserInfo'])
Z([[6],[[7],[3,'pageError']],[3,'img']])
Z([[6],[[7],[3,'pageError']],[3,'message']])
Z([[6],[[7],[3,'pageError']],[3,'show']])
Z([[6],[[7],[3,'pageError']],[3,'textOK']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[6],[[7],[3,'pageError']],[3,'show']]]])
Z([3,'medical-user-inner'])
Z([3,'info-icon'])
Z([3,'https://p0.meituan.net/waimaiwxapp/d7e81e8b1d42a328d3c219819ed3518b562.png'])
Z([[7],[3,'baseInfo']])
Z([3,'getIdValue'])
Z([3,'chooseIdentityImage'])
Z([3,'getAge'])
Z([3,'onIdFieldBlur'])
Z([[7],[3,'card_list']])
Z([[7],[3,'certificate_type']])
Z([[7],[3,'certified_user_profile']])
Z([[7],[3,'formError']])
Z([3,'medical-user-form'])
Z([3,'b_waimai_2wbc46a5_mv'])
Z([[7],[3,'medical_user_widgets']])
Z([[7],[3,'mode']])
Z([[7],[3,'multiple_real_name_authentication']])
Z([[7],[3,'uniquePhoneList']])
Z([[7],[3,'isShowGuardian']])
Z([3,'guardianChange'])
Z(z[16])
Z(z[19])
Z([[7],[3,'guardianInfo']])
Z(z[24])
Z([3,'onToastHide'])
Z([[7],[3,'duration']])
Z([[7],[3,'toastMessage']])
Z([[7],[3,'toastShow']])
Z([3,'cancelExistUserDialog'])
Z([3,'coverExistUser'])
Z([[6],[[7],[3,'pop_up_info']],[3,'desc']])
Z([[6],[[7],[3,'pop_up_info']],[3,'title']])
Z([[7],[3,'medicalUserExistShow']])
Z([1,false])
Z([3,'继续保存'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_79_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_79_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_79=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_79=true;
var x=['./sub_drug/sub-drug-inner/prescription-drug/medical-user/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_79_1()
var eD6=_n('view')
_rz(z,eD6,'class',0,e,s,gg)
var oF6=_n('loading-page')
_rz(z,oF6,'show',1,e,s,gg)
_(eD6,oF6)
var xG6=_mz(z,'error',['bind:tabErrorBase',2,'img',1,'message',2,'show',3,'textConfirm',4],[],e,s,gg)
_(eD6,xG6)
var bE6=_v()
_(eD6,bE6)
if(_oz(z,7,e,s,gg)){bE6.wxVkey=1
var oH6=_n('view')
_rz(z,oH6,'class',8,e,s,gg)
var cJ6=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(oH6,cJ6)
var hK6=_mz(z,'medical-form',['baseInfo',11,'bind:IdValue',1,'bind:chooseIdentityImage',2,'bind:getAge',3,'bind:onIdFieldBlur',4,'certificateTypes',5,'certificate_type',6,'certifiedUser',7,'formError',8,'id',9,'idOcrViewBid',10,'medicalUserWidgets',11,'mode',12,'multiple_real_name_authentication',13,'uniquePhoneList',14],[],e,s,gg)
_(oH6,hK6)
var fI6=_v()
_(oH6,fI6)
if(_oz(z,26,e,s,gg)){fI6.wxVkey=1
var oL6=_mz(z,'guardian-info',['bind:guardianChange',27,'certificateTypes',1,'formError',2,'guardianInfo',3,'multiple_real_name_authentication',4],[],e,s,gg)
_(fI6,oL6)
}
fI6.wxXCkey=1
fI6.wxXCkey=3
_(bE6,oH6)
}
var cM6=_mz(z,'toast',['bind:toastHide',32,'duration',1,'message',2,'show',3],[],e,s,gg)
_(eD6,cM6)
var oN6=_mz(z,'dialog-common',['bind:cancel',36,'bind:sure',1,'bodyText',2,'headerText',3,'show',4,'showCloseBtn',5,'sureText',6],[],e,s,gg)
_(eD6,oN6)
bE6.wxXCkey=1
bE6.wxXCkey=3
_(r,eD6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_79";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_79();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_drug/sub-drug-inner/prescription-drug/medical-user/index.wxml'] = [$gwx59_XC_79, './sub_drug/sub-drug-inner/prescription-drug/medical-user/index.wxml'];else __wxAppCode__['sub_drug/sub-drug-inner/prescription-drug/medical-user/index.wxml'] = $gwx59_XC_79( './sub_drug/sub-drug-inner/prescription-drug/medical-user/index.wxml' );
	;__wxRoute = "sub_drug/sub-drug-inner/prescription-drug/medical-user/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_drug/sub-drug-inner/prescription-drug/medical-user/index.js";define("sub_drug/sub-drug-inner/prescription-drug/medical-user/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../../@babel/runtime/helpers/defineProperty"),a=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../shangou/adapter/index.js"),d=e(require("../../../../shangou/pages/base.js")),o=require("../../../../shangou/api/index.js"),_=require("../../../../shangou/api/analytics.js"),s=require("../../utils/format-user-number.js"),c=require("../model/models.js"),u=require("../util/formUtils.js"),l=require("../../sub-im/im-init/card-type.js"),p=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0}),g=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,m=require("../../../../shangou/utils/mix.js"),f={pageName:"medical-user",data:{isIpx:require("../../../../shangou/utils/ipx.js")(),medical_user_widgets:[],mode:"create",baseInfo:{identity_card_no:"",name:"",weight:0},loading:!0,toastShow:!1,isShowGuardian:!1,guardian_age_limit:-1,guardian_tip:"",guardianInfo:{guardian_name:"",guardian_identity_card_no:"",tips:"",guardian_certificate_type:c.CertificateType.ID_CARD,guardian_certificate_type_desc:"身份证",guardian_bank_card_no:"",guardian_identity_card_pic_url:"",guardian_identity_card_pic_key:""},formError:{},medicalUserExistShow:!1,pop_up_info:null,exist_medical_user_id:null,pageError:{message:"加载失败，请稍后重试",img:"no-shop",textOK:"重新加载",zindex:1001,isInner:!0,show:!1,more:-1},card_list:[{id:1,name:"身份证"}],multiple_real_name_authentication:!1},onLoad:function(e){var i=e.id,a=void 0===i?"":i,t=e.mode,r=e.PhoneList,n=void 0===r?null:r,d=e.stid,o=e.from,s=void 0===o?"":o,c=e.inquiryId;this.stid=d,this.from=s,this.inquiryId=c,this.option_id=a,p.setNavigationBarTitle({title:a?"编辑用药人":"添加用药人"}),this.setData({mode:t,medical_user_id:a,uniquePhoneList:JSON.parse(n)||[]}),this.getInquiryUserInfo(),p.hideNavigationBarLoading(),(0,_.manual_pv)({c_id:"c_waimai_8odsazsi"})},onShow:function(){this.verifyActivity(),p.hideNavigationBarLoading()},onUnload:function(){},getInquiryUserInfo:function(){var e=this;return r(a().mark((function i(){var r,n,d,_,s,c,u,l,p,g,m,f,y,h,b,v,I,k,w,x,q,D,C,T,A,S,E,U,j,B,N,F;return a().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return i.prev=0,r={medical_user_id:e.data.medical_user_id},i.next=4,(0,o.getInquiryUserForm)(r);case 4:n=i.sent,d=n.identity_card_no,_=n.name,s=n.weight,c=n.gender,u=n.birthday,l=n.medical_user_widgets,p=n.certified_user_profile,g=void 0===p?null:p,m=n.mobile,f=void 0===m?"":m,y=n.encrypt_mobile,h=void 0===y?"":y,b=n.certificate_type,v=n.bank_card_no,I=n.identity_card_pic_url,k=n.identity_card_pic_key,w=n.card_list,x=n.guardian_tip,q=n.guardian_age_limit,D=n.guardian_name,C=n.guardian_identity_card_no,T=n.encrypted_guardian_identity_card_no,A=n.guardian_certificate_type,S=n.guardian_bank_card_no,E=n.encrypt_guardian_bank_card_no,U=n.guardian_identity_card_pic_url,j=n.guardian_identity_card_pic_key,B=n.multiple_real_name_authentication,e.initGuardianBankCardNo=S||"",N={identity_card_no:d,name:_,weight:s,gender:c,birthday:u,mobile:f,encrypt_mobile:h,certificate_type:e.getCertificateType(w,b).id,certificate_type_desc:e.getCertificateType(w,b).name,bank_card_no:v,identity_card_pic_url:I,identity_card_pic_key:k},F=t(t({},e.data.guardianInfo),{},{tips:x,guardian_name:D,guardian_identity_card_no:C,encrypted_guardian_identity_card_no:T,guardian_certificate_type:e.getCertificateType(w,A).id,guardian_certificate_type_desc:e.getCertificateType(w,A).name,guardian_bank_card_no:S,encrypt_guardian_bank_card_no:E,guardian_identity_card_pic_url:U,guardian_identity_card_pic_key:j}),e.setData({baseInfo:N,medical_user_widgets:l,certified_user_profile:g,guardianInfo:F,guardian_age_limit:q,loading:!1,pageError:t(t({},e.data.pageError),{},{show:!1}),card_list:w,multiple_real_name_authentication:B}),i.next=43;break;case 39:i.prev=39,i.t0=i.catch(0),e.setData({loading:!1,pageError:t(t({},e.data.pageError),{},{show:!0,message:i.t0.msg||"您的网络好像不太给力，请稍后再试～"})}),e.toasts(i.t0.msg);case 43:case"end":return i.stop()}}),i,null,[[0,39]])})))()},getCertificateType:function(e,i){return!i||!e||e.length<=0?{name:"身份证",id:1}:e.find((function(e){return e.id===i}))||e[0]},guardianChange:function(e){var i=e.detail;this.setData({guardianInfo:t({},i)})},onDelete:function(){var e=this;return r(a().mark((function i(){var t;return a().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return t={type:3,medical_user_id:e.data.medical_user_id},i.prev=1,i.next=4,(0,o.deleteInquiryInfo)(t);case 4:e.toasts("删除成功"),p.navigateBack(),i.next=12;break;case 8:i.prev=8,i.t0=i.catch(1),e.toasts(i.t0.msg),p.showToast({title:i.t0.msg||"您的网络好像不太给力，请稍后再试～",icon:"none"});case 12:case"end":return i.stop()}}),i,null,[[1,8]])})))()},onSubmitClick:function(){this.submitForm()},submitForm:function(){var e=arguments,i=this;return r(a().mark((function r(){var n,d,_,c,p,g,m,f,y,h,b,v,I,k,w,x,q,D,C,T,A,S,E,U,j,B,N,F,M,O;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(n=e.length>0&&void 0!==e[0]&&e[0],i.setData({formError:{}}),a.prev=2,d=null,_=i.selectComponent("#medical-user-form")||{},c=_.getDiseasesForm(),p=i.data.baseInfo,g=p.mobile,m=p.encrypt_mobile,f=t(t({},_.getBaseInfo()),{},{guardian_info:t({},i.data.guardianInfo)}),(y=(0,u.formValidation)(f,i.data.isShowGuardian,m)).isValid){a.next=12;break}return i.errorTip(y.errorField,y.errorFieldMsg),a.abrupt("return");case 12:if(m&&f.mobile.includes("****")&&(f=Object.assign(f,{mobile:m})),f.mobile||(f=Object.assign(f,{mobile:m||g})),f.name=(f.name||"").trim(),f.mobile=(0,s.clearAutoSpace)(f.mobile),f.identity_card_no=(f.identity_card_no||"").includes("****")?f.encrypted_identity_card_no:(0,s.clearAutoSpace)(f.identity_card_no),delete f.guardian_info,h=f.weight,b=i.data.guardianInfo,v=b.guardian_identity_card_no,I=b.guardian_name,k=b.encrypted_guardian_identity_card_no,w=b.encrypt_guardian_bank_card_no,x=b.guardian_bank_card_no,q=i.initGuardianBankCardNo===x?w:x,D=(v||"").includes("****")?k:v,C=t(t(t(t({},c.diseasesForm),f),{},{weight:h},i.data.guardianInfo),{},{guardian_name:(I||"").trim(),guardian_identity_card_no:(0,s.clearAutoSpace)(D),guardian_bank_card_no:q}),i.encrypted_identity_card_no&&(C.encrypted_identity_card_no=i.encrypted_identity_card_no),i.data.isShowGuardian||(C.weight=void 0,C.guardian_name="",C.guardian_identity_card_no="",C.guardian_certificate_type=null,C.guardian_certificate_type_desc=null,C.guardian_identity_card_pic_url=null,C.guardian_identity_card_pic_key=null,C.guardian_bank_card_no=null),d=t({medical_user:JSON.stringify(C),medical_user_id:i.data.medical_user_id},i.user_info_yoda),n&&(d.medical_user_id=i.data.exist_medical_user_id),"drugAskDoctor"!==i.from){a.next=33;break}return d.medical_user_id=i.option_id,a.next=31,(0,o.certifyMedicalUser)(t(t({},d),{},{inquiry_id:i.inquiryId}));case 31:a.next=35;break;case 33:return a.next=35,(0,o.updateInquiryInfo)(d);case 35:i.toasts("保存成功"),i.setBackInfo(),a.next=48;break;case 39:if(a.prev=39,a.t0=a.catch(2),T=a.t0.code,A=void 0===T?-1:T,S=a.t0.data,E=void 0===S?{}:S,U=a.t0.msg,j=void 0===U?"":U,B=E.medical_user_id,N=E.pop_up_info,M=(F=void 0===N?{}:N).desc,O=F.title,!(209===A&&B&&M&&O)){a.next=46;break}return i.setData({medicalUserExistShow:!0,pop_up_info:E.pop_up_info,exist_medical_user_id:E.medical_user_id}),a.abrupt("return");case 46:i.toasts(j,A===l.ErrorCodes.NAME_ID_BANK_NOT_MATCH?6e3:3e3),6001===A?i.yoda(a.t0):217===A?i.errorTip("usermatch",j):214===A?i.errorTip("guardmatch",j):213===A?(i.errorTip("",j),i.setBackInfo()):i.errorTip("err",j,A===l.ErrorCodes.NAME_ID_BANK_NOT_MATCH?6e3:3e3);case 48:case"end":return a.stop()}}),r,null,[[2,39]])})))()},setBackInfo:function(){var e=getCurrentPages();e[e.length-2].shouldUpdate=!0,p.navigateBack()},getAge:function(e){var i=e.detail,a=!1;"boolean"!=typeof i&&i<this.data.guardian_age_limit&&i>-1&&(a=!0,(0,_.event)({event_type:"view",val_bid:"b_waimai_92yiwcaa_mv",val_lab:{stid:this.stid}})),this.setData({isShowGuardian:a})},getIdValue:function(e){var i=e.detail;18===i.length&&this.fetchUserInfoWithId(i,c.CertificateType.ID_CARD)},fetchUserInfoWithId:function(e,i){var t=this;return r(a().mark((function r(){var n;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if("drugAskDoctor"===t.from){a.next=2;break}return a.abrupt("return");case 2:return a.next=4,(0,o.getMedicalUserByCard)({identity_card_no:e,certificate_type:i});case 4:(n=a.sent)&&(t.toasts("检测到该证件号属于".concat(n.name,"，已自动填写该成员信息")),t.setData({baseInfo:n,medical_user_id:n.medical_user_id}),t.encrypted_identity_card_no=n.encrypted_identity_card_no,t.getInquiryUserInfo());case 6:case"end":return a.stop()}}),r)})))()},verifyActivity:function(){var e=getApp().yodaVerifyData;if(getApp().yodaVerifyData=null,e){var i=e.responseCode,a=e.requestCode;this.user_info_yoda={response_code:i,request_code:a},this.submitForm()}},yoda:function(e){var i=e.data.request_code;p.hideLoading(),this.toasts(e.msg),(0,n.Yoda)("antiSpider",Object.assign({redirect:!0,isPositive:!0},{requestCode:i}))},toasts:function(e){var i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:3e3;this.setData({toastShow:!0,toastMessage:e,duration:i})},onToastHide:function(){this.setData({toastShow:!1})},errorTip:function(e,a){var t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:3e3;a&&this.toasts(a,t),this.setData({formError:i({},e,a)})},cancelExistUserDialog:function(){this.setData({medicalUserExistShow:!1,pop_up_info:null,exist_medical_user_id:null})},coverExistUser:function(){this.submitForm(!0)},chooseIdentityImage:function(){(0,_.event)({event_type:"click",val_bid:"b_waimai_2wbc46a5_mc"})},onIdFieldBlur:function(e){var i=e.detail||{},a=i.identity_card_no,t=i.certificate_type;t!==c.CertificateType.ID_CARD&&this.fetchUserInfoWithId(a,t)}},y=m((0,d.default)(f));(0,n.InitPage)(y,g);
},{isPage:true,isComponent:true,currentFile:'sub_drug/sub-drug-inner/prescription-drug/medical-user/index.js'});require("sub_drug/sub-drug-inner/prescription-drug/medical-user/index.js");