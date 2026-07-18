$gwx14_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_55 || [];
function gz$gwx14_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSubmit'])
Z([3,'order-detail'])
Z([3,'order-status-bg'])
Z([3,'order-status'])
Z([[6],[[7],[3,'invoiceStatusMap']],[[6],[[7],[3,'invoice']],[3,'invoiceStatus']]])
Z(z[4])
Z([[2,'==='],[[6],[[7],[3,'invoice']],[3,'invoiceStatus']],[1,3]])
Z([[6],[[7],[3,'invoice']],[3,'invoiceMaker']])
Z([3,'order-box mrl10 mt10 box-radius'])
Z([[2,'==='],[[7],[3,'status']],[1,'1']])
Z([[2,'==='],[[6],[[7],[3,'invoice']],[3,'titleType']],[1,2]])
Z(z[8])
Z([[6],[[7],[3,'invoiceStatusMap']],[[6],[[7],[3,'invoice']],[3,'invoiceType']]])
Z(z[12])
Z([[7],[3,'showPopup']])
Z([3,'selectMyAddr'])
Z([3,'popupVisible'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_55=true;
var x=['./pages/showsubs/invoice/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_55_1()
var oBP=e_[x[0]].j
var lCP=_mz(z,'form',['bindsubmit',0,'class',1],[],e,s,gg)
var tEP=_n('view')
_rz(z,tEP,'class',2,e,s,gg)
var oHP=_n('view')
_rz(z,oHP,'class',3,e,s,gg)
var xIP=_v()
_(oHP,xIP)
if(_oz(z,4,e,s,gg)){xIP.wxVkey=1
}
var oJP=_v()
_(oHP,oJP)
if(_oz(z,5,e,s,gg)){oJP.wxVkey=1
}
xIP.wxXCkey=1
oJP.wxXCkey=1
_(tEP,oHP)
var eFP=_v()
_(tEP,eFP)
if(_oz(z,6,e,s,gg)){eFP.wxVkey=1
}
var bGP=_v()
_(tEP,bGP)
if(_oz(z,7,e,s,gg)){bGP.wxVkey=1
}
var fKP=_n('view')
_rz(z,fKP,'class',8,e,s,gg)
var cLP=_v()
_(fKP,cLP)
if(_oz(z,9,e,s,gg)){cLP.wxVkey=1
}
else{cLP.wxVkey=2
var hMP=_v()
_(cLP,hMP)
if(_oz(z,10,e,s,gg)){hMP.wxVkey=1
}
hMP.wxXCkey=1
}
cLP.wxXCkey=1
_(tEP,fKP)
var oNP=_n('view')
_rz(z,oNP,'class',11,e,s,gg)
var cOP=_v()
_(oNP,cOP)
if(_oz(z,12,e,s,gg)){cOP.wxVkey=1
}
var oPP=_v()
_(oNP,oPP)
if(_oz(z,13,e,s,gg)){oPP.wxVkey=1
}
cOP.wxXCkey=1
oPP.wxXCkey=1
_(tEP,oNP)
eFP.wxXCkey=1
bGP.wxXCkey=1
_(lCP,tEP)
var aDP=_v()
_(lCP,aDP)
if(_oz(z,14,e,s,gg)){aDP.wxVkey=1
var lQP=_mz(z,'popup-address',['bind:on-selectAddr',15,'bind:on-visible',1],[],e,s,gg)
_(aDP,lQP)
}
aDP.wxXCkey=1
aDP.wxXCkey=3
_(r,lCP)
_ic(x[1],e_,x[0],e,s,r,gg);
oBP.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/invoice/index.wxml'] = [$gwx14_XC_55, './pages/showsubs/invoice/index.wxml'];else __wxAppCode__['pages/showsubs/invoice/index.wxml'] = $gwx14_XC_55( './pages/showsubs/invoice/index.wxml' );
	;__wxRoute = "pages/showsubs/invoice/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/invoice/index.js";define("pages/showsubs/invoice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MoviePage({val_cid:"c_movie_dz4g740n",data:{radio:1,titleName:"",registrationNum:"",email:"",invoice:{},showPopup:!1,selectAddress:{},invoiceStatusMap:{1:{text:"申请开票"},2:{text:"发票待开具",tips:"发票申请已提交，一般将于演出结束后1个月左右开具，请耐心等待。"},3:{text:"发票已发货"},4:{text:"发票已发送",tips:"发票已发送至您的邮箱，请注意查收"}},invoiceTypeMap:{1:{type:"电子发票",methods:"电子邮箱"},2:{type:"纸质发票",methods:"快递配送"}},titleTypeeMap:{1:"个人",2:"企业"}},onLoad:function(t){var e=t.id,i=t.status,a=t.orderDetailPageType;this.setData({id:e,status:i,orderDetailPageType:a}),wx.setNavigationBarTitle({title:1===Number(i)?"发票申请":"发票详情"}),this.getInvoiceInfo(e,i)},getInvoice:function(){var t=this,e=function(){wx.chooseInvoiceTitle({success:function(e){e&&(/^1\d{10}$/.test(e.telephone)||(e.telephone="")),t.setData({titleName:e.title,registrationNum:e.taxNumber})}})};wx.getSetting({success:function(t){t.authSetting["scope.invoiceTitle"]?e():wx.authorize({scope:"scope.invoiceTitle",success:function(t){e()}})}})},onShow:function(){},onHide:function(){},onUnload:function(){},getInvoiceInfo:function(e,i){var a=this;t.request().get("/myshow/ajax/tx/invoice/"+e).host("showApi").query({}).header("content-type","application/json").config("loading",1).end().then((function(t){return t.body})).then((function(t){var e=t.data,o=t.code;t.msg,200===o&&e?(1===Number(i)&&a.stats("view","b_movie_yo1vnawz_mv"),a.setData({invoice:e})):a.toast("发票获取失败,请稍后再试[Server]")})).catch((function(t){a.toast("发票获取失败,请稍后再试[Client]")}))},checkForm:function(){var t=this.data,e=t.titleName,i=t.registrationNum,a=t.radio,o=t.email,n=t.invoice,s=t.selectAddress,r=n.invoiceType;return e?2!==a||i?1!==r||o?2!==r||s.recipientName?2!==r||s.recipientMobileNo?!(2===r&&!s.addressDetail&&(this.toast("请输入配送地址哦～"),1)):(this.toast("请输入收件人电话哦～"),!1):(this.toast("请输入收件人姓名哦～"),!1):(this.toast("请输入电子邮箱哦～"),!1):(this.toast("请输入税号哦～"),!1):(this.toast("请输入抬头名称哦～"),!1)},onSubmit:function(){var e=this;if(this.checkForm()){var i=this.data,a=i.radio,o=i.titleName,n=i.email,s=i.registrationNum,r=i.invoice,c=r.orderId,d=r.invoiceType,u=r.amount,p=i.selectAddress,l=p.recipientName,h=p.recipientMobileNo,m=p.addressDetail,v=i.orderDetailPageType;return this.loading(!0),t.request().post("/myshow/ajax/tx/invoice/apply").host("showApi").header("content-type","application/json").config("loading",1).send({orderId:c,invoiceType:d,amount:u,titleType:a,titleName:o,registrationNum:s,recipientName:l,recipientMobileNo:h,recipientAddress:m,email:n}).end().then((function(t){return t.body})).then((function(t){var i=t.data,a=t.code,o=t.msg;e.loading(!1),200===a&&i?(e.stats("b_movie_yo1vnawz_mc"),e.toast("发票申请已提交"),setTimeout((function(){var t;t=2===v?"/pages/showsubs/order/v2/detail?id="+c:"/pages/showsubs/order/detail?id="+c+"&orderDetailPageType="+(v||""),wx.redirectTo({url:t})}),1500)):e.toast(o||"提交失败,请稍后再试[Server]")}))}},gotoOtherMini:function(){var t=this;wx.showModal({title:"温馨提示",content:"请保证您的开票信息正确无误，如有误将无法通过本平台修改。您可以先提交开票申请，发票将在【本场演出结束后1天内】为您开具。",success:function(e){e.confirm&&wx.navigateToMiniProgram({appId:t.data.appid,path:t.data.auth_url})}})},inputHeadNameChange:function(t){this.setData({titleName:t.detail.value})},inputRegistrationNumChange:function(t){this.setData({registrationNum:t.detail.value})},inputEmailChange:function(t){this.setData({email:t.detail.value})},copyExpressNo:function(){var t=this.data.invoice.expressNo;wx.setClipboardData({data:t,success:function(){wx.showToast({title:"已复制",icon:"none"})}})},triggerRadio:function(){this.setData({radio:1===this.data.radio?2:1,titleName:"",registrationNum:""})},popupVisible:function(){this.setData({showPopup:!this.data.showPopup})},selectMyAddr:function(t){var e=t.detail;e.provinceName===e.cityName?e.addressDetail=e.provinceName+" "+e.qqDistrictName+" "+e.poiName+" "+(e.houseNumber||""):e.addressDetail=e.provinceName+" "+e.cityName+" "+e.qqDistrictName+" "+e.poiName+" "+(e.houseNumber||""),this.setData({selectAddress:e})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/invoice/index.js'});require("pages/showsubs/invoice/index.js");