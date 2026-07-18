$gwx78_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_56 || [];
function gz$gwx78_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'selectionList']],[3,'length']])
Z([3,'selectionUnit'])
Z([[7],[3,'selectionList']])
Z([[7],[3,'selectionUnit']])
Z([3,'mgeBtnClick'])
Z([3,'updateTags'])
Z(z[3])
Z([[7],[3,'index']])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_56=true;
var x=['./ticket/components/native-com/weak-deal/components/deal-selection/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_56_1()
var oBP=_v()
_(r,oBP)
if(_oz(z,0,e,s,gg)){oBP.wxVkey=1
var lCP=_v()
_(oBP,lCP)
var aDP=function(eFP,tEP,bGP,gg){
var xIP=_mz(z,'select-unit',['bind:mgeBtnClick',4,'bind:updateTags',1,'selectionUnit',2,'selectionUnitIndex',3],[],eFP,tEP,gg)
_(bGP,xIP)
return bGP
}
lCP.wxXCkey=4
_2z(z,2,aDP,e,s,gg,lCP,'selectionUnit','index','{{ selectionUnit }}')
}
oBP.wxXCkey=1
oBP.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/components/native-com/weak-deal/components/deal-selection/index.wxml'] = [$gwx78_XC_56, './ticket/components/native-com/weak-deal/components/deal-selection/index.wxml'];else __wxAppCode__['ticket/components/native-com/weak-deal/components/deal-selection/index.wxml'] = $gwx78_XC_56( './ticket/components/native-com/weak-deal/components/deal-selection/index.wxml' );
	;__wxRoute = "ticket/components/native-com/weak-deal/components/deal-selection/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/components/native-com/weak-deal/components/deal-selection/index.js";define("ticket/components/native-com/weak-deal/components/deal-selection/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(){return(t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var s=arguments[e];for(var i in s)Object.prototype.hasOwnProperty.call(s,i)&&(t[i]=s[i])}return t}).apply(this,arguments)}require("../../../../../../@babel/runtime/helpers/Arrayincludes"),Component({properties:{spuSelectionResult:{type:Object,default:{},observer:function(t){var e=t.siftUnitVOList,s=t.spuId2tagIds,i=void 0===s?{}:s,a=t.tagId2SpuIds,l=void 0===a?{}:a;e&&e.length&&(this.setData({selectionList:e}),this.spuId2tagIds=i,this.tagId2SpuIds=l,this.allSpuIds=this.getAllIds(i,"spuId"),this.allTagIds=this.getAllIds(l,"tagId"),this.initTagUnitSelection(e),this.initSelectionList(e))}}},data:{selectionList:[]},allSpuIds:[],allTagIds:[],spuId2tagIds:{},tagId2SpuIds:{},allSelectedTags:{},allSelectedTagIds:[],methods:{getAllIds:function(t,e){void 0===t&&(t={}),void 0===e&&(e="");var s=[];for(var i in t)s.push(i);return s},initTagUnitSelection:function(e){var s=this;void 0===e&&(e=[]),this.allSelectedTagIds=[],e.forEach((function(e,i){var a;s.allSelectedTags=t({},s.allSelectedTags,((a={})[i]=[],a)),e.siftTagVOList&&e.siftTagVOList.length&&e.siftTagVOList.forEach((function(t){1===t.selectStatus&&(s.allSelectedTags[i].push(t.tagId),s.allSelectedTagIds.push(t.tagId))}))}))},initSelectionList:function(t){void 0===t&&(t=[]);for(var e=0;e<t.length;e++)this.updateBelowSelections(t,e);this.setData({selectionList:t})},updateTags:function(t){var e=t&&t.detail||{},s=e.tagUnit,i=void 0===s?{}:s,a=e.selectionUnitIndex,l=this.data.selectionList;this.updateSelfSelections(l,i,a),this.initSelectionList(l),this.initTagUnitSelection(l);var n=this.getIntersectedSpuIds(this.tagId2SpuIds,this.allSelectedTagIds);this.initSelectionList(l),this.updateWeak(this.allSelectedTagIds,n)},mgeBtnClick:function(t){this.triggerEvent("mgeBtnClick",t&&t.detail)},updateTagStatus:function(t,e,s){var i=this;if(void 0===t&&(t=[]),void 0===e&&(e={}),!t||!t.length)return[];this.allSelectedTags[s]=[],t.forEach((function(t){t.tagId===e.tagId&&0===e.selectStatus?t.selectStatus=1:2!==t.selectStatus&&(t.selectStatus=0),1===t.selectStatus&&i.allSelectedTags[s].push(t.tagId)}))},updateMultiTagStatus:function(t,e,s){var i=this;if(void 0===t&&(t=[]),void 0===e&&(e={}),!t||!t.length)return[];this.allSelectedTags[s]=[],t.forEach((function(t){t.tagId===e.tagId&&2!==e.selectStatus&&(t.selectStatus=1===t.selectStatus?0:1),1===t.selectStatus&&i.allSelectedTags[s].push(t.tagId)}))},updateSelfSelections:function(t,e,s){for(var i in void 0===t&&(t=[]),void 0===e&&(e={}),t[s]&&!t[s].multiChoice&&this.updateTagStatus(t[s].siftTagVOList,e,s),t[s]&&t[s].multiChoice&&this.updateMultiTagStatus(t[s].siftTagVOList,e,s),this.allSelectedTagIds=[],this.allSelectedTags)this.allSelectedTagIds=this.allSelectedTagIds.concat(this.allSelectedTags[i])},updateBelowSelections:function(t,e){var s=this;void 0===t&&(t=[]);for(var i=[],a=t[e]&&t[e].multiChoice?e:e-1,l=0;l<=a;l++)i=i.concat(this.allSelectedTags[l]);var n=this.getIntersectedSpuIds(this.tagId2SpuIds,i),d=[];n.forEach((function(t){d=d.concat(s.spuId2tagIds[t])}));for(var u=e;u<t.length;u++)t[u]&&t[u].siftTagVOList&&t[u].siftTagVOList.length&&t[u].siftTagVOList.forEach((function(t){d.includes(t.tagId)?t.selectStatus=1===t.selectStatus?1:0:t.selectStatus=2}))},getIntersectedSpuIds:function(t,e){void 0===t&&(t={}),void 0===e&&(e=[]);var s=[];return e.forEach((function(e){s.push(t[e])})),s.length?s.reduce((function(t,e){return t.filter((function(t){return e.includes(t)}))})):this.allSpuIds},updateWeak:function(t,e){void 0===t&&(t=[]),void 0===e&&(e=[]);var s="";for(var i in e){var a=e[i],l=this.spuId2tagIds[a]||[];if(this.equalArrays(l,t)){s=a;break}}var n=this.data,d=n.spuSelectionResult,u=n.selectionList;d.siftUnitVOList=[].concat(u),this.triggerEvent("updateWeak",{uniqSpuId:s,spuSelectionResult:d})},equalArrays:function(t,e){return void 0===t&&(t=[]),void 0===e&&(e=[]),t.length===e.length&&!Boolean(t.some((function(t){return!e.includes(t)})))}}});
},{isPage:false,isComponent:true,currentFile:'ticket/components/native-com/weak-deal/components/deal-selection/index.js'});require("ticket/components/native-com/weak-deal/components/deal-selection/index.js");