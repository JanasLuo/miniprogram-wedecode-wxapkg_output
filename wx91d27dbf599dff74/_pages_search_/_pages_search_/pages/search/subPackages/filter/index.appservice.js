$gwx29_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_44 || [];
function gz$gwx29_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-box'])
Z([3,'xlist'])
Z([3,'onFilterPanel'])
Z([[7],[3,'filters']])
Z([[7],[3,'service']])
Z([[7],[3,'source']])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'extendFields']])
Z([[7],[3,'idx']])
Z([[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'valueitem']],[3,'length']],[1,0]],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'selected']],[3,'length']],[1,0]]])
Z([3,'xlist_group--items'])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'selected']],[3,'length']],[1,2]])
Z([3,'j'])
Z([3,'jitem'])
Z([[6],[[7],[3,'item']],[3,'valueitem']])
Z([[7],[3,'j']])
Z([[2,'<'],[[7],[3,'j']],[1,9]])
Z([3,'onCheckValueItem'])
Z([a,[3,'xlist_items__info line1 '],[[12],[[7],[3,'getExtendFiledsLastStyle']],[[5],[[5],[[7],[3,'j']]],[[6],[[7],[3,'item']],[3,'valueitem']]]],[3,' '],[[12],[[7],[3,'getSelectedStyle']],[[5],[[5],[[5],[[5],[[6],[[7],[3,'item']],[3,'selected']]],[[7],[3,'jitem']]],[[7],[3,'j']]],[[6],[[6],[[7],[3,'item']],[3,'valueitem']],[3,'length']]]]])
Z(z[9])
Z(z[16])
Z([[2,'<'],[[7],[3,'j']],[1,8]])
Z([[2,'=='],[[7],[3,'j']],[1,8]])
Z([3,'onConfirm'])
Z([3,'btn_confirm'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,'search']],[[2,'!'],[[7],[3,'totalError']]]])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_44=true;
var x=['./pages/search/subPackages/filter/index.wxml','/common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_44_1()
var c2U=e_[x[0]].i
_ai(c2U,x[1],e_,x[0],1,1)
var h3U=_n('view')
_rz(z,h3U,'class',0,e,s,gg)
var o4U=_mz(z,'scroll-view',['scrollY',-1,'class',1],[],e,s,gg)
var c5U=_mz(z,'filter-panel',['bind:filterPanel',2,'filters',1,'service',2,'source',3],[],e,s,gg)
_(o4U,c5U)
var o6U=_v()
_(o4U,o6U)
var l7U=function(t9U,a8U,e0U,gg){
var oBV=_v()
_(e0U,oBV)
if(_oz(z,10,t9U,a8U,gg)){oBV.wxVkey=1
var xCV=_n('view')
_rz(z,xCV,'class',11,t9U,a8U,gg)
var oDV=_v()
_(xCV,oDV)
if(_oz(z,12,t9U,a8U,gg)){oDV.wxVkey=1
}
var fEV=_v()
_(xCV,fEV)
var cFV=function(oHV,hGV,cIV,gg){
var lKV=_v()
_(cIV,lKV)
if(_oz(z,17,oHV,hGV,gg)){lKV.wxVkey=1
var aLV=_mz(z,'view',['bindtap',18,'class',1,'data-item-index',2,'data-valueitem-index',3],[],oHV,hGV,gg)
var tMV=_v()
_(aLV,tMV)
if(_oz(z,22,oHV,hGV,gg)){tMV.wxVkey=1
}
var eNV=_v()
_(aLV,eNV)
if(_oz(z,23,oHV,hGV,gg)){eNV.wxVkey=1
}
tMV.wxXCkey=1
eNV.wxXCkey=1
_(lKV,aLV)
}
lKV.wxXCkey=1
return cIV
}
fEV.wxXCkey=2
_2z(z,15,cFV,t9U,a8U,gg,fEV,'jitem','j','{{j}}')
oDV.wxXCkey=1
_(oBV,xCV)
}
oBV.wxXCkey=1
return e0U
}
o6U.wxXCkey=2
_2z(z,8,l7U,e,s,gg,o6U,'item','idx','{{idx}}')
_(h3U,o4U)
var bOV=_mz(z,'view',['bindtap',24,'class',1],[],e,s,gg)
var oPV=_v()
_(bOV,oPV)
if(_oz(z,26,e,s,gg)){oPV.wxVkey=1
}
oPV.wxXCkey=1
_(h3U,bOV)
_(r,h3U)
var xQV=_v()
_(r,xQV)
var oRV=_oz(z,28,e,s,gg)
var fSV=_gd(x[0],oRV,e_,d_)
if(fSV){
var cTV=_1z(z,27,e,s,gg) || {}
var cur_globalf=gg.f
xQV.wxXCkey=3
fSV(cTV,cTV,xQV,gg)
gg.f=cur_globalf
}
else _w(oRV,x[0],114,14)
c2U.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/subPackages/filter/index.wxml'] = [$gwx29_XC_44, './pages/search/subPackages/filter/index.wxml'];else __wxAppCode__['pages/search/subPackages/filter/index.wxml'] = $gwx29_XC_44( './pages/search/subPackages/filter/index.wxml' );
	;__wxRoute = "pages/search/subPackages/filter/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/subPackages/filter/index.js";define("pages/search/subPackages/filter/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/page.js"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../libs/emitter.js")),i=require("../../path.js"),r=require("../../../../api/Ptag/Ptag_utils"),a=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t.default=e,t}(require("../../../../common/user_info.js")),s=require("../../components_old/filter_status_ptag.js"),n=require("../../list/managers/report.manager"),o=getApp(),d=i.Ptag;new e.JDPage({data:{virtual:[],service:[],price:{lower:"",upper:""},cate_id:"",cate_text:"",addressId:"",areaId:"",addressName:"",extendFields:[],priceIntervals:[],source:"default",total:0,totalError:!1},onLoad:function(e){var i=e.data,r=void 0===i?{}:i,a=e.service,s=e.price,n=e.catid,d=void 0===n?{}:n,c=e.extendFields,l=e.key,h=e.type,u=void 0===h?"":h,v=e.source,p=void 0===v?"default":v,f=e.virtual,g=void 0===f?[]:f,x=e.filter,m=void 0===x?{}:x,_=e.total,y=void 0===_?0:_,F=e.reportMap,I=void 0===F?{}:F;this.onConfirm=this.helper.throttle(this.onConfirm,1e3),this.onSelectAddress=this.helper.throttle(this.onSelectAddress,1e3),this.onNavtoExtend=this.helper.throttle(this.onNavtoExtend,1e3),this.onNavToCate=this.helper.throttle(this.onNavToCate,1e3),this.type=u,o.event.on("filter:cate",this.onCategoryChange.bind(this)),o.event.on("filter:extend",this.onExtendChange.bind(this)),this.emitter=new t.default,this._events={};var P=this.events;if(P)for(var w in P)this.on(w,this[P[w]]),this._events[w]=[],this._events[w].push(this[P[w]]);if(Object.keys(r).length){var b=this._formatIntervals(r.priceIntervals,s);this.setPrice(s),this.fData=r,this.service=a,this._preFilter=this.helper.deepExtend(m),this.setData({extendFields:r.extendFields,service:a,priceIntervals:b,filters:r.filter,key:l,source:p,total:y,virtual:g,type:u}),this.setCategory(d),c&&c.length>0&&this.setData({extendFields:c}),this.reportMap=I}else wx.navigateBack({delta:1})},onShow:function(){this._updateAddress()},onUnload:function(){for(var e in this._events){for(var t in this._events[e]){var i=this._events[e][t];this.emitter.off(e,i)}delete this._events[e]}o.event.off("updateCheckItemDetailAddr"),o.event.off("updateItemDetailAddr"),o.event.off("filter:extend")},emit:function(){var e;(e=this.emitter).emit.apply(e,arguments)},on:function(e,t){this.emitter.on(e,t)},onSelectAddress:function(e){var t=e.currentTarget.dataset,i=t.addressId,a=t.areaId;this.$goto("/pages/search/subPackages/address/address",{addressId:i,areaId:a}),r.PtagUtils.addPtag(d.SEARCH_FILTER_ADDRESS)},_updateAddress:function(){var e=a.getAddress();this.setData({addressId:e.addressId,areaId:e.areaId,addressName:e.addressName||(e.areaName||"").split("_").slice(0,4).filter(function(e){return e}).join("-")||""})},setPrice:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(e){var t=this._transofromPrice(e),i=t.lower,r=t.upper;this.setData({"price.upper":r,"price.lower":i})}else this.setData({price:{upper:"",lower:""}})},setCategory:function(e){var t=e.id,i=void 0===t?"":t,r=e.name,a=void 0===r?"":r,s=this.fData.category;if(i){if(!a){var n=!0,o=!1,d=void 0;try{e:for(var c,l=s[Symbol.iterator]();!(n=(c=l.next()).done);n=!0){var h=c.value;if(h.id==i){a=h.name;break}var u=!0,v=!1,p=void 0;try{for(var f,g=h.childs[Symbol.iterator]();!(u=(f=g.next()).done);u=!0){var x=f.value;if(x.id==i){a=x.name;break e}}}catch(e){v=!0,p=e}finally{try{!u&&g.return&&g.return()}finally{if(v)throw p}}}}catch(e){o=!0,d=e}finally{try{!n&&l.return&&l.return()}finally{if(o)throw d}}}this.setData({cate_id:i,cate_text:a}),this.updateExtend()}else this.setData({cate_id:"",cate_text:""})},getPriceResult:function(){var e=this.data.price||{},t=e.lower,i=e.upper;if(!t&&!i)return"";if(t&&i&&t>i){var r=[i,t];t=r[0],i=r[1],this.data.price.lower=t,this.data.price.upper=i}var a="";return i&&(a+="L"+i),t&&(a+="M"+t),a},onCategoryChange:function(e){this.setCategory(e);var t=this.data.extendFields;this.setData({extendFields:t})},onExtendChange:function(e){"search"==this.type&&this.updateExtend({extendFields:e}),this.setData({extendFields:e})},onNavToCate:function(e){if(s.FilterStatusPtag.reportServicePtag("分类",this.data.source,"btnNameList"),Array.isArray(this.fData.category)&&this.fData.category.length>0)return this.$goto("/pages/search/subPackages/category/category",{list:this.fData.category,id:this.data.cate_id});wx.showToast({icon:"none",title:"无更多分类可选"})},updateExtend:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=this.data,r=i.key,a=i.cate_id,s=i.cate_text,n=i.extendFields,o=i.virtual,d=this.getPriceResult(),c=Object.assign({extendFields:n,service:this.service,catid:{id:a,name:s},price:d,virtual:o},t);this.getSearchLinkage(r,c).then(function(i){var r=i.total,a={};if(t&&t.extendFields&&(a.extendFields=t.extendFields),void 0===r)return a.totalError=!0,e.setData(a);0===parseInt(r)&&wx.showToast({title:"抱歉，暂无合适结果，请适当缩少筛选项再尝试",icon:"none"}),a.total=r,e.setData(a)})},onCheckValueItem:function(e){var t=e.currentTarget.dataset,i=t.itemIndex,r=t.valueitemIndex,a=this.data.extendFields.concat(),s=a[i].valueitem,n=a[i].selected,o=s[r];if(0==n.length)n.push(s[r]);else{var d=n.findIndex(function(e){return e.valuename==o.valuename});-1==d?n.push(o):a[i].selected=n.slice(0,d).concat(n.slice(d+1,n.length))}a[i].selected.length>6&&(this.toast.show({icon:this.toast.ICON.WARNING,content:"最多可选6个"}),a[i].selected.pop()),this.onExtendChange(a)},onNavtoExtend:function(e){var t=e.currentTarget.dataset,i=t.title,r=t.list,a=t.index,s=t.type,n=this.data.extendFields;!n[a].isTap&&n[a].selected.length>0?(JSON.parse(JSON.stringify(n))[a].selected=[],this.$goto("/pages/search/subPackages/brand/brand",{list:n[a].valueitem,extendFields:n,index:a,type:s})):this.$goto("/pages/search/subPackages/brand/brand",{title:i,list:r,extendFields:n,index:a,type:s})},_transofromPrice:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(!e)return{};var t=/(L(\d+))?(M(\d+))?/,i=void 0,r=void 0,a=e.match(t);return void 0!==a[2]&&(i=Number(a[2])),void 0!==a[4]&&(r=Number(a[4])),r<=0&&(r=null),{lower:r,upper:i}},_formatIntervals:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";if(!Array.isArray(e))return[];var i=this._transofromPrice(t),r=i.lower,a=i.upper,s=e.filter(function(e){return!(e.start<=0)&&(0!=e.percent&&(e.active=!1,e))}).splice(0,3),n=s.findIndex(function(e){return e.start==r&&e.end==a});return n>=0&&s[n]&&(s[n].active=!0),s},onTapInterval:function(e){var t=e.detail,i=t.price,r=t.intervals;this.setData({price:i,priceIntervals:r}),"search"==this.type&&this.updateExtend({price:this.getPriceResult(i)})},onInputPrice:function(e){var t=e.detail,i=t.price,r=void 0===i?{}:i,a=t.intervals;r.upper||0===r.upper||(r.upper=""),r.lower||0===r.lower||(r.lower=""),this.setData({price:r,priceIntervals:a}),this.updateExtend()},onFilterPanel:function(e){var t=e.detail.service;this.service=t,"search"==this.type&&this.updateExtend({service:t})},triggerFilter:function(){var e=this.data,t=e.cate_id,i=e.cate_text,r=e.extendFields,a=e.virtual,s=this.service,n=this.getPriceResult(),o={service:s||[],catid:{id:t,name:i},extendFields:r,price:n,virtual:a};this.$pages=getCurrentPages(),this.$pages.length>1&&(this.$prev=this.$pages[this.$pages.length-2]);try{this.$prev.emitter.emit("search:filter",o,!1,!0,this._preFilter)}catch(e){console.error(e)}},onConfirm:function(e){this.triggerFilter(),wx.navigateBack({delta:1}),s.FilterStatusPtag.reportServicePtag("确定",this.data.source,"btnNameList"),(0,n.reportClick)(this.reportMap.confirm)},onReset:function(){var e=this;if("search"==this.type){var t=this.data,i=t.key,r=t.priceIntervals.map(function(e){return e.active=!1,e});this.service=[];var a={service:[],catid:{id:"",name:""},extendFields:[],price:{upper:"",lower:""}};this.getSearchLinkage(i,a).then(function(t){var i=t.comonList,a=t.cid2List,s=t.total;e.fData.category=a,i.forEach(function(e){"品牌"==e.expandsortname&&(e.valueitem=e.valueitem.slice(0,100))}),e.setData({total:s,service:[],price:{upper:"",lower:""},cate_id:"",cate_text:"",extendFields:i.filter(function(e){return e}).slice(0,10),priceIntervals:r})})}else{var o=this.data.extendFields;o.forEach(function(e){e.selected=[]}),this.service=[],this.setData({service:[],price:{upper:"",lower:""},cate_id:"",cate_text:"",brand_list:[],size_list:[],color_list:[],brand_text:"",size_text:"",color_text:"",extendFields:o})}s.FilterStatusPtag.reportServicePtag("重置",this.data.source,"btnNameList"),(0,n.reportClick)(this.reportMap.reset)},getSearchLinkage:function(e,t){return new Promise(function(r,a){i.searchResult.getSearchLinkage(e,t,function(e,t){return e?a(e):r(t)})})}});
},{isPage:true,isComponent:true,currentFile:'pages/search/subPackages/filter/index.js'});require("pages/search/subPackages/filter/index.js");