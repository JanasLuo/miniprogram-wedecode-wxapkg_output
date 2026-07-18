$gwx58_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_3 || [];
function gz$gwx58_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container-abs bg-white'])
Z([[7],[3,'showMap']])
Z([3,'form-block'])
Z([3,'form-item'])
Z([3,'onClickGender'])
Z([a,[3,'radio gender-male '],[[2,'?:'],[[2,'==='],[[7],[3,'gender']],[1,'先生']],[1,'radio-checked'],[1,'']]])
Z([3,'1'])
Z([3,'radio-img'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'gender']],[1,'先生']],[1,'https://p0.meituan.net/waimaiwxapp/d51c039becd025c47ac039f0bec4f996559.png'],[1,'https://p0.meituan.net/waimaiwxapp/f59c52e497116fb5c42204bade8cd90c657.png']])
Z(z[4])
Z([a,[3,'radio '],[[2,'?:'],[[2,'!=='],[[7],[3,'gender']],[1,'先生']],[1,'radio-checked'],[1,'']]])
Z([3,'2'])
Z(z[7])
Z([[2,'?:'],[[2,'!=='],[[7],[3,'gender']],[1,'先生']],[1,'https://p0.meituan.net/waimaiwxapp/d51c039becd025c47ac039f0bec4f996559.png'],[1,'https://p0.meituan.net/waimaiwxapp/f59c52e497116fb5c42204bade8cd90c657.png']])
Z([[7],[3,'isShuldAddPhonePrefix']])
Z([3,'onPrefixTap'])
Z([[2,'||'],[[7],[3,'currPhonePrefix']],[1,86]])
Z([3,'onClickMap'])
Z(z[3])
Z([3,'map-input-icon'])
Z([3,'https://p1.meituan.net/waimaiwxapp/ff7d09459b00d87c93ad8c524db34564326.png'])
Z([[2,'!'],[[7],[3,'showMap']]])
Z([3,'loc-search-container'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'locSearch']],[3,'city']]]])
Z([3,'onClickCitySelect'])
Z([3,'flex-left select-type'])
Z([3,'position-icon'])
Z([3,'https://p0.meituan.net/waimaiwxapp/1ca3453e8906d7ad18006f43dc1d07a31028.png'])
Z([a,[3,'select-icon '],[[2,'?:'],[[6],[[7],[3,'locSearch']],[3,'activeTab']],[1,'select-icon-down'],[1,'select-icon-up']]])
Z([3,'https://p1.meituan.net/waimaiwxapp/136b1e60aa7f273b439e03baa4e4046d352.png'])
Z([3,'loc-search flex1'])
Z([3,'loc-search-icon'])
Z([3,'https://p0.meituan.net/waimaiwxapp/620ac7e5b7648e7ea456761f880b4cb2921.png'])
Z([3,'onSearchClear'])
Z([3,'loc-search-icon-del'])
Z([[2,'=='],[[7],[3,'searchText']],[1,'']])
Z(z[31])
Z([3,'https://p1.meituan.net/waimaiwxapp/a0df3d7d00847b273c8f32ea788b23aa395.png'])
Z([3,'main-container'])
Z([[2,'!'],[[6],[[7],[3,'locSearch']],[3,'cityShow']]])
Z(z[26])
Z(z[27])
Z([3,'cityScroll'])
Z([[6],[[7],[3,'locSearch']],[3,'showLetter']])
Z([[6],[[7],[3,'locSearch']],[3,'scrollTop']])
Z([a,[3,'height:'],[[6],[[7],[3,'locSearch']],[3,'winHeight']],[3,'px']])
Z([3,'addr-list-scroll'])
Z(z[46])
Z([3,'add-block-near'])
Z([3,'https://p0.meituan.net/waimaiwxapp/87b98bef90ecc4c40d99b38456561876739.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_3=true;
var x=['./shangou2/package/addr-add/addr-add.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_3_1()
var bMC=_n('view')
_rz(z,bMC,'class',0,e,s,gg)
var oNC=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,bMC,gg);
var xOC=_n('form')
_rz(z,xOC,'hidden',1,e,s,gg)
var oPC=_n('view')
_rz(z,oPC,'class',2,e,s,gg)
var cRC=_n('view')
_rz(z,cRC,'class',3,e,s,gg)
var hSC=_mz(z,'view',['bindtap',4,'class',1,'data-gender',2],[],e,s,gg)
var oTC=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(hSC,oTC)
_(cRC,hSC)
var cUC=_mz(z,'view',['bindtap',9,'class',1,'data-gender',2],[],e,s,gg)
var oVC=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(cUC,oVC)
_(cRC,cUC)
_(oPC,cRC)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,14,e,s,gg)){fQC.wxVkey=1
var lWC=_mz(z,'select-phone-prefix',['bindonPrefixTap',15,'currPrefix',1],[],e,s,gg)
_(fQC,lWC)
}
fQC.wxXCkey=1
fQC.wxXCkey=3
_(xOC,oPC)
var aXC=_mz(z,'view',['bindtap',17,'class',1],[],e,s,gg)
var tYC=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(aXC,tYC)
_(xOC,aXC)
_(bMC,xOC)
var eZC=_n('view')
_rz(z,eZC,'hidden',21,e,s,gg)
var b1C=_n('view')
_rz(z,b1C,'class',22,e,s,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,23,e,s,gg)){o2C.wxVkey=1
var x3C=_mz(z,'view',['bindtap',24,'class',1],[],e,s,gg)
var o4C=_mz(z,'image',['class',26,'src',1],[],e,s,gg)
_(x3C,o4C)
var f5C=_mz(z,'image',['class',28,'src',1],[],e,s,gg)
_(x3C,f5C)
_(o2C,x3C)
}
var c6C=_n('view')
_rz(z,c6C,'class',30,e,s,gg)
var h7C=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
_(c6C,h7C)
var o8C=_mz(z,'view',['bindtap',33,'class',1,'hidden',2],[],e,s,gg)
var c9C=_mz(z,'image',['class',36,'src',1],[],e,s,gg)
_(o8C,c9C)
_(c6C,o8C)
_(b1C,c6C)
o2C.wxXCkey=1
o2C.wxXCkey=3
_(eZC,b1C)
var o0C=_mz(z,'view',['class',38,'hidden',1],[],e,s,gg)
var lAD=_mz(z,'image',['class',40,'src',1],[],e,s,gg)
_(o0C,lAD)
var aBD=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',42,'scrollIntoView',1,'scrollTop',2,'style',3],[],e,s,gg)
_(o0C,aBD)
_(eZC,o0C)
var tCD=_mz(z,'scroll-view',['scrollY',-1,'class',46],[],e,s,gg)
_(eZC,tCD)
var eDD=_mz(z,'scroll-view',['scrollY',-1,'class',47],[],e,s,gg)
var bED=_mz(z,'image',['class',48,'src',1],[],e,s,gg)
_(eDD,bED)
_(eZC,eDD)
_(bMC,eZC)
oNC.pop()
_(r,bMC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou2/package/addr-add/addr-add.wxml'] = [$gwx58_XC_3, './shangou2/package/addr-add/addr-add.wxml'];else __wxAppCode__['shangou2/package/addr-add/addr-add.wxml'] = $gwx58_XC_3( './shangou2/package/addr-add/addr-add.wxml' );
	;__wxRoute = "shangou2/package/addr-add/addr-add";__wxRouteBegin = true;__wxAppCurrentFile__="shangou2/package/addr-add/addr-add.js";define("shangou2/package/addr-add/addr-add.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/slicedToArray"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),s=require("../../../shangou/utils/business/newOwlErrorManager.js"),r=require("../../../shangou/actions/addr-edit.js"),o=require("../../../shangou/actions/purchase.js"),d=e(require("../../../shangou/utils/business/errorInfoReport.js")),c=require("../../../shangou/adapter/index.js"),u=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0}),h=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,l=require("../../../shangou/utils/throttle.js"),p=require("../../../shangou/components/loc-search/loc-search.js"),g=require("../../../shangou/utils/mix.js"),m=require("../../../shangou/api/index.js"),f=m.cityName,v=m.saveAddr,_=m.updateAddr,x=m.mafSearch,b=m.getAddrDetail,w=m.deleteAddr,P=require("../../../shangou/weapp-redux/index.js").connect,k=require("../../../shangou/utils/object-assign.js"),S=require("../../../shangou/pages/base.js"),y=c.wxAPI.request,T=P(void 0,(function(e){return{dispatchUnsetAddrEdit:function(){e((0,r.unset)())},setRecipient:function(t){return e((0,o.setRecipient)(t))}}}))(S({pageName:"addr-add",data:{focusedInput:"name",name:"",gender:"先生",address:"",house_number:"",phone:"",validname:!0,validaddress:!0,validhouse_number:!0,validphone:!0,inputName:"",inputHouse_number:"",inputPhone:"",showMap:!1,addresses:[],searchTextInput:"",searchText:"",searchResults:[],phoneSuggest:[],action:"add",near:[],locCity:"",currPhonePrefix:86},actions:{add:1,del:2,edit:3},sources:{preview:1,mine:2},from:"",source:"mine",id:"",poi_id:"",poi_id_str:"",action:"add",latitude:0,longtitude:0,bind_type:0,validGender:function(e){return 1===Number(e)?"先生":"女士"},onClickGender:function(e){var t=e.currentTarget.dataset.gender;this.setData({gender:this.validGender(t)})},onInputName:function(e){var t=e.detail.value;this.setData({name:t,validname:!0})},onInputPhone:function(e){var t=e.detail.value;this.setData({phone:t,validphone:!0,phoneSuggest:this.calcPhoneSuggest(t)})},onInputHouse:function(e){var t=e.detail.value;this.setData({house_number:t,validhouse_number:!0})},calcPhoneSuggest:function(e){var t=(0,c.getStore)().getState().user.addresses,a=e.length;if(a>=11||0===a)return[];for(var n=[],i={},s=t.length,r=0;r<s;++r){var o=t[r].phone;11!==o.length||i.hasOwnProperty(o)||-1===o.indexOf(e)||(i[o]=1,n.push(o))}return n},blurTo:0,onFocusPhone:function(){clearTimeout(this.blurTo),this.setData({phoneSuggest:this.calcPhoneSuggest(this.data.phone)})},onBlurPhone:function(){var e=this;clearTimeout(this.blurTo),this.blurTo=setTimeout((function(){e.setData({phoneSuggest:[]})}),100)},onClickPhoneSuggest:function(e){var t=e.currentTarget.dataset.phone;this.data.inputPhone===t&&this.setData({inputPhone:"".concat(t," ")}),this.setData({showPhoneSuggest:!1,phoneSuggest:[],inputPhone:t,phone:t})},getArgs:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],t=this.id,a=this.action,n=this.actions,i=this.source,s=this.sources,r=this.data,o=r.name,d=r.address,c=r.house_number,u=r.phone,h=r.gender,l=this.latitude,p=this.longitude,g=this.poi_id,m=this.poi_id_str;return{type:n[a]||n.add,id:t,name:o,phone:u,address:d,latitude:l,longitude:p,gender:h,house_number:c,source:s[i]||s.mine,bind_type:11,wm_poi_id:e?"":g||"",poi_id_str:m}},catNavigateBack:function(e){u.navigateBack({fail:function(){s.owlErrorManager.report(e,"页面跳回异常","P1")}})},onClickSubmit:function(){var e=this;return i(a().mark((function t(){var s,r,o,d,c,u,h,l,p,g,m,f,x,b,w,P,S,y,T,D,q,C,I,N,j,A,M,R,O,B;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:for(r=(s=[{id:"name",msg:"联系人不能为空",test:function(e){return!!e}},{id:"phone",msg:"请填写正确的手机号",test:function(t){var a=e.data.currPhonePrefix,n=null,i=0;switch(Number(a)){case 86:n=/\d{11}/,i=11;break;case 852:case 853:n=/\d{8}/,i=8;break;case 886:n=/\d{9}/,i=9;break;default:n=/\d{11}/,i=11}return n.test(t)&&String(t).length===i}},{id:"address",msg:"请选择正确的地址"}]).length,o=e.data,d={},c="",u=0;u<r;++u)l=(h=s[u]).id,p=h.msg,g=h.test,m=o[l],m&&(!g||g(m))||(d["valid".concat(l)]=!1,c||(c=p));if(!c){t.next=10;break}e.toast({message:c}),t.next=30;break;case 10:return e.loading(!0),f=e.getArgs(),x=f.id,b=f.name,w=f.phone,P=f.gender,S=f.house_number,y=f.address,T=f.bind_type,D=e.address_location,q=e.location,C=e.data.currPhonePrefix,I={data:{user_confirmed:!0,address_info:n(n({address_view_id:x,recipient_name:b,phone:w,gender:"先生"===P?1:2,house_number:S,tag_id:0,address_name:y},q),{},{address_source:T,address_location:D,phone_inter_code:C})}},t.prev=14,N="edit"===e.action?_:v,t.next=18,N(I);case 18:j=t.sent,A=j.id,M=j.over_shipping,R=j.over_shipping_txt,1===M?e.confirm({message:R,textOK:"仍然保存",textCancel:"调整地址",ok:function(){var t=i(a().mark((function t(){var n,i,s,r;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.loading(!0),t.prev=1,n=e.getArgs(!0),t.next=5,_(Object.assign(I,{address_view_id:A}));case 5:i=t.sent,s=i.id,"preview"===e.from&&e.setRecipient(k(n,{id:s,phone:"".concat(C,"_").concat(w)})),e.catNavigateBack(e.from),t.next=15;break;case 11:t.prev=11,t.t0=t.catch(1),r=t.t0.message,e.alert({message:r});case 15:e.loading(!1);case 16:case"end":return t.stop()}}),t,null,[[1,11]])})));return function(){return t.apply(this,arguments)}}()}):("preview"===e.from&&(O=e.getArgs(!0),e.setRecipient(k(O,{id:A,phone:"".concat(C,"_").concat(w)}))),e.catNavigateBack(e.from)),t.next=29;break;case 25:t.prev=25,t.t0=t.catch(14),B=t.t0.message,e.alert({message:B});case 29:e.loading(!1);case 30:case"end":return t.stop()}}),t,null,[[14,25]])})))()},onClickDelete:function(){var e,t=this;this.loading(!0);try{this.confirm({message:"确认要删除地址",textOK:"确认",textCancel:"取消",ok:(e=i(a().mark((function e(){var n;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t.loading(!0),e.prev=1,e.next=4,w({data:{address_view_id:t.id}});case 4:t.catNavigateBack(t.from),e.next=11;break;case 7:e.prev=7,e.t0=e.catch(1),n=e.t0.message,t.alert({message:n});case 11:t.loading(!1);case 12:case"end":return e.stop()}}),e,null,[[1,7]])}))),function(){return e.apply(this,arguments)})})}catch(e){var n=e.message;this.alert({message:n})}this.loading(!1)},t:0,addrFilter:function(e){var t=e.name,a=e.address,n=e.wm_latitude,i=e.wm_longitude,s=e.location,r=e.distance,o=e.addr_info,d=this.data.searchText,c="",u=t,h=r,l=t.indexOf(d);return l>=0?(c=t.slice(0,l),u=t.slice(l+d.length)):d="",(h=parseInt(h,10))>0&&(h>=1e3?(h=(h/1e3).toFixed(1),h+="千米"):h+="米"),{prename:c,poiName:d,leftName:u,name:t,address:a,wm_latitude:n,wm_longitude:i,location:s,distance:h,addr_info:o}},onPrefixTap:function(e){var t=e.detail.code;this.setData({currPhonePrefix:t})},getCommonParams:function(){var e=(0,c.getStore)().getState(),t=e.wx,a=t.longitude,n=t.latitude,i=e.recipient,s=i.longitude,r=i.latitude;return{city:this.data.locSearch.city||"",key:"b953f132-26e8-4576-8d1e-017acf3cf676",location:"".concat((s||a)/Math.pow(10,6),",").concat((r||n)/Math.pow(10,6)),page:1,scenario:"GENERAL",region:"CITY",citylimit:!0,pagesize:20,radius:1e3,orderby:"DISTANCE",longitude:(s||a)/Math.pow(10,6),latitude:(r||n)/Math.pow(10,6)}},query:function(e){var t=this,a=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];if(e){if("选择城市"===this.data.locSearch.city)return this.setData({inputFocus:!1}),void this.confirm({message:"请先选择城市",textCancel:"取消",textOK:"确定",cancel:function(){},ok:function(){t.onClickCitySelect()}});this.setData({searchText:e,searching:!0,isSuggest:a});var n=this.t,i=n+1;i===n&&(n=0,i=1),this.t=i,x(Object.assign(this.getCommonParams(),{keyword:e,pagesize:50}),"POST",!0,y).then((function(e){if(t.t===i){var a=e.result.pois.map(t.addrFilter);t.setData({searching:!1,searchResults:a})}})).catch((function(){t.t===i&&t.setData({searching:!1,searchResults:[]})}))}else this.setData({searchText:e,searchResults:[],searching:!1,isSuggest:a})},onSearchSubmit:function(){this.searchText?this.query(this.searchText,!1):this.alert({message:"请输入收货地址",ok:function(){}})},onSearchInput:l((function(e){var t=e.detail.value;this.searchText=t,this.query(t,!0)}),300),onSearchClear:function(){this.setData({searchTextInput:" "}),this.setData({searchTextInput:"",searchText:"",searchResults:[],searching:!1})},onSearchBack:function(){this.setData({showMap:!1})},onTapAddr:function(e){var a=e.currentTarget.dataset,n=a.address,i=a.item,s=i.addr_info,r=i.location.split(","),o=t(r,2),d=o[0],c=o[1],u=d*Math.pow(10,6),h=c*Math.pow(10,6);this.address_admin_list=(s||[]).map((function(e){return{code:e.admin_code,name:e.name,level_info:{level:e.admin_level,desc:e.level_desc}}})),this.address_location=n,this.location={latitude:h,longitude:u},this.setMap({address:n,latitude:h,longitude:u}),this.setData({showMap:!1})},onClickMap:function(){var e=this;return i(a().mark((function t(){var n,i,s,r,o,u,h,l,p,g,m;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=(0,c.getStore)().getState(),i=n.wx,s=i.latitude,r=i.longitude,o=n.recipient,u=o.latitude,h=o.longitude,!(0!==s&&0!==r||""!==h&&""!==u)){t.next=26;break}return t.prev=2,t.next=5,x(Object.assign(e.getCommonParams(),{region:"NEARBY",orderby:"WEIGHT",pagesize:7}),"POST",!0,y);case 5:l=t.sent,p=l.result.pois,e.setData({near:p}),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(2),d.default.catReport("get-addrs-fail","获取位置信息失败: ".concat(JSON.stringify("".concat(t.t0))),"warn");case 13:return t.prev=13,g="",t.next=17,f();case 17:m=t.sent,(g=m.result)&&(e.setData({locCity:g}),c.eventBus.fire("city:changed",g)),t.next=26;break;case 22:t.prev=22,t.t1=t.catch(13),d.default.catReport("get-addr-name-fail","获取城市名失败：: ".concat(JSON.stringify("".concat(t.t1))),"warn"),console.error(t.t1);case 26:e.setData({searchTextInput:" "}),e.setData({showMap:!0,addresses:[],searchTextInput:"",searchText:"",searchResults:[],focusedInput:"search"});case 28:case"end":return t.stop()}}),t,null,[[2,10],[13,22]])})))()},onConfirmName:function(){this.data.phone||this.setData({focusedInput:"phone"})},setMap:function(e){var t=e.latitude,a=e.longitude,n=e.address;this.longitude=a,this.latitude=t,this.setData({address:n,validaddress:!0})},onLoad:function(e){var t=this;return i(a().mark((function n(){var i,r,o,d,h,l,p,g,m,f,v,_,x,w,P,k,S,y,T,D,q,C,I,N,j;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=e.from,r=void 0===i?"":i,o=e.action,d=void 0===o?"add":o,h=e.addr_id,l=void 0===h?"":h,p=e.source,g=void 0===p?"mine":p,m=e.poi_id,f=void 0===m?"":m,v=e.poi_id_str,_=void 0===v?"":v,t.onClickCitySelectPre(),t.getCityData(),a.next=5,t.isShuldAddPhonePrefix();case 5:if(t.setData({isShuldAddPhonePrefix:t.isShuldAddPhonePrefix}),t.action=d,t.source=g,t.poi_id=f,t.poi_id_str=_,t.from=r,s.owlErrorManager.append({pageComponent:"addr-add",action:"onLoad",extroInfo:{}}),a.prev=12,"edit"!==d){a.next=30;break}return a.next=16,b({data:{address_view_id:l}});case 16:x=a.sent,w=x.address_info,P=x.address_source,t.id=l,k=w.recipient_name,S=w.gender,y=w.address_name,T=w.house_number,D=w.phone,q=w.longitude,C=w.latitude,I=w.address_location,N=w.address_admin_list,j=w.phone_inter_code,t.address_admin_list=N,t.address_location=I,t.location={latitude:C,longitude:q},t.longitude=q,t.latitude=C,t.bind_type=P,t.metricsFMP({action:d,gender:t.validGender(S),inputName:k,name:k,address:y,inputHouse_number:T,house_number:T,inputPhone:D,phone:D,currPhonePrefix:j},{key:"fst"}),a.next=32;break;case 30:u.setNavigationBarTitle({title:"新增收货地址"}),t.metricsFMP({},{key:"fst"});case 32:c.eventBus.on("city:changed",(function(){t.setSearchData({city:t.data.locCity})})),t.loading(!1),a.next=39;break;case 36:a.prev=36,a.t0=a.catch(12),console.log("获取地址详情错误",a.t0);case 39:case"end":return a.stop()}}),n,null,[[12,36]])})))()},onUnload:function(){clearTimeout(this.to),this.dispatchUnsetAddrEdit()}}));(0,c.InitPage)(g(T,p),h);
},{isPage:true,isComponent:true,currentFile:'shangou2/package/addr-add/addr-add.js'});require("shangou2/package/addr-add/addr-add.js");