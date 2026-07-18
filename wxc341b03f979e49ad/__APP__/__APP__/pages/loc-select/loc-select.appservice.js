$gwx_XC_117=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_117 || [];
function gz$gwx_XC_117_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_117_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_117_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_117_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container-flex'])
Z([3,'main-container pb_90'])
Z([[6],[[7],[3,'locSearch']],[3,'cityShow']])
Z([[7],[3,'addresses']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'onTapAddr'])
Z([3,'addr-item addr-item-my'])
Z([[6],[[7],[3,'item']],[3,'address']])
Z(z[4])
Z([[6],[[7],[3,'item']],[3,'latitude']])
Z([[6],[[7],[3,'item']],[3,'longitude']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'phone_inter_code']],[[2,'!=='],[[2,'~'],[[2,'~'],[[6],[[7],[3,'item']],[3,'phone_inter_code']]]],[1,86]]])
Z([[7],[3,'hasLogin']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_117_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_117_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_117=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_117=true;
var x=['./pages/loc-select/loc-select.wxml','../base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_117_1()
var aRAB=_n('view')
_rz(z,aRAB,'class',0,e,s,gg)
var tSAB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,aRAB,gg);
var eTAB=_mz(z,'view',['class',1,'hidden',1],[],e,s,gg)
var oVAB=_v()
_(eTAB,oVAB)
var xWAB=function(fYAB,oXAB,cZAB,gg){
var o2AB=_mz(z,'view',['bindtap',5,'class',1,'data-address',2,'data-id',3,'data-latitude',4,'data-longitude',5],[],fYAB,oXAB,gg)
var c3AB=_v()
_(o2AB,c3AB)
if(_oz(z,11,fYAB,oXAB,gg)){c3AB.wxVkey=1
}
c3AB.wxXCkey=1
_(cZAB,o2AB)
return cZAB
}
oVAB.wxXCkey=2
_2z(z,3,xWAB,e,s,gg,oVAB,'item','index','{{item.id}}')
var bUAB=_v()
_(eTAB,bUAB)
if(_oz(z,12,e,s,gg)){bUAB.wxVkey=1
}
bUAB.wxXCkey=1
_(aRAB,eTAB)
tSAB.pop()
_(r,aRAB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_117";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_117();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/loc-select/loc-select.wxml'] = [$gwx_XC_117, './pages/loc-select/loc-select.wxml'];else __wxAppCode__['pages/loc-select/loc-select.wxml'] = $gwx_XC_117( './pages/loc-select/loc-select.wxml' );
	;__wxRoute = "pages/loc-select/loc-select";__wxRouteBegin = true;__wxAppCurrentFile__="pages/loc-select/loc-select.js";define("pages/loc-select/loc-select.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../actions/recipient.js"),n=require("../../adapter/index.js"),r=require("../../actions/dev.js"),s=require("../../utils/business/newOwlErrorManager.js"),i=require("../../utils/throttle.js"),c=require("../../utils/starts-with.js"),o=require("../../utils/mix.js"),u=require("../../api/analytics.js"),l=require("../../components/loc-search/loc-search.js"),d=require("../../utils/business/get-nearest-address.js"),h=require("../../utils/wait.js"),p=require("../../api/analytics.js"),g=p.manual_pv,f=p.event,v=require("../../api/index.js"),x=v.addrGet,m=v.addrSearch,S=v.addrSuggest,w=v.posname,b=v.cityName,k=v.nearAddr,_=require("../../api/wx.js").getLocation,y=n.wxAPI.getSetting,D=n.wxAPI.navigateTo,T=n.wxAPI.redirectTo,L=require("../../weapp-redux/index.js").connect,q=require("../base.js")({pageName:"loc-select",data:{addresses:[],hasLogin:!1,near:[],searchTextInput:"",searchText:"",searchResults:[],showMore:!1,isSuggest:!0,autoState:0,hasMoreBtn:!1,inputFocus:!1,locCity:"",locState:"done",isDeny:!1},addressesShowLimit:3,t:0,goAddrAdd:function(){D({url:"/package/addr-add/addr-add"})},addrFilter:function(e){var t=e.name,a=e.address,n=e.wm_latitude,r=e.wm_longitude,s=e.location,i=e.distance,c=this.data.searchText,o="",u=t,l=t.indexOf(c);return l>=0?(o=t.slice(0,l),u=t.slice(l+c.length)):c="",(i=parseInt(i,10))>0&&(i>=1e3?(i=(i/1e3).toFixed(1),i+="千米"):i+="米"),{prename:o,poiName:c,leftName:u,name:t,address:a,wm_latitude:n,wm_longitude:r,location:s,distance:i}},query:function(e){var t=this,a=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];if(e){if("选择城市"===this.data.locSearch.city)return this.setData({inputFocus:!1}),void this.confirm({message:"请先选择城市",textCancel:"取消",textOK:"确定",cancel:function(){},ok:function(){t.onClickCitySelect()}});this.setData({searchText:e,searching:!0,isSuggest:a});var n=this.t,r=n+1;r===n&&(n=0,r=1),this.t=r;var s=a?S:m;s({keyword:e,cityname:this.data.locSearch.city||""}).then((function(e){if(t.t===r){var a=e.mapPoiVo;t.setData({searching:!1,searchResults:a.map(t.addrFilter)})}})).catch((function(){t.t===r&&t.setData({searching:!1,searchResults:[]})}))}else this.setData({searchText:e,searchResults:[],searching:!1,isSuggest:a})},checkEnv:function(e){if(c(e,"30191")){var t=0,a=this.parseSearchText(e).env,n=this.parseSearchText(e).swimlane;switch(a){case"qalx":case"lx":a="qalx"===a?"qa":"",u.turnOnValidate?t=u.turnOnValidate():(t=Math.random().toString().slice(2,8),u.debug(!0,{code:t})),this.storeENV({env:a}),wx.setClipboardData({_mt:{sceneToken:"dj-f960f1cf9c26935b"},data:t}),this.toast({message:"环境：".concat(a||"线上","灵犀验证已开启，验证码：").concat(t)});break;default:this.storeENV({env:a}),this.storeSWIMLANE({swimlane:n}),this.toast({message:"切换到环境[".concat(a||"线上","]")})}return!0}return!1},parseSearchText:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"30191",a="",n="",r=e.slice(t.length).replace(/\s/g,""),s=r.split("@");return s.length>0&&(a=s[0]?s[0]:"",n=s[1]?s[1]:""),{env:a,swimlane:n}},onSearchSubmit:function(){var e=this.searchText;this.checkEnv(e)||(this.searchText?this.query(e,!1):this.alert({message:"请输入收货地址",ok:function(){}}))},onSearchInput:i((function(e){var t=e.detail.value;this.searchText=t,this.setSearchData({activeTab:"",cityShow:!1}),this.checkEnv(t)||this.query(t,!0)}),300),onSearchClear:function(){this.setData({searchTextInput:" "}),this.setData({searchTextInput:"",searchText:"",searchResults:[],searching:!1})},onTapAddr:function(e){var t=e.currentTarget.dataset,a=t.id,r=t.address,s=t.latitude,i=t.longitude,c=parseInt(s,10),o=parseInt(i,10),u=null;if(a)for(var l=this.data.addresses,d=l.length-1;d>-1;--d){var h=l[d];if(String(h.id)===String(a)){u=h;break}}if(u?(u=Object.assign(u,{phone:86!==Number(u.phone_inter_code)&&u.phone_inter_code?"".concat(u.phone_inter_code,"_").concat(u.phone):u.phone}),this.setRecipient(u)):this.partialRecipient({address:r,latitude:c,longitude:o}),n.eventBus.fire("location:changed"),this.redirectUrl){var p=this.redirectUrl;wx.navigateBack({success:function(){T({url:p})}})}else wx.navigateBack()},onClickMore:function(){var e=!this.data.showMore;this.setData({showMore:e})},_hasLocationScope:function(){return t(e().mark((function t(){var a,n,r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,y();case 3:if(e.t0=e.sent,e.t0){e.next=6;break}e.t0={};case 6:return a=e.t0,n=a.authSetting,r=void 0===n?{}:n,e.abrupt("return",r["scope.userLocation"]);case 12:return e.prev=12,e.t1=e.catch(0),e.abrupt("return",!1);case 15:case"end":return e.stop()}}),t,null,[[0,12]])})))()},onClickLocAuto:function(a){var r=this;return t(e().mark((function t(){var s,i,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=a.iswait,r.setData({autoState:1,locState:"loading"}),i=r,c=setTimeout((function(){"loading"===i.data.locState&&i.setData({autoState:0,locState:"fail"})}),5e3),!s){e.next=7;break}return e.next=7,h(1e3);case 7:_("dj-6fb3237f6e7463b6",!0).then((function(e){var t=e.latitude,a=e.longitude;return w({wm_latitude:t,wm_longitude:a}).then((function(e){var s=e.result;r.partialRecipient({address:s,latitude:t,longitude:a}),r.setData({autoState:0,locState:"done"}),clearTimeout(c),n.eventBus.fire("location:changed"),wx.navigateBack()}))})).catch((function(e){clearTimeout(c);var t=e&&e.errMsg&&-1!==e.errMsg.toLowerCase().indexOf("auth");r.setData({autoState:0,locState:"fail",isDeny:t}),t&&r.locTest()}));case 8:case"end":return e.stop()}}),t)})))()},locTest:function(){var e=this,t=wx.openSetting;this.setData({locState:"failLoc",isDeny:!0}),t?(f({val_bid:"b_waimai_68s07rud_mv",event_type:"view"}),this.confirm({message:"为了给您推荐附近的商家商品\n闪购需要您的地理位置",textOK:"去开启",ok:function(){t({success:function(t){var a=t.authSetting["scope.userLocation"];e.setData({autoState:1,locState:"loading"}),a&&(f({val_bid:"b_waimai_7tivtd7s_mv",event_type:"view"}),e.onClickLocAuto({iswait:!0}))}})},cancel:function(){}})):this.alert({message:"检测到您没打开美团闪购的定位权限，请到设置启用：点击右上角按钮，进入小程序介绍页，再次点击右上角按钮，进入设置页面，打开定位权限",ok:function(){}})},getLocCity:function(){var a=this;return t(e().mark((function t(){var r,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r="",a.loading(!0),e.prev=2,e.next=5,b();case 5:s=e.sent,(r=s.result)&&(a.metricsFMP({locCity:r},{key:"fst"}),n.eventBus.fire("city:changed",r)),e.next=14;break;case 10:e.prev=10,e.t0=e.catch(2),a.metricsFMP({},{key:"fst"}),console.error(e.t0);case 14:case"end":return e.stop()}}),t,null,[[2,10]])})))()},getRedirectUrl:function(e){try{var t=(e||{}).extraParams,a=(JSON.parse(t)||{}).redirectUrl;a&&(this.redirectUrl=decodeURIComponent(a))}catch(e){}},onLoad:function(e){s.owlErrorManager.append({pageComponent:"loc-select",action:"onLoad",extroInfo:{}}),this.onClickCitySelectPre(),this.getCityData(),this.getRedirectUrl(e)},onShow:function(){var a=this;return t(e().mark((function t(){var r,s,i,c,o,u,l,h,p,f,v,m,S,b,y,D,T,L,q,M;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(g({c_id:"c_waimai_voq9gdvc"}),r=(0,n.getStore)().getState(),s=r.wx,i=s.latitude,c=s.longitude,o=[],a.getLocCity(),n.eventBus.on("location:changed",(function(){a.getLocCity()})),n.eventBus.on("city:changed",(function(){a.setSearchData({city:a.data.locCity})})),u=a.data,l=u.hasLogin,h=u.locName,(p=Boolean(h))||!l){e.next=26;break}return f=null,e.prev=10,e.next=13,x({type:1});case 13:o=e.sent,v=o.length>a.addressesShowLimit,m=a.data.showMore,a.setData({addresses:o,hasMoreBtn:v,showMore:!!v&&m,hasLogin:!0,inputFocus:0===o.length}),f=d(i,c,o),e.next=23;break;case 20:e.prev=20,e.t0=e.catch(10),console.error(e.t0);case 23:f&&(f=Object.assign(f,{phone:86!==Number(f.phone_inter_code)&&f.phone_inter_code?"".concat(f.phone_inter_code,"_").concat(f.phone):f.phone}),a.setRecipient(f),p=!0),e.next=41;break;case 26:return e.prev=26,e.next=29,x({type:1});case 29:o=e.sent,S=o.length>a.addressesShowLimit,b=a.data.showMore,a.setData({addresses:o,hasMoreBtn:S,showMore:!!S&&b,hasLogin:!0,inputFocus:0===o.length}),e.next=41;break;case 35:e.prev=35,e.t1=e.catch(26),y=e.t1.code,D={inputFocus:0===a.data.addresses.length},401===y&&(D.hasLogin=!1),a.setData(D);case 41:return e.prev=41,T=[],e.next=45,k();case 45:L=e.sent,T=L.mapPoiVo,a.setData({near:T}),e.next=53;break;case 50:e.prev=50,e.t2=e.catch(41),console.error(e.t2);case 53:if(p){e.next=66;break}return q="",e.prev=55,e.next=58,w();case 58:M=e.sent,q=M.result,e.next=65;break;case 62:e.prev=62,e.t3=e.catch(55),console.error(e.t3);case 65:q&&(a.partialRecipient({address:q,latitude:i,longitude:c}),p=!0);case 66:if(!p){e.next=70;break}a.setData({autoState:0,locState:"done"}),e.next=75;break;case 70:return a.setData({autoState:1,locState:"loading"}),e.next=73,a._hasLocationScope();case 73:e.sent?_("dj-6fb3237f6e7463b6").then(a.setData({autoState:0,locState:"done"})).catch((function(e){var t=e&&e.errMsg&&-1!==e.errMsg.toLowerCase().indexOf("auth");a.setData({autoState:-1,locState:"fail",isDeny:t}),t&&a.locTest()})):a.locTest();case 75:a.loading(!1);case 76:case"end":return e.stop()}}),t,null,[[10,20],[26,35],[41,50],[55,62]])})))()}});(0,n.InitPage)(o(q,L((function(e){var t=e.recipient.address,a=e.user.token;return{locName:t,hasLogin:Boolean(a)}}),(function(e){return{partialRecipient:function(t){return e((0,a.partial)(t))},setRecipient:function(t){return e((0,a.set)(t))},storeENV:function(t){return e((0,r.storeENV)(t))},storeSWIMLANE:function(t){return e((0,r.storeSWIMLANE)(t))}}})),l),null);
},{isPage:true,isComponent:true,currentFile:'pages/loc-select/loc-select.js'});require("pages/loc-select/loc-select.js");