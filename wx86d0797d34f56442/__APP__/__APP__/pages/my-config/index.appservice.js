$gwx_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_68 || [];
function gz$gwx_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-inner'])
Z([3,''])
Z([a,[3,'fixed-topbar '],[[2,'?:'],[[7],[3,'topbarColor']],[1,'topbar-scroll'],[1,'']]])
Z([1,true])
Z([3,'background-color: transparent;'])
Z([3,'my-header-content'])
Z([a,[3,'padding-top:'],[[7],[3,'STATUSBAR_HEIGHT']],[3,'px;']])
Z([3,'user-info-wrapper'])
Z([3,'doAction'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'isLogin']]],[1,'info-top J_ping'],[1,'info-top']])
Z([3,'login'])
Z([3,'MInternetHospital_LogonRegister'])
Z([[2,'!'],[[7],[3,'isLogin']]])
Z([3,'item'])
Z([[7],[3,'initData']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'level']],[[6],[[7],[3,'UserCenterByLevel']],[3,'Order']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'showFlag']],[[7],[3,'UserCenterShowFlag']]]])
Z([3,'handleJumpByLinkUrl'])
Z([[6],[[6],[[7],[3,'initData']],[1,1]],[3,'buttons']])
Z([[7],[3,'index']])
Z(z[13])
Z(z[14])
Z([[6],[[7],[3,'item']],[3,'level']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'level']],[[6],[[7],[3,'UserCenterByLevel']],[3,'Function']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'showFlag']],[[7],[3,'UserCenterShowFlag']]]])
Z(z[16])
Z([[6],[[7],[3,'item']],[3,'buttons']])
Z(z[18])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'level']],[[6],[[7],[3,'UserCenterByLevel']],[3,'List']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'showFlag']],[[7],[3,'UserCenterShowFlag']]]])
Z(z[16])
Z(z[24])
Z(z[18])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_68=true;
var x=['./pages/my-config/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_68_1()
var bUP=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oVP=_mz(z,'topBar',['class',2,'showNav',1,'style',2],[],e,s,gg)
_(bUP,oVP)
var xWP=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oXP=_n('view')
_rz(z,oXP,'class',7,e,s,gg)
var fYP=_mz(z,'view',['catchtap',8,'class',1,'data-type',2,'reportEventid',3],[],e,s,gg)
var cZP=_v()
_(fYP,cZP)
if(_oz(z,12,e,s,gg)){cZP.wxVkey=1
}
cZP.wxXCkey=1
_(oXP,fYP)
var h1P=_v()
_(oXP,h1P)
var o2P=function(o4P,c3P,l5P,gg){
var t7P=_v()
_(l5P,t7P)
if(_oz(z,15,o4P,c3P,gg)){t7P.wxVkey=1
var e8P=_mz(z,'myOrder',['bind:onJumpByLinkUrl',16,'buttons',1,'key',2],[],o4P,c3P,gg)
_(t7P,e8P)
}
t7P.wxXCkey=1
t7P.wxXCkey=3
return l5P
}
h1P.wxXCkey=4
_2z(z,14,o2P,e,s,gg,h1P,'item','index','')
_(xWP,oXP)
var b9P=_v()
_(xWP,b9P)
var o0P=function(oBQ,xAQ,fCQ,gg){
var hEQ=_n('view')
_rz(z,hEQ,'data-item',21,oBQ,xAQ,gg)
var oFQ=_v()
_(hEQ,oFQ)
if(_oz(z,22,oBQ,xAQ,gg)){oFQ.wxVkey=1
var oHQ=_mz(z,'myFunction',['bind:onJumpByLinkUrl',23,'buttons',1,'key',2],[],oBQ,xAQ,gg)
_(oFQ,oHQ)
}
var cGQ=_v()
_(hEQ,cGQ)
if(_oz(z,26,oBQ,xAQ,gg)){cGQ.wxVkey=1
var lIQ=_mz(z,'myList',['bind:onJumpByLinkUrl',27,'buttons',1,'key',2],[],oBQ,xAQ,gg)
_(cGQ,lIQ)
}
oFQ.wxXCkey=1
oFQ.wxXCkey=3
cGQ.wxXCkey=1
cGQ.wxXCkey=3
_(fCQ,hEQ)
return fCQ
}
b9P.wxXCkey=4
_2z(z,20,o0P,e,s,gg,b9P,'item','index','')
_(bUP,xWP)
_(r,bUP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my-config/index.wxml'] = [$gwx_XC_68, './pages/my-config/index.wxml'];else __wxAppCode__['pages/my-config/index.wxml'] = $gwx_XC_68( './pages/my-config/index.wxml' );
	;__wxRoute = "pages/my-config/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my-config/index.js";define("pages/my-config/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/interopRequireDefault").default,e=t(require("../../public/loginUtil")),a=t(require("../login/util")),n=require("../../util/util"),i=t(require("./config")),o=wx.getSystemInfoSync(),r=(requirePlugin("loginPlugin"),requirePlugin("BLEPlugin")),l=require("../../api/index.js"),c=require("../../util/miniReport").miniReport;Page({data:{name:"登录/注册",headUrl:"",isLogin:!1,rxNum:0,waitPayNum:0,STATUSBAR_HEIGHT:o.statusBarHeight+44,MyDefault:"https://img10.360buyimg.com/imagetools/jfs/t1/152136/13/3059/19020/5f90ea19E8262c5dd/49b84f0212858e67.png",topbarColor:!1,noResult:!1,initData:i.default,UserCenterByLevel:{Info:1,Order:2,Tool:3,Function:4,Banner:5,List:6},UserCenterShowFlag:1},onLoad:function(t){var e=this;this.getUserCenterInfo(),this.throttle=(0,n.throttle)((function(t){t.scrollTop>0&&!e.data.topbarColor?e.setData({topbarColor:!0}):t.scrollTop<=0&&e.data.topbarColor&&e.setData({topbarColor:!1})}))},onPageScroll:function(t){this.throttle(t)},onReady:function(){var t=this;l.requestApi("getUserBaseInfo",{},"POST").then((function(e){console.log("每次切换都调用吗？"),console.log(e),e&&"0000"===e.code&&e.data&&e.data.pin&&t.setData({name:e.data.name,isLogin:!0,headUrl:e.data.headUrl})}))},onShow:function(){c("pv",{pageId:"XCX_MInternetHospital_My"}),c("click",{eid:"XCX_MInternetHospital_Unpaid"})},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},getUserCenterInfo:function(){var t=this;l.requestApi("getUserCenterInfo",{},"POST").then((function(e){console.log(e,"获取个人中心提示数量"),e&&"0000"===e.code&&e.data&&e.data.pin&&t.setData({rxNum:e.data.rxNum,waitPayNum:e.data.waitPayNum})}))},handleJoin:function(){c("click",{eid:"XCX_MInternetHospital_DoctorAdmission"}),e.default.toHealthJD({pathname:"/infoDetail/103838"})},doAction:function(t){var n=t.currentTarget.dataset.type;return"login"!==n||this.data.isLogin||l.requestApi("isLogin",{},"POST"),"prescribe"===n?(c("click",{eid:"XCX_MInternetHospital_RecipeManagement"}),void e.default.toHealthJD({pathname:"/my/".concat(n)})):"rights"===n?(c("click",{eid:"XCX_MInternetHospital_My_RightExchange"}),void e.default.toHealthJD({pathname:"/rights-exchange"})):("mydoctor"===n&&(c("click",{eid:"XCX_MInternetHospital_My_MyDoctor"}),e.default.toHealthJD({pathname:"/mydoctor"})),"patient"===n?(c("click",{eid:"XCX_MInternetHospital_PatientManagement"}),void e.default.toHealthJD({pathname:"/common/selectPatient",params:{from:"my"}})):"doctors"===n?(c("click",{eid:"XCX_MInternetHospital_My_Right"}),void e.default.toHealthJD({pathname:"/homedoc"})):("myexamination"===n&&(c("click",{eid:"XCX_MInternetHospital_My_HealthCheck"}),a.default.navigateToH5({page:"https://jdh-healthcare.jd.com/examappointment/#/Examination"})),"feedBack"===n?(c("click",{eid:"XCX_MInternetHospital_FeedBack"}),void a.default.navigateToH5({page:"https://answer.jd.com/jump/?shortCode=kMrLEKcCCLVA&surveyId=1703625"})):("about"===n&&(c("click",{eid:"XCX_MInternetHospital_QualificationAgreement"}),e.default.toHealthJD({pathname:"/my/".concat(n)})),"homeDoc"===n&&e.default.toHealthJD({pathname:"/".concat(n)}),"dongdong"===n?(c("click",{eid:"XCX_MInternetHospital_ContactCustomerService"}),void a.default.navigateToH5({url:"https://chat.jd.com/chat/index.action?venderId=1&appId=jd.waiter&customerAppId=im.customer&entry=jd_m_internethospital_patient"})):void("chronic"===n&&(c("click",{eid:"XCX_MInternetHospital_DiseaseManagement"}),e.default.toHealthJD({pathname:"/ant_patient/router",params:{businessType:2,appType:1}},void 0,!0))))))},goToGuaHao:function(){c("click",{eid:"XCX_MInternetHospital_MyRegister"}),a.default.navigateToH5({page:"https://famousdoc.jd.com/famousdoc/myorder"})},goToInquiryHistory:function(t){var a=t.currentTarget.dataset.queryid;a?(81==a&&c("click",{eid:"XCX_MInternetHospital_Unpaid"}),1==a&&c("click",{eid:"XCX_MInternetHospital_WaitingAdmission"}),2==a&&c("click",{eid:"XCX_MInternetHospital_InReception"}),e.default.toHealthJD({pathname:"/inquiry/history",params:{queryId:a}})):(c("click",{eid:"XCX_MInternetHospital_MyReceiptForm"}),e.default.toHealthJD({pathname:"/inquiry/history"}))},goBlueTooth:function(t){r.init({pt_key:(0,n.getPtKey)(),source:99,success:function(){wx.navigateTo({url:"plugin://BLEPlugin/sync"})}})},handleJumpByLinkUrl:function(t){e.default.checkUnknownUrl(t.detail)}});
},{isPage:true,isComponent:true,currentFile:'pages/my-config/index.js'});require("pages/my-config/index.js");