$gwx18_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_32 || [];
function gz$gwx18_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([3,'getNavInfo'])
Z([[7],[3,'navBarData']])
Z([3,'handleScrollToLower'])
Z([3,'card-list-scroller'])
Z([3,'true'])
Z([3,'100'])
Z([[7],[3,'scrollTop']])
Z(z[6])
Z([a,[3,'margin-top: '],[[7],[3,'navHeight']],[3,'px;']])
Z([3,'ecard_list'])
Z([3,'panel'])
Z([[2,'!='],[[7],[3,'currentPage']],[1,'0']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'usableCardList']],[3,'length']],[1,0]],[[7],[3,'isAllUsableDataLoaded']]])
Z([[8],'msg',[1,'暂无可用的礼品卡']])
Z([3,'card_zero'])
Z([3,'card'])
Z([[7],[3,'usableCardList']])
Z([3,'id'])
Z([[8],'card',[[7],[3,'card']]])
Z([[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'card']],[3,'type']],[1,'ecard']],[[2,'=='],[[6],[[7],[3,'card']],[3,'type']],[1,'jdcard']]],[1,'ecard_useable_tpl'],[1,'jpcard_useable_tpl']])
Z([[7],[3,'isFetchingUsable']])
Z(z[12])
Z([[2,'!='],[[7],[3,'currentPage']],[1,'1']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'unusableCardList']],[3,'length']],[1,0]],[[7],[3,'isAllUnusableDataLoaded']]])
Z([[8],'msg',[1,'暂无过期或已使用的礼品卡']])
Z(z[16])
Z(z[17])
Z([[7],[3,'unusableCardList']])
Z(z[19])
Z(z[20])
Z([3,'card_expired_tpl'])
Z([[7],[3,'isFetchingUnusable']])
Z([[7],[3,'error']])
Z([[2,'!'],[[7],[3,'isSupportNav']]])
Z([3,'ecard/list'])
Z([[6],[[7],[3,'modalInfoData']],[3,'show']])
Z([3,'onConfirm'])
Z([[7],[3,'modalInfoData']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_32=true;
var x=['./pages/my_pages/ecard/index/index.wxml','../../../../common/toast/toast.wxml','templates/ecard_useable_tpl.wxml','templates/jpcard_useable_tpl.wxml','templates/card_unusable_tpl.wxml','templates/card_zero.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_32_1()
var e0N=e_[x[0]].i
_ai(e0N,x[1],e_,x[0],1,1)
_ai(e0N,x[2],e_,x[0],3,2)
_ai(e0N,x[3],e_,x[0],4,2)
_ai(e0N,x[4],e_,x[0],5,2)
_ai(e0N,x[5],e_,x[0],6,2)
var xCO=_v()
_(r,xCO)
var oDO=_oz(z,1,e,s,gg)
var fEO=_gd(x[0],oDO,e_,d_)
if(fEO){
var cFO=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
xCO.wxXCkey=3
fEO(cFO,cFO,xCO,gg)
gg.f=cur_globalf
}
else _w(oDO,x[0],8,14)
var hGO=_mz(z,'nav-bar',['bindgetnavinfo',2,'navBarData',1],[],e,s,gg)
_(r,hGO)
var oHO=_mz(z,'scroll-view',['bindscrolltolower',4,'class',1,'enableBackToTop',2,'lowerThreshold',3,'scrollTop',4,'scrollY',5,'style',6],[],e,s,gg)
var oJO=_n('view')
_rz(z,oJO,'class',11,e,s,gg)
var lKO=_mz(z,'view',['class',12,'hidden',1],[],e,s,gg)
var aLO=_v()
_(lKO,aLO)
if(_oz(z,14,e,s,gg)){aLO.wxVkey=1
var eNO=_v()
_(aLO,eNO)
var bOO=_oz(z,16,e,s,gg)
var oPO=_gd(x[0],bOO,e_,d_)
if(oPO){
var xQO=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
eNO.wxXCkey=3
oPO(xQO,xQO,eNO,gg)
gg.f=cur_globalf
}
else _w(bOO,x[0],39,30)
}
var oRO=_v()
_(lKO,oRO)
var fSO=function(hUO,cTO,oVO,gg){
var oXO=_v()
_(oVO,oXO)
var lYO=_oz(z,21,hUO,cTO,gg)
var aZO=_gd(x[0],lYO,e_,d_)
if(aZO){
var t1O=_1z(z,20,hUO,cTO,gg) || {}
var cur_globalf=gg.f
oXO.wxXCkey=3
aZO(t1O,t1O,oXO,gg)
gg.f=cur_globalf
}
else _w(lYO,x[0],42,30)
return oVO
}
oRO.wxXCkey=2
_2z(z,18,fSO,e,s,gg,oRO,'card','index','id')
var tMO=_v()
_(lKO,tMO)
if(_oz(z,22,e,s,gg)){tMO.wxVkey=1
}
aLO.wxXCkey=1
tMO.wxXCkey=1
_(oJO,lKO)
var e2O=_mz(z,'view',['class',23,'hidden',1],[],e,s,gg)
var b3O=_v()
_(e2O,b3O)
if(_oz(z,25,e,s,gg)){b3O.wxVkey=1
var x5O=_v()
_(b3O,x5O)
var o6O=_oz(z,27,e,s,gg)
var f7O=_gd(x[0],o6O,e_,d_)
if(f7O){
var c8O=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
x5O.wxXCkey=3
f7O(c8O,c8O,x5O,gg)
gg.f=cur_globalf
}
else _w(o6O,x[0],49,30)
}
var h9O=_v()
_(e2O,h9O)
var o0O=function(oBP,cAP,lCP,gg){
var tEP=_v()
_(lCP,tEP)
var eFP=_oz(z,32,oBP,cAP,gg)
var bGP=_gd(x[0],eFP,e_,d_)
if(bGP){
var oHP=_1z(z,31,oBP,cAP,gg) || {}
var cur_globalf=gg.f
tEP.wxXCkey=3
bGP(oHP,oHP,tEP,gg)
gg.f=cur_globalf
}
else _w(eFP,x[0],52,30)
return lCP
}
h9O.wxXCkey=2
_2z(z,29,o0O,e,s,gg,h9O,'card','index','id')
var o4O=_v()
_(e2O,o4O)
if(_oz(z,33,e,s,gg)){o4O.wxVkey=1
}
b3O.wxXCkey=1
o4O.wxXCkey=1
_(oJO,e2O)
_(oHO,oJO)
var cIO=_v()
_(oHO,cIO)
if(_oz(z,34,e,s,gg)){cIO.wxVkey=1
}
cIO.wxXCkey=1
_(r,oHO)
var bAO=_v()
_(r,bAO)
if(_oz(z,35,e,s,gg)){bAO.wxVkey=1
var xIP=_n('quick-nav')
_rz(z,xIP,'wxappPageUrl',36,e,s,gg)
_(bAO,xIP)
}
var oBO=_v()
_(r,oBO)
if(_oz(z,37,e,s,gg)){oBO.wxVkey=1
var oJP=_mz(z,'modal-info',['bind:confirm',38,'modalInfoData',1],[],e,s,gg)
_(oBO,oJP)
}
bAO.wxXCkey=1
bAO.wxXCkey=3
oBO.wxXCkey=1
oBO.wxXCkey=3
e0N.pop()
e0N.pop()
e0N.pop()
e0N.pop()
e0N.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4],x[5]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/ecard/index/index.wxml'] = [$gwx18_XC_32, './pages/my_pages/ecard/index/index.wxml'];else __wxAppCode__['pages/my_pages/ecard/index/index.wxml'] = $gwx18_XC_32( './pages/my_pages/ecard/index/index.wxml' );
	;__wxRoute = "pages/my_pages/ecard/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/ecard/index/index.js";define("pages/my_pages/ecard/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var a={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(a[t]=e[t]);return a.default=e,a}function a(e){return"number"==typeof e&&!isNaN(e)}function t(e,a){if(e instanceof Date||(e=new Date(e)),isNaN(e.valueOf()))return"";var t=function(e){return e<10?"0"+e:e};return a.replace(/YYYY/g,e.getFullYear()).replace(/MM/g,t(e.getMonth()+1)).replace(/DD/g,t(e.getDate()))}var n=e(require("../../../../common/toast/toast.js")),s=e(require("../../models/ecard_data")),i=require("../../../../bases/page.js"),r=e(require("../../../../common/fe_helper.js")),o=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../libs/promise.min")),u=e(require("../../../../api/Ptag/Ptag_constants")),c=require("../../../../api/Ptag/Ptag_utils.js"),d=require("../common/utils.js"),l=getApp().debug("我的E卡");new i.JDPage({data:{currentPage:"0",scrollTop:0,error:null,isInitialDataReady:!1,isFirstLoadReady:!1,isFetchingUsable:!1,isFetchingUnusable:!1,isAllUsableDataLoaded:!1,isAllUnusableDataLoaded:!1,usableCardList:[],unusableCardList:[],usableData:{pageSize:10,nextPage:1,sumCount:""},unusableData:{pageSize:10,nextPage:1,sumCount:""},navBarData:{pageKey:"ecard_list",isShowCapsule:!0,title:"礼品卡"},navHeight:0,isSupportNav:!0,firstShow:!1,modalInfoData:{}},onLoad:function(){this.data.firstShow=!0,this.fetchMoreData(),this.goUse=r.throttle(this.goUse,1500)},onShow:function(){this.data.firstShow||this.$goto("/pages/my_pages/ecard/index/index",{},"redirectTo")},onHide:function(){this.data.firstShow=!1},handleScrollToLower:function(){this.fetchMoreData()},handleClickErrorPanel:function(){this.setData({error:null}),this.fetchMoreData()},changePage:function(e){var a=e.currentTarget.dataset.index;a!=this.data.currentPage&&this.setData({currentPage:a,scrollTop:0}),0==a&&c.PtagUtils.addPtag(u.ECARD_USABLE_TAB),1==a&&c.PtagUtils.addPtag(u.ECARD_INVALID_TAB)},fetchMoreData:function(){var e=this;return o.default.resolve().then(function(){var a=e.data,t="0"===a.currentPage?"usable":"unusable",s=a.isAllUsableDataLoaded,i=a.isAllUnusableDataLoaded,r="usable"==t?s:i;if(!a.error&&!("usable"==t&&a.isFetchingUsable||"unusable"==t&&a.isFetchingUnusable||r)){var u=o.default.resolve();return e.data.isInitialDataReady?("usable"==t&&e.setData({isFetchingUsable:!0}),"unusable"==t&&e.setData({isFetchingUnusable:!0}),u=u.then(function(){return e.fetchMoreCardsData(t)})):(e.setData({isFetchingUsable:!0,isFetchingUnusable:!0}),u=(u=o.default.all([e.fetchMoreCardsData("usable"),e.fetchMoreCardsData("unusable")])).then(function(){e.setData({isInitialDataReady:!0})})),u.catch(function(a){l("fetchMoreData",a),e.setData({error:!0}),n.show({icon:n.ICON.ERROR,content:"获取卡列表失败，请重试",duration:2e3})}).then(function(){e.data.isFirstLoadReady||e.setData({isFetchingUsable:!1,isFetchingUnusable:!1,isAllUsableDataLoaded:e.isAllDataLoaded("usable"),isAllUnusableDataLoaded:e.isAllDataLoaded("unusable"),isFirstLoadReady:!0}),"usable"==t?e.setData({isFetchingUsable:!1,isAllUsableDataLoaded:e.isAllDataLoaded(t)}):"unusable"==t&&e.setData({isFetchingUnusable:!1,isAllUnusableDataLoaded:e.isAllDataLoaded(t)}),e.data.isAllUsableDataLoaded&&e.data.isAllUnusableDataLoaded&&e.speedMark(5).speedReport()})}})},isAllDataLoaded:function(e){var t=this.data,n=t.usableData,s=t.unusableData;return"usable"==e?!a(n.nextPage):"unusable"==e?!a(s.nextPage):""},fetchMoreCardsData:function(e){var t=this;return o.default.resolve().then(function(){var n=t.data,i=n.usableData,r=n.unusableData,o="usable"==e?i:r,u=o.nextPage,c=o.pageSize,d="usable"==e?1:0;if(a(u))return s.getJDGiftCards(u,c,d).then(function(n){t.data.isInitialDataReady||"usable"!=e||t.speedMark(4).speedReport();var s=n.time?new Date(1e3*n.time):new Date,o=function(e,a){return 0==e?"已使用":1==e?"已使用":4==e?"已作废":100==e?"已冻结":a?"已过期":""},d=n.giftCards.map(function(e){var a=new Date(e.endTime.replace(/-/g,"/")),n=s>=a,i={2:"jdcard",3:"ecard",106:"jpcard"}[e.type]||"other";return{id:e.id,type:i,name:t.getCardName(i),expiredTimeDesc:t.getExpiredTimeDesc(e),amount:Number(e.sumAmount).toFixed(2),used:Number(e.usedAmount).toFixed(2),balance:Number(e.sumAmount-e.usedAmount).toFixed(2),isUsable:0==e.state&&!n,isExpired:n,stateText:o(e.state,n),description:e.ableDesc||e.disableDesc||"无相关描述",card:e}}),l=Math.ceil(n.sumCount/c),g=a(l)&&u<l?u+1:null;"usable"==e?t.setData({usableData:Object.assign(i,{nextPage:g,sumCount:"("+Number(n.sumCount)+")"}),usableCardList:t.data.usableCardList.concat(d)},function(){t.data.isInitialDataReady||t.speedMark(5).speedReport()}):"unusable"==e&&t.setData({unusableData:Object.assign(r,{nextPage:g,sumCount:"("+Number(n.sumCount)+")"}),unusableCardList:t.data.unusableCardList.concat(d)})})})},getCardName:function(e){switch(String(e).toLowerCase()){case"ecard":return"京东E卡";case"jdcard":return"京东卡";case"jpcard":return"京品卡";default:return"其他卡"}},getExpiredTimeDesc:function(e){if(e.neverExpire)return"激活时间："+t(new Date(e.activeTime.replace(/-/g,"/")),"YYYY.MM.DD")+"（永久有效）";var a=new Date(e.beginTime.replace(/-/g,"/")),n=new Date(e.endTime.replace(/-/g,"/"));return t(a,"YYYY.MM.DD")+"-"+t(n,"YYYY.MM.DD")+"有效"},navigateToBuyEcard:function(){this.$goto("/pages/h5/index",{url:"https://pro.m.jd.com/mini/active/3eFp9PzqrYV514oE4vCWF1V8xDBa/index.html?wxAppName=jd&ptag=7155.1.263"})},navigateToBindingPage:function(){var e=this;c.PtagUtils.addPtag(u.ECARD_BINDCARD),this.validateUserPinState().then(function(a){a&&e.$goto("/pages/my_pages/ecard/bind/bind")}).catch(function(e){wx.showModal({content:"获取帐号信息失败，请重试。",success:function(e){}})})},validateUserPinState:function(){var e=this;return s.getPinFlw("721194668").then(function(a){var t=a.state;if(0==t)return!0;var n=encodeURIComponent("礼品卡列表"),s=encodeURIComponent("/pages/my_pages/ecard/index/index"),i=encodeURIComponent("721194668");a.url=(0,d.addUrlParam)(a.url,{returnText:n,returnUrl:s,sceneid:i}),3!=t?wx.showModal({content:"您当前登录的是临时京东账号，绑定礼品卡需先登录或注册正式京东账号。",success:function(t){t.confirm&&e.$goto("/pages/h5/index",{url:a.url})}}):wx.showModal({content:"您当前账号为临时京东账号，需切换至正式京东账号。",confirmText:"切换账号",success:function(t){t.confirm&&e.changeAccount(a)}})})},changeAccount:function(e){var a=this,t="";if(e&&Array.isArray(e.otherPin)&&e.otherPin.some(function(e){if(0==e.defaultFlag)return t=e.pin,!0}),!t)return wx.showModal({content:"您当前账号为临时京东账号，需切换至正式京东账号。请至[微信-发现-购物-个人中心-账号管理]切换账号。",success:function(e){}}),!1;s.switchAccount({expectPin:t}).then(function(){n.show({icon:n.ICON.SUCCESS,content:"您已切换至正式京东账号"+t,duration:2e3}),setTimeout(function(){a.$goto("/pages/my_pages/ecard/index/index",{},"redirectTo")},800)}).catch(function(e){wx.showModal({content:"您当前账号为临时京东账号，需切换至正式京东账号。请至[微信-发现-购物-个人中心-账号管理]切换账号",success:function(e){}})})},useHelpTap:function(e){c.PtagUtils.addPtag(u.ECARD_USEHELP);var a={show:!0,title:"使用说明",confirmText:"我知道了",content:[{subContent:["1、京东E卡（以下称“E卡”）指由 北京京东世纪贸易有限公司（“本公司”）发行的，可以在www.jd.com（“本网站”）上购买自营商品（“自营商品”指在商品详情页明确标识为自营的商品，但出版物、虚拟产品、部分团购、预售、及抢购商品、投资金银类、夺宝岛、海囤全球、京东大药房、第三方卖家商品及受国家政策影响、法律另有限制性规定涉及的商品不在此内）或服务以及在7fresh APP、7 fresh门店使用的单用途预付卡，暂不能购买English Site中的商品（en.jd.com）。"]},{subContent:["2、为保障资金安全，使用京东E卡之前必须开启支付密码，开启支付密码位置：”个人中心-账号管理-支付密码管理”中开启支付密码，开启支付密码需实名认证。"]},{subContent:["3、电子卡支付完成后可在我的订单-订单详情自行下载卡号卡密，实体卡支付成功后可通过通过订单详情查询配送和物流轨迹。购买京东E卡可开具电子普通发票，订单付款且完成后，可在提交订单时填写的邮箱中接收。"]},{subContent:["4、订单金额中使用礼品卡支付的部分，将不再开具发票，如需发票可开具零元保修发票。"]},{subContent:["5、使用礼品卡支付商品发生退货时，礼品卡支付部分将退回原礼品卡中，不能直接退还现金。"]},{subContent:["6、京东E卡的其他使用规则以《购卡章程》及京东所公示的内容为准。"]}]};this.setData({modalInfoData:a})},onConfirm:function(){this.setData({modalInfoData:{show:!1}})},goUse:function(e){var a=e.currentTarget.dataset.card.card||{},t="https://wq.jd.com/search/searchco?coupon_batch="+encodeURIComponent(a.cardBrand)+"&isEka=true&ecard_name="+encodeURIComponent(a.cardBrandName)+"&remark="+encodeURIComponent(a.ableDesc||a.disableDesc||"无相关描述")+"&coupon_aggregation=yes&ekaType=1";this.$goto("/pages/h5/index",{url:t},{skipSwitchUrl:!0})},getNavInfo:function(e){this.setData({navHeight:e.detail.navHeight,isSupportNav:e.detail.isSupportNav})}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/ecard/index/index.js'});require("pages/my_pages/ecard/index/index.js");