$gwx22_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_2 || [];
function gz$gwx22_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pre-order-container'])
Z([[2,'=='],[[7],[3,'category']],[1,10002]])
Z([[9],[[10],[[7],[3,'orderInfo']]],[[10],[[9],[[8],'notGotoDetail',[1,true]],[[8],'imageName',[1,'orderInfo']]]]])
Z([3,'orderItem'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_2=true;
var x=['./pages/vmall/pre-order.wxml','./tpl/order-item.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_2_1()
var t1=e_[x[0]].i
var e2=e_[x[0]].j
_ai(t1,x[1],e_,x[0],1,1)
var b3=_n('view')
_rz(z,b3,'class',0,e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,1,e,s,gg)){o4.wxVkey=1
}
var x5=_v()
_(b3,x5)
var o6=_oz(z,3,e,s,gg)
var f7=_gd(x[0],o6,e_,d_)
if(f7){
var c8=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
x5.wxXCkey=3
f7(c8,c8,x5,gg)
gg.f=cur_globalf
}
else _w(o6,x[0],1,883)
o4.wxXCkey=1
_(r,b3)
_ic(x[2],e_,x[0],e,s,r,gg);
t1.pop()
e2.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vmall/pre-order.wxml'] = [$gwx22_XC_2, './pages/vmall/pre-order.wxml'];else __wxAppCode__['pages/vmall/pre-order.wxml'] = $gwx22_XC_2( './pages/vmall/pre-order.wxml' );
	;__wxRoute = "pages/vmall/pre-order";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vmall/pre-order.js";define("pages/vmall/pre-order.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var s=[],a=!0,r=!1,n=void 0;try{for(var d,o=e[Symbol.iterator]();!(a=(d=o.next()).done)&&(s.push(d.value),!t||s.length!==t);a=!0);}catch(e){r=!0,n=e}finally{try{!a&&o.return&&o.return()}finally{if(r)throw n}}return s}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var s=arguments[t];for(var a in s)Object.prototype.hasOwnProperty.call(s,a)&&(e[a]=s[a])}return e},s=require("./tpl/order-item"),a=getApp();a.MoviePage({val_cid:"c_ma9v96nu",data:{hasPay:!1,dealId:"",category:"",hasAddress:!1,authorizeError:!1,address:{username:"",phone:"",province:"",city:"",district:"",detail:""},orderInfo:{dealList:[]},faultImage:"https://p0.meituan.net/scarlett/b1ed9c8a648bc978af752f5a36e1f54220039.png"},onLoad:function(e){var t=e.dealId,a=e.category,r=e.topicId;this.setData({dealId:t||"",category:a||"",topicId:r||""}),this.fetchOrderDetail({dealId:t,category:a}),this.orderItem=new s,this.getDefaultAddress()},onShow:function(){this.data.hasAddress||this.getDefaultAddress()},fetchOrderDetail:function(e){var s=this;a.request().get("/gprice/preOrder.json").config("loading",!0).query(t({},e,{uuid:a.$uuidV2,channelId:a.channelId,version_name:a.config.version})).host("api").ta().end().then((function(e){if(!e.body.success)throw s.toastError(e.body.errMsg);return e.body.data.merchandise})).then((function(e){if(!e)throw s.toastError("网络错误");var t=e.childDealVOList&&e.childDealVOList[0],a=[];a.push({dealId:t&&t.dealId||e.majorDealId,quantity:1});var r={dealList:a,hideOrderHeader:!0,totalVirtualCoin:e.sellPrice,payVirtualCoin:e.sellPrice,skuList:[{skuId:e.majorDealId,skuName:e.title,skuPic:e.imageUrl,sellPrice:e.sellPrice}]};s.setData({orderInfo:r})})).catch(this.handleError.bind(this,"page"))},submitPay:function(){var t=this;this.stats("b_movie_93dohb01_mc"),a.network().then((function(e){"none"===e&&t.toast("网络超时，请稍后重试")}));var s=this.data,r=(s.address,s.hasAddress),n=(s.merchandise,s.hasPay),d=s.category;return n?void this.toast("已经提交了"):10002!=d||r?void a.riskWrapper((function(s){var r=e(s,3),n=r[0],d=r[1],o=r[2],i=t.data.address,c=i.detail,u=i.postcode,h=i.username,l=i.province,p=i.city,f=i.district,v=i.phone,m=i.id;d.wechatFingerprint=o,d.uuid=a.$uuidV2,t.setData({hasPay:!0}),t.getAddressData("/user/address.json",{channelId:a.channelId,desensitization:1}).then((function(e){for(var s=v,r=0;r<e.length;r++)if(e[r].id===m){s=e[r].phone;break}a.request().post("/merchandise/vtrade/submitVirtualOrder.json").query({code:n.code}).send({dealList:t.data.orderInfo.dealList,uuid:a.$uuidV2,version_name:a.config.version,ci:a.$location.city?a.$location.city.id:1,channelId:a.channelId,clientType:a.clientType,openid:a.$user.openId,wxAppId:a.appId,fingerprint:o,deviceInfoByQQ:d,detail:c,postcode:u,consigneeName:h,provinceName:l,cityName:p,countyName:f,phone:s,addressId:m}).header({"x-ta":!0,token:a.$user.token,"content-type":"application/x-www-form-urlencoded"}).proxy("api").end().then((function(e){if(!e.body.success)throw new Error(e.body.errMsg);var s=e.body.data.orderId;t.stats("b_vv0lgm2x",{order_id:s,status:!0,reason:""}),t.stats("order","b_movie_d0cwiv51_bo",{order_id:s});try{t.saveOrderToCarousel()}catch(e){t.reportError({message:"喵币保存用户购买信息出错",error:{stack:e.stack,message:e.message}})}t.toast("支付成功，即将前往订单详情",800,(function(){var e="/pages/vmall/vorder/order-detail?vorderId="+s;wx.redirectTo({url:e})}))})).catch((function(e){t.stats("b_vv0lgm2x",{order_id:"",status:!1,reason:e.message}),t.setData({hasPay:!1}),t.toast(e.message)}))}))})):void this.toast("请先选择地址")},getDefaultAddress:function(){var e=this,s=this.data.address;this.getAddressData("/user/address/default.json",{channelId:a.channelId,desensitization:1}).then((function(a){e.setData({hasAddress:!0,address:t({},s,a)})})).catch((function(t){e.getAddressList()}))},getAddressList:function(){var e=this,s=this.data.address;this.getAddressData("/user/address.json",{channelId:a.channelId,desensitization:1}).then((function(a){e.setData({hasAddress:!0,address:t({},s,a[0]||{})})}))},onAddressTap:function(e){var t=this;wx.getSetting({success:function(e){e&&"getSetting:ok"===e.errMsg&&!1===e.authSetting["scope.address"]&&wx.showModal({title:"警告",content:"您点击了拒绝授权,将无法正常显示地址信息,点击确定重新获取授权",confirmText:"去开启",confirmColor:"#2FB922",success:function(e){e.confirm&&wx.openSetting({success:function(e){e.authSetting&&!e.authSetting["scope.address"]&&(t.setData({authorizeError:!0}),t.toast("你没有授权地址信息~"))}})}})}}),wx.authorize({scope:"scope.address",success:function(){wx.chooseAddress({success:function(e){t.saveAddress(e)}})},fail:function(e){t.setData({authorizeError:!0})}})},saveAddress:function(e){var t=this,s=this.data.address,a={username:e.userName,phone:e.telNumber,province:e.provinceName,city:e.cityName,detail:e.detailInfo,postcode:e.postalCode,district:e.countyName,provinceId:0,cityId:0,districtId:0},r=!0,n="/user/address.json";s&&s.addressId&&(n="/user/address/"+s.id+".json",a.addressId=s.addressId,r=a.username!==s.username||a.province!==s.province||a.city!==s.city||a.district!==s.district||a.postcode!==s.postcode||a.phone!==s.phone||a.detail!==s.detail),r&&this.postAddressData(n,a).then((function(e){e&&e.id&&t.setData({hasAddress:!0,address:e})})).catch((function(e){t.setData({authorizeError:!0}),t.toast("地址或用户名过长，保存失败！")}))},postAddressData:function(e,s){return a.request().post("/sns/"+e).send(t({},s,{channelId:a.channelId})).header({"content-type":"application/x-www-form-urlencoded",uuid:a.$uuidV2,token:a.$user.token}).host("api").end().then((function(e){if(e.body.data)return e.body.data.address;throw new Error(e.msg)}))},getAddressData:function(e,s){return a.request().get("/sns/"+e).header({"content-type":"application/json",uuid:a.$uuidV2,token:a.$user.token}).query(t({},s)).host("api").end().then((function(e){return e.body.data.address}))},saveOrderToCarousel:function(){if(this.data.topicId){var e=a.$user,t={topicId:+this.data.topicId,avatar:e.wxUserInfo.userInfo.avatarUrl,nickname:e.wxUserInfo.userInfo.nickName,dealName:this.data.orderInfo.skuList[0].skuName,currTime:Date.now()};a.request().post("/mallpro/memberMall/save/carousel.json").send(t).header({"content-type":"application/json"}).proxy("api").end()}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/vmall/pre-order.js'});require("pages/vmall/pre-order.js");