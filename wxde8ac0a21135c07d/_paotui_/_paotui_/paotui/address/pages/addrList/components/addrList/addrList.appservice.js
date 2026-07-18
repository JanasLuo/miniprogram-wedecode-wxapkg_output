$gwx102_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_2 || [];
function gz$gwx102_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'listLoaded']])
Z([a,[3,'addr-block '],[[2,'?:'],[[7],[3,'addressAggregation']],[1,'address-aggregation'],[1,'']]])
Z([3,'true'])
Z([[2,'&&'],[[7],[3,'showSpecialTip']],[[7],[3,'specialTips']]])
Z([[7],[3,'addrList']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'==='],[[7],[3,'index']],[[7],[3,'firstDisableAddrIndex']]])
Z([3,'handleLongPress'])
Z([3,'debounce'])
Z([3,'handleTouchEnd'])
Z([3,'handleTouchStart'])
Z([a,[3,'addr-item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'checked']],[1,'checked'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'disable']],[1,'out-of-range'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'showDeleteBtn']],[1,'show-delete'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'deleted']],[1,'deleted'],[1,'']],[3,' '],[[2,'?:'],[[2,'||'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[7],[3,'firstDisableAddrIndex']],[1,1]]],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'addrList']],[3,'length']],[1,1]]]],[1,'no-border'],[1,'']]])
Z([3,'click'])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([3,'handleAddrTap-1000'])
Z([3,'addr-wrapper'])
Z(z[14])
Z([3,'addr-content'])
Z([[6],[[7],[3,'item']],[3,'name']])
Z(z[8])
Z([3,'update-icon'])
Z([3,'update'])
Z(z[13])
Z(z[14])
Z(z[15])
Z([3,'https://p0.meituan.net/paotui/kgiuor2gu08.png'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'disable']],[[6],[[7],[3,'item']],[3,'disableReason']]])
Z([3,'tip-image'])
Z([3,'https://p0.meituan.net/paotui/kgqlumgiht.png'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'disable']]],[[6],[[7],[3,'item']],[3,'invalid']]])
Z([3,'checked-icon'])
Z([3,'https://p0.meituan.net/paotui/kgj3b9p8jla.png'])
Z([[2,'!'],[[6],[[7],[3,'addrList']],[3,'length']]])
Z([3,'no-addr-icon'])
Z([3,'//p0.meituan.net/paotui/l3mf3wzicfq.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_2=true;
var x=['./paotui/address/pages/addrList/components/addrList/addrList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_2_1()
var hKD=_v()
_(r,hKD)
if(_oz(z,0,e,s,gg)){hKD.wxVkey=1
var oLD=_mz(z,'scroll-view',['class',1,'scrollY',1],[],e,s,gg)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,3,e,s,gg)){cMD.wxVkey=1
}
var lOD=_v()
_(oLD,lOD)
var aPD=function(eRD,tQD,bSD,gg){
var xUD=_v()
_(bSD,xUD)
if(_oz(z,6,eRD,tQD,gg)){xUD.wxVkey=1
}
var oVD=_mz(z,'view',['bind:longpress',7,'bind:tap',1,'bind:touchend',2,'bind:touchstart',3,'class',4,'data-action',5,'data-addr',6,'data-index',7,'data-tap-method',8],[],eRD,tQD,gg)
var fWD=_mz(z,'view',['class',16,'data-index',1],[],eRD,tQD,gg)
var cXD=_n('view')
_rz(z,cXD,'class',18,eRD,tQD,gg)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,19,eRD,tQD,gg)){hYD.wxVkey=1
}
var c1D=_mz(z,'image',['catch:tap',20,'class',1,'data-action',2,'data-addr',3,'data-index',4,'data-tap-method',5,'src',6],[],eRD,tQD,gg)
_(cXD,c1D)
var oZD=_v()
_(cXD,oZD)
if(_oz(z,27,eRD,tQD,gg)){oZD.wxVkey=1
var o2D=_mz(z,'image',['class',28,'src',1],[],eRD,tQD,gg)
_(oZD,o2D)
}
else if(_oz(z,30,eRD,tQD,gg)){oZD.wxVkey=2
}
hYD.wxXCkey=1
oZD.wxXCkey=1
oZD.wxXCkey=3
_(fWD,cXD)
var l3D=_mz(z,'image',['class',31,'src',1],[],eRD,tQD,gg)
_(fWD,l3D)
_(oVD,fWD)
_(bSD,oVD)
xUD.wxXCkey=1
return bSD
}
lOD.wxXCkey=4
_2z(z,4,aPD,e,s,gg,lOD,'item','index','{{item.id}}')
var oND=_v()
_(oLD,oND)
if(_oz(z,33,e,s,gg)){oND.wxVkey=1
var a4D=_mz(z,'image',['class',34,'src',1],[],e,s,gg)
_(oND,a4D)
}
cMD.wxXCkey=1
oND.wxXCkey=1
oND.wxXCkey=3
_(hKD,oLD)
}
hKD.wxXCkey=1
hKD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/address/pages/addrList/components/addrList/addrList.wxml'] = [$gwx102_XC_2, './paotui/address/pages/addrList/components/addrList/addrList.wxml'];else __wxAppCode__['paotui/address/pages/addrList/components/addrList/addrList.wxml'] = $gwx102_XC_2( './paotui/address/pages/addrList/components/addrList/addrList.wxml' );
	;__wxRoute = "paotui/address/pages/addrList/components/addrList/addrList";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/address/pages/addrList/components/addrList/addrList.js";define("paotui/address/pages/addrList/components/addrList/addrList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,a=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,d=require("../../../../../_virtual/_rollupPluginBabelHelpers.js"),i=a(require("../../../../../npm/@babel/runtime/regenerator/index.js")),r=a(require("../../../../../modules/api/lx.js")),s=require("../../../../../modules/api/request.js"),n=require("../../../../../modules/api/route.js"),o=require("../../../../../modules/api/urls.js"),u=a(require("../../../../../modules/global.js")),c=require("../../../../../modules/utils/address.js"),l=require("../../../../../modules/utils/storage.js"),h=a(require("../../../../../modules/utils/util.js")),p=require("../../../../../modules/utils/deliveryOrderDuringTime.js"),f=require("../../../../../modules/utils/abtest.js"),g=a(require("../../../../../modules/customComponent.js")),T=require("../../../../../constants.js"),v=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("paotui",{privacyMode:!0});(0,g.default)({properties:{options:{type:Object,value:{},observer:function(e){var t=+e.addrType||0,a=+e.fetchLatitude||0,d=+e.fetchLongitude||0,i=+e.recipientLatitude||0,r=+e.recipientLongitude||0,s=+e.businessType||1,n=+e.businessTypeTag||0;this.originPage=e.originPage||"",this.setData({fetchLatitude:a,fetchLongitude:d,businessType:s,businessTypeTag:n,addrType:t,recipientLatitude:i,recipientLongitude:r});var o=1===t?(0,l.getItem)("sendAddr"):{lng:h.default.locFormat(d),lat:h.default.locFormat(a)},u=(0,l.getItem)("receiveAddr");this.setData({sendAddr:o||{},receiveAddr:u||{}})}},addressAggregation:{type:Boolean,value:!1},showSpecialTip:{type:Boolean,value:!1},showLoadToast:{type:Boolean,value:!1}},data:{addrType:0,fetchLatitude:0,fetchLongitude:0,sendAddr:{},receiveAddr:{},addrList:[],firstDisableAddrIndex:-1,listLoaded:!1,dropGenderIcon:(null==f.globalConfig||null===(e=f.globalConfig.funcConfigResult)||void 0===e?void 0:e.dropGenderIcon)||{}},lifetimes:{ready:function(){}},methods:{getData:function(){var e=this,t=this.data,a=t.addrType,d=t.businessType,i=t.businessTypeTag,n={addressType:a,businessType:d,businessTypeTag:i,fetchLongitude:0,fetchLatitude:0},u=this.data.sendAddr,c=this.data.receiveAddr;return 2===a&&u&&(u.lat||u.lng)&&(n.fetchLongitude=parseInt(u.lng)||0,n.fetchLatitude=parseInt(u.lat)||0),1===a&&c&&(c.lat||c.lng)&&(n.recipientLongitude=h.default.locFormat(+c.lng)||0,n.recipientLatitude=h.default.locFormat(+c.lat)||0,delete n.fetchLatitude,delete n.fetchLongitude),(0,s.postInfoJSGuard)(o.addrListApi,n).then((function(t){if(0===t.code){var d=e.reformAddr(t.data&&t.data.userAddresses||[]);e.setData({addrList:d,firstDisableAddrIndex:e.getFirstDisableAddrIndex(d),specialTips:t.data&&t.data.specialHints||""}),e.setSelected(1===a?u:c),e.triggerEvent("list-loaded",{listLength:d.length}),d.length||r.default.view("b_banma_1n963a8g_mv",{businessType:e.data.businessType})}else 10109===t.code?(e.data.showLoadToast&&v.showToast({icon:"none",title:"暂未查询到您的地址列表，请手动添加地址"}),e.triggerEvent("list-loaded",{listLength:0})):(e.data.showLoadToast&&v.showToast({icon:"none",title:"地址簿查询失败，请重试"}),e.triggerEvent("list-loaded",{listLength:0}));e.setData({listLoaded:!0})})).catch((function(){e.triggerEvent("list-loaded",{listLength:0}),e.setData({listLoaded:!0})}))},reformAddr:function(e){var t,a,d=this,i=[],s=this.data.addrType,n=1===s?this.data.sendAddr:this.data.receiveAddr,o=2===this.data.businessType?"buy":"delivery";if(e.forEach((function(e,u){var l=(0,c.formatAddress)(e),h=e.addressTag?1:0;r.default.view("b_banma_c7icq7sx_mv",{tag_type:h,businessType:d.data.businessType,address_type:"".concat(o,1===s?"_send":"_recieve"),addresslist_num:u}),i.push(l),n.id?String(n.id)===String(l.id)&&(a=l,t=u):n.lat===l.lat&&n.lng===l.lng&&n.address===l.address&&n.houseNumber===l.houseNumber&&n.phone===l.phone&&n.name===l.name&&(a=l,t=u)})),a)if(i.splice(t,1),a.disable){var u=this.getFirstDisableAddrIndex(i);-1!==u?i.splice(u,0,a):i.push(a)}else i.unshift(a);return i},setSelected:function(e){for(var t=this.data.addrList||[],a=0;a<t.length;a++){var d=t[a];String(e.id)===String(d.id)?d.checked=!0:d.checked=!1}this.setData({addrList:t})},handleClickAddr:function(e){var t=e.currentTarget&&e.currentTarget.dataset&&e.currentTarget.dataset.addr||{},a=e.currentTarget&&e.currentTarget.dataset&&e.currentTarget.dataset.index+1||0;if(t.disable)return!1;t.invalid?this.updateAddr(t).catch((function(){})):this.selectAddr(t,a).catch((function(){}))},handleUpdateAddr:function(e){var t=e.currentTarget&&e.currentTarget.dataset&&e.currentTarget.dataset.addr||{};this.hideDeleteBtn(),this.updateAddr(t).catch((function(){}))},selectAddr:(t=(0,d.asyncToGenerator)(i.default.mark((function e(t,a){var d,s,o,u;return i.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(d=this.data.addrType,!t.disable){e.next=3;break}return e.abrupt("return",!1);case 3:return e.next=5,this.fetchValidPhone(t).catch((function(){}));case 5:if(s=e.sent){e.next=8;break}return e.abrupt("return");case 8:this.setSelected(s),(0,l.setItem)(1===d?"sendAddr":"receiveAddr",s),o=s.addressTag?1:0,u=2===this.data.businessType?"buy":"delivery",r.default.click("b_eqa1badj",{tag_type:o,businessType:this.data.businessType,address_type:"".concat(u,1===d?"_send":"_recieve"),addresslist_num:a}),p.deliveryOrderReportAddressType.setTypeWithPriority(d,1),(0,n.navigateBackWithResult)({result:{addressType:d,data:{id:s.id,name:s.name,phone:s.phone,address:s.address,lng:h.default.locIntToFloat(s.lng),lat:h.default.locIntToFloat(s.lat),houseNumber:s.houseNumber,addressTag:s.addressTag}},sign:"addrList.select"});case 15:case"end":return e.stop()}}),e,this)}))),function(){return t.apply(this,arguments)}),updateAddr:function(e){var t=this;return(0,d.asyncToGenerator)(i.default.mark((function a(){var d,r;return i.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return d=t.data.addrType,a.next=3,t.fetchValidPhone(e).catch((function(){}));case 3:if(r=a.sent){a.next=6;break}return a.abrupt("return");case 6:(0,l.setItem)(1===d?"sendAddr":"receiveAddr",r),(0,n.navigateTo)({url:"/address/pages/addrEdit/addrEdit?addrType=".concat(t.data.addrType,"&businessType=").concat(t.data.businessType,"&businessTypeTag=").concat(t.data.businessTypeTag,"&fetchLatitude=").concat(t.data.fetchLatitude,"&fetchLongitude=").concat(t.data.fetchLongitude,"&recipientLatitude=").concat(t.data.recipientLatitude,"&recipientLongitude=").concat(t.data.recipientLongitude,"&originPage=").concat(t.originPage,"&action=").concat("update")});case 9:case"end":return a.stop()}}),a)})))()},getAddrType:function(){return 2===this.data.businessType?1===this.data.addrType?"buy_send":2===this.data.addrType?"buy_receive":"":1===this.data.addrType?"delivery_send":2===this.data.addrType?"delivery_recieve":""},fetchValidPhone:function(e){return new Promise((function(t,a){return e&&e.phone?e.phone.includes("*")?void(0,s.postInfoJSGuard)(o.getAddressInfoByIdApi,{addressId:e.id}).then((function(d){var i,r;console.log("[phone_valid]","获取到结果".concat(null==d?void 0:d.code,": ").concat(null==d||null===(i=d.data)||void 0===i?void 0:i.phone)),0===(null==d?void 0:d.code)&&null!=d&&null!==(r=d.data)&&void 0!==r&&r.phone?(e.phone=d.data.phone,t(e)):(v.showToast({title:(null==d?void 0:d.message)||T.ERROR_NETWORK,icon:"none"}),a())})).catch((function(){v.showToast({title:T.ERROR_NETWORK,icon:"none"}),a()})):(console.log("[phone_valid]","手机号上没有* ".concat(e.phone)),void t(e)):(console.log("[phone_valid]","地址不存在，或手机号不存在 ".concat(e&&JSON.stringify(e))),void t(e))}))},handleTouchStart:function(e){var t=e.touches[0],a=t.clientX,d=t.clientY,i=e.currentTarget.dataset.index;this.touchStart={touch:t,X:a,Y:d,index:i},this.data.addrList.find((function(e){return!0===e.showDeleteBtn}))&&(this.hideDeleteBtn(),this.touchStart.hideDeleteBtn=!0)},handleTouchEnd:function(e){var t=e.changedTouches[0],a=t.clientX,d=t.clientY,i=e.currentTarget.dataset.index;Math.abs(this.touchStart.Y-d)<20&&(this.touchStart.X-a>50?this.data.addrList[i].showDeleteBtn=!0:this.touchStart.X-a<-50&&(this.data.addrList[i].showDeleteBtn=!1)),this.setData({addrList:this.data.addrList})},handleLongPress:function(e){u.default.isAndroid&&this.deleteAddr(e)},handleAddrTap:function(e){"update"===e.currentTarget.dataset.action?this.handleUpdateAddr(e):this.handleClickAddr(e)},deleteAddr:function(e){var t,a=this;v.showModal({title:"确定删除此地址吗？",showCancel:!0,cancelText:"取消",cancelColor:"#000000",confirmText:"删除",confirmColor:"#ffb000",success:(t=(0,d.asyncToGenerator)(i.default.mark((function t(d){var u,c,l;return i.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a.addrDeleteModalShow=!1,d.confirm){t.next=3;break}return t.abrupt("return");case 3:return u=e.currentTarget,c=u.dataset.index,r.default.click("b_zsaqadev"),t.prev=6,t.next=9,(0,s.postInfoJSGuard)(o.addrDeleteApi,{id:a.data.addrList[c].id||"0"});case 9:0===(l=t.sent).code?(a.animation||(a.animation=v.createAnimation({duration:300})),a.data.addrList[c].showDeleteBtn=!1,a.data.addrList[c].deleted=!0,a.setData({addrList:a.data.addrList}),setTimeout((function(){var e=a.data.addrList.splice(c,1)[0];(0,n.navigateBackWithResult)({result:{data:{deletedAddr:e}},noBack:!0,sign:"addrList.delete"}),a.triggerEvent("addr-delete",{listLength:a.data.addrList.length}),a.setData({addrList:a.data.addrList,firstDisableAddrIndex:a.getFirstDisableAddrIndex(a.data.addrList)})}),300)):v.showToast({icon:"none",title:l.message||"服务器开小差了，请稍后重试"}),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(6),v.showToast({icon:"none",title:"网络异常，请重试"});case 16:case"end":return t.stop()}}),t,null,[[6,13]])}))),function(){return t.apply(this,arguments)})}),this.addrDeleteModalShow=!0},hideDeleteBtn:function(){this.data.addrList.forEach((function(e){e.showDeleteBtn=!1})),this.setData({addrList:this.data.addrList})},getFirstDisableAddrIndex:function(e){for(var t=0;t<e.length;t++)if(e[t].disable)return t;return-1}}});
},{isPage:false,isComponent:true,currentFile:'paotui/address/pages/addrList/components/addrList/addrList.js'});require("paotui/address/pages/addrList/components/addrList/addrList.js");