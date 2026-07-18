$gwx63_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_6 || [];
function gz$gwx63_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'options']],[3,'show']])
Z([3,'noscroll'])
Z([a,[3,'popup quick-clear '],[[2,'?:'],[[7],[3,'showAnim']],[1,'show'],[1,'']],[3,' '],[[2,'?:'],[[2,'||'],[[7],[3,'loading']],[[7],[3,'hasError']]],[1,'loading'],[1,'']],[3,' ']])
Z([a,[3,'popup__wrap '],[[2,'?:'],[[7],[3,'isTabCartPage']],[1,'for_tab_index'],[1,'']]])
Z([3,'popup__body'])
Z([[7],[3,'hasError']])
Z([[7],[3,'groups']])
Z([3,'key'])
Z([3,'product'])
Z([[6],[[7],[3,'item']],[3,'products']])
Z([3,'id'])
Z([3,'select'])
Z([3,'good'])
Z([[6],[[7],[3,'product']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'key']])
Z([[2,'!'],[[2,'!'],[[6],[[6],[[7],[3,'selections']],[[6],[[7],[3,'item']],[3,'key']]],[[6],[[7],[3,'product']],[3,'id']]]]])
Z([[2,'=='],[[6],[[7],[3,'product']],[3,'itemType']],[1,4]])
Z([[2,'!'],[[7],[3,'hasError']]])
Z([[6],[[7],[3,'globalConfig']],[3,'moveToFavorites']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_6=true;
var x=['./pages/cart_subpackage/quick-clear/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_6_1()
var eTB=_v()
_(r,eTB)
if(_oz(z,0,e,s,gg)){eTB.wxVkey=1
var bUB=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var oVB=_n('view')
_rz(z,oVB,'class',3,e,s,gg)
var oXB=_mz(z,'scroll-view',['scrollY',-1,'class',4],[],e,s,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,5,e,s,gg)){fYB.wxVkey=1
}
else{fYB.wxVkey=2
var cZB=_v()
_(fYB,cZB)
var h1B=function(c3B,o2B,o4B,gg){
var a6B=_v()
_(o4B,a6B)
var t7B=function(b9B,e8B,o0B,gg){
var oBC=_mz(z,'view',['bind:tap',11,'class',1,'data-id',2,'data-key',3,'data-selected',4],[],b9B,e8B,gg)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,16,b9B,e8B,gg)){fCC.wxVkey=1
}
fCC.wxXCkey=1
_(o0B,oBC)
return o0B
}
a6B.wxXCkey=2
_2z(z,9,t7B,c3B,o2B,gg,a6B,'product','index','id')
return o4B
}
cZB.wxXCkey=2
_2z(z,6,h1B,e,s,gg,cZB,'item','index','key')
}
fYB.wxXCkey=1
_(oVB,oXB)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,17,e,s,gg)){xWB.wxVkey=1
var cDC=_v()
_(xWB,cDC)
if(_oz(z,18,e,s,gg)){cDC.wxVkey=1
}
cDC.wxXCkey=1
}
xWB.wxXCkey=1
_(bUB,oVB)
_(eTB,bUB)
}
eTB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cart_subpackage/quick-clear/index.wxml'] = [$gwx63_XC_6, './pages/cart_subpackage/quick-clear/index.wxml'];else __wxAppCode__['pages/cart_subpackage/quick-clear/index.wxml'] = $gwx63_XC_6( './pages/cart_subpackage/quick-clear/index.wxml' );
	;__wxRoute = "pages/cart_subpackage/quick-clear/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cart_subpackage/quick-clear/index.js";define("pages/cart_subpackage/quick-clear/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var o in a)Object.prototype.hasOwnProperty.call(a,o)&&(t[o]=a[o])}return t},e=require("../../../bases/component.js"),a=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../behaviors/attributes.js")),o=require("../../../api/Ptag/report_manager.js"),s=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e.default=t,e}(require("./api.js")),n=new(require("@base/logger").Logger)("购物车-快速清理"),r=!1;new e.JDComponent({behaviors:[a.default],properties:{options:{type:Object,observer:"onShow"},globalConfig:{type:Object,value:{}},editable:{type:Boolean,value:!1}},data:{loading:!0,hasError:!1,selections:{},groups:[],headerText:"",selectedNum:0,removedCnt:0,showAnim:!1,isTabCartPage:!1},attached:function(){var t=getCurrentPages()||[],e=t.length?t.pop().route:"";this.data.isTabCartPage="pages/cart/cart/index"===e,console.log("分包异步快速清理购物车")},methods:{onShow:function(t){t=t||{show:!1},this.apiParam=Object.assign({pingouchannel:0},t.apiParam||{}),t.show?this.load():this.setData({loading:0,showAnim:!1})},load:function(){var e=this;this.setData({loading:1,showAnim:!0}),s.loadData(this.apiParam).then(function(a){var o=a.clearcart,n=a.currentCount,r=a.maxCount,i=a.fullStatusDesc,u=t({},o,{currentCount:n,maxCount:r});e.data.groups=s.groupBy(u),e.data.groups.forEach(function(t){e.data.selections[t.key]={}}),e.setData(Object.assign(e.data,{hasError:0,loading:0,headerText:i||e.data.groups.header})),e.exposureReport()}).catch(function(t){n.error(t),e.setData({loading:0,hasError:1}),t&&13==t.errId&&e.close({})})},exposureReport:function(){var t={noStock:"7014.29.15",oneYear:"7014.29.17",halfYear:"7014.29.19",oneMonth:"7014.29.21",inAMonth:"7014.29.22"};this.data.groups.map(function(t){return t.key}).forEach(function(e){var a=t[e];o.ReportManager.addPtagExposure(a)})},getSelections:function(t){var e=0,a=0,s=[],n={noStock:"7014.29.14",oneYear:"7014.29.16",halfYear:"7014.29.18",oneMonth:"7014.29.20",inAMonth:"7014.29.23"};return Object.values(this.data.selections).forEach(function(t){Object.entries(t).forEach(function(t){var e=t[0];t[1]&&(s.push(e),a++)})}),t&&(e=Object.values(this.data.selections[t]).filter(function(t){return t}).length)&&n[t]&&o.ReportManager.addPtagExposure(n[t]),{groupLen:e,groupsLen:a,skus:s}},selectAll:function(t){var e=t.currentTarget.dataset,a=e.selected,o=e.key,s=this.data.groups.find(function(t){return t.key===o}),n=this.data.groups.findIndex(function(t){return t.key===o}),r=this.data.selections[o],i=[],u={};s.products.forEach(function(t){r[t.id]=!a}),u["selections."+o]=r,i=this.getSelections(o),u["groups["+n+"].selections"]=i.groupLen,u.selectedNum=i.groupsLen,u["groups["+n+"].selected"]=!a,this.setData(u)},select:function(t){var e=t.currentTarget.dataset,a=e.selected,o=e.id,s=e.key,n=this.data.groups.find(function(t){return t.key===s}),r=this.data.groups.findIndex(function(t){return t.key===s}),i={},u=[];this.data.selections[s][o]=!a,i["selections."+s+"."+o]=!a,u=this.getSelections(s),i["groups["+r+"].selections"]=u.groupLen,i.selectedNum=u.groupsLen,i["groups["+r+"].selected"]=u.groupLen==n.totalNum,this.setData(i)},close:function(t){Object.assign(t,{needRefresh:r,removedCount:this.data.removedCnt}),this.triggerEvent("close",t),this.setData({groups:[],hasError:0,loading:0,showAnim:!1,selectedNum:0,headerText:""}),r=!1,this.data.removedCnt=0},clearSelections:function(){var t={headerText:"",selectedNum:0};this.getSelections().skus.forEach(function(e){var a=s.findById(e);a&&(t["groups."+a.groupName+"."+a.skuId]=!1)}),this.setData(t)},refresh:function(){this.setData({loading:1,hasError:0}),this.load()},removeSelections:function(t){var e=this,a=this.getSelections().skus,n=[];if(!a.length)return this.toast.show({icon:this.toast.ICON.WARNING,content:"请选择要删除的商品"});o.ReportManager.addPtagExposure("7014.29.24"),n=s.getRemoveParamsBySkus(a),this.setData({loading:1}),s.remove(n,this.apiParam).then(function(n){e.data.groups=s.groupBy(n),e.data.selections={},e.data.groups.forEach(function(t){e.data.selections[t.key]={}}),r=!0,e.toast.show({icon:e.toast.ICON.SUCCESS,content:0===e.data.groups.totalNum?"删除成功":"删除成功，可继续清理"}),o.ReportManager.addPtagExposure("7014.29.27"),0===e.data.groups.totalNum?(e.close(Object.assign(t,{clearAll:!0})),e.setData({groups:[],hasError:0,loading:0,selectedNum:0})):(e.data.removedCnt+=a.length,e.setData(Object.assign(e.data,{hasError:0,loading:0,selectedNum:0,headerText:"已清理"+e.data.removedCnt+"件商品，可继续清理"})))}).catch(function(t){e.setData({loading:0}),e.toast.show({icon:e.toast.ICON.WARNING,content:"删除失败，请稍后再试"})})},add2Favorite:function(t){var e=this,a=this.getSelections().skus;if(!a.length)return this.toast.show({icon:this.toast.ICON.WARNING,content:"请选择要收藏的商品"});var i=s.getRemoveParamsBySkus(a),u=[];if(a.forEach(function(t){var e=s.findById(t);s.getSkusFromRawData(e).forEach(function(t){u.push({itemId:t})})}),u.length>40)return this.toast.show({icon:this.toast.ICON.WARNING,content:"一次收藏不能超过 40 个商品哦"});o.ReportManager.addPtagExposure("7014.29.25"),this.setData({loading:1}),s.add2Favorite(u,i,this.apiParam,this.data.editable).then(function(n){e.data.groups=s.groupBy(n),e.data.selections={},e.data.groups.forEach(function(t){e.data.selections[t.key]={}}),r=!0,0!==e.data.groups.totalNum&&e.toast.show({icon:e.toast.ICON.SUCCESS,content:0===e.data.groups.totalNum?"移入收藏成功":"移入收藏成功，可继续清理"}),o.ReportManager.addPtagExposure("7014.29.26"),0===e.data.groups.totalNum?(e.close(Object.assign(t,{clearAll:!0})),e.setData({groups:[],hasError:0,loading:0,selectedNum:0})):(e.data.removedCnt+=a.length,e.setData(Object.assign(e.data,{hasError:0,loading:0,selectedNum:0,headerText:"已清理"+e.data.removedCnt+"件商品，可继续清理"})))}).catch(function(t){n.error(t),e.setData({loading:0}),e.toast.show({icon:e.toast.ICON.WARNING,content:"收藏失败，请稍后再试"})})},noscroll:function(){}}});
},{isPage:false,isComponent:true,currentFile:'pages/cart_subpackage/quick-clear/index.js'});require("pages/cart_subpackage/quick-clear/index.js");