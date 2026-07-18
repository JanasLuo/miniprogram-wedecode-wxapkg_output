$gwx39_XC_116=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_116 || [];
function gz$gwx39_XC_116_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_116_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_116_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_116_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'recycler-view'])
Z([a,[3,'height:'],[[7],[3,'containerLength']],[3,'rpx;']])
Z([[7],[3,'currentItems']])
Z([3,'recyclerKey'])
Z([3,'handleRecyclableInject'])
Z([3,'handleRecyclableRegister'])
Z([[6],[[7],[3,'item']],[3,'recyclerKey']])
Z([3,'handleProxyEvent'])
Z([3,'recycler-view-item'])
Z([[6],[[6],[[7],[3,'item']],[3,'origin']],[3,'context']])
Z([[6],[[6],[[7],[3,'item']],[3,'origin']],[3,'index']])
Z([[6],[[6],[[7],[3,'item']],[3,'origin']],[3,'data']])
Z([[7],[3,'itemProxyProps']])
Z([a,[3,'transform: translate('],[[6],[[6],[[7],[3,'item']],[3,'origin']],[3,'left']],[3,'rpx,'],[[6],[[6],[[7],[3,'item']],[3,'origin']],[3,'offset']],[3,'rpx); width: '],[[6],[[6],[[7],[3,'item']],[3,'origin']],[3,'width']],[3,'rpx;z-index: 1;']])
Z([[6],[[6],[[7],[3,'item']],[3,'origin']],[3,'type']])
Z([[7],[3,'regions']])
Z([3,'index'])
Z([3,'placeholder'])
Z([[6],[[7],[3,'item']],[3,'placeholders']])
Z(z[16])
Z(z[8])
Z([a,[3,'display:flex;transform:translate('],[[6],[[7],[3,'placeholder']],[3,'left']],[3,'rpx, '],[[6],[[7],[3,'placeholder']],[3,'offset']],z[13][5],[[6],[[7],[3,'placeholder']],[3,'width']],[3,'rpx; height:'],[[6],[[7],[3,'placeholder']],[3,'height']],[3,'rpx']])
Z([[6],[[7],[3,'placeholder']],[3,'type']])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_116_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_116_1
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_116=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_116=true;
var x=['./youxuan-sub-4/e46b.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_116_1()
var tSOB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var eTOB=_v()
_(tSOB,eTOB)
var bUOB=function(xWOB,oVOB,oXOB,gg){
var cZOB=_mz(z,'dhhe',['bind:inject',4,'bind:register',1,'data-recycler-key',2],[],xWOB,oVOB,gg)
var h1OB=_mz(z,'ebea',['bind:proxyevent',7,'class',1,'context',2,'index',3,'item',4,'proxyProps',5,'style',6,'type',7],[],xWOB,oVOB,gg)
_(cZOB,h1OB)
_(oXOB,cZOB)
return oXOB
}
eTOB.wxXCkey=4
_2z(z,2,bUOB,e,s,gg,eTOB,'item','index','recyclerKey')
var o2OB=_v()
_(tSOB,o2OB)
var c3OB=function(l5OB,o4OB,a6OB,gg){
var e8OB=_v()
_(a6OB,e8OB)
var b9OB=function(xAPB,o0OB,oBPB,gg){
var cDPB=_mz(z,'bjfe',['class',20,'style',1,'type',2],[],xAPB,o0OB,gg)
_(oBPB,cDPB)
return oBPB
}
e8OB.wxXCkey=4
_2z(z,18,b9OB,l5OB,o4OB,gg,e8OB,'placeholder','index','index')
return a6OB
}
o2OB.wxXCkey=4
_2z(z,15,c3OB,e,s,gg,o2OB,'item','index','index')
_(r,tSOB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_116";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_116();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-4/e46b.wxml'] = [$gwx39_XC_116, './youxuan-sub-4/e46b.wxml'];else __wxAppCode__['youxuan-sub-4/e46b.wxml'] = $gwx39_XC_116( './youxuan-sub-4/e46b.wxml' );
	;__wxRoute = "youxuan-sub-4/e46b";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-4/e46b.js";define("youxuan-sub-4/e46b.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../@babel/runtime/helpers/Arrayincludes");var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,a=e().yx_req("./1838.js"),i=a(e().yx_req("./fb52.js")),r=a(e().yx_req("./5e9d.js")),n=a(e().yx_req("./8e21.js")),o=e().yx_req("./2ed2.js"),s=e().yx_req("./422a.js");e().yx_req("./b8a1.js")(t)({properties:{itemLayout:{type:Object,required:!0},itemContext:{type:Object,required:!1},itemKey:{type:Object,required:!1},itemProxyProps:{type:Object,required:!1},lowerThreshold:{type:Number,value:1200},containerOffset:{type:Object,required:!0},renderAheadOffset:{type:Number,value:1200},horizontal:{type:Boolean,value:!0},initData:{type:Array,required:!0,observer:function(e){try{this.reset(e),this.renderItem(e)}catch(e){o.log.error("recycler-list initData error: "+e.message)}}}},data:{route:"",currentItems:[],regions:[],containerLength:0,items:[],itemPoolMaxKey:0,waitingData:!1,waitingTimer:void 0,batchUpdating:!1,states:new Map,recyclables:new Map,customMetricsMaxKey:0},lifetimes:{created:function(){this.data.states=new Map,this.data.recyclables=new Map},ready:function(){var t,a;this.data.route=(null==(t=e())||null==(a=t.page())?void 0:a.route)||""}},methods:{reportCustomMetrics:function(t,a,i,r){if(i>0){var n,o,u,l=this.data.itemPoolMaxKey>this.data.customMetricsMaxKey;l&&t===s.YXReportTarget.RECYClE_LIST_SINGLE&&(this.data.customMetricsMaxKey=this.data.itemPoolMaxKey),null==(n=e())||null==(o=n.$cat)||o.reportCustomMetrics(t,a,{wxAppVersion:e().$version||"none",pageUrl:(null==(u=this.data)?void 0:u.route)||"",type:"2.0",length:i,isReuse:!l,firstPage:!r})}},reset:function(e){var t=this;this.data.containerLength=0,this.data.regions=[],this.data.items=[],this.data.itemPoolMaxKey=0;var a=this.data.currentItems||[];e&&e.length&&a.length&&e.forEach((function(e,i){var r=a[i];if(r){var n=r.recyclerKey,o=r.origin.key;t.resetChildrenState(n,o)}}))},appendData:function(e,t){try{if(e&&e.length){var a=this.data.items.length;this.renderItem(e,t,a)}}catch(e){o.log.error("recycler-list appendData error: "+e.message)}return this},convertStringToArrayIndex:function(e){return e.replace(/\.(\d+)/g,"[$1]")},partialUpdate:function(e,t,a){var i,r=this;void 0===t&&(t=function(){}),void 0===a&&(a=!1);var s={};return e.forEach((function(e){var t,a=e.index,i=e.key,n=e.value;try{t=r.data.items[a].data,i.split(".").forEach((function(e,a,i){a<i.length-1?t=t[e]:t[e]=n}))}catch(e){o.log.error("recycler-list partialUpdate error: "+e.message)}var u=r.data.currentItems.findIndex((function(e){var t,i;return(null==e||null==(t=e.origin)?void 0:t.key)===(null==(i=r.data.items[a])?void 0:i.key)}));if(u>=0){var l=r.convertStringToArrayIndex(i);s["currentItems["+u+"].origin.data."+l]=n}})),a&&"number"==typeof(null==e||null==(i=e[0])?void 0:i.index)&&e[0].index>=0&&(s=(0,n.default)({},s,this.getLayoutChange(e[0].index))),this.setData(s,(function(){"function"==typeof t&&t()})),this},getLayoutChange:function(e){var t=this,a=this.data,n=a.currentItems,o=a.regions,s=void 0===o?[]:o,u=this.data.items.map((function(e){return e.data})),l=e,d={},c=new Map;return s.forEach((function(e,a){var o=(0,r.default)(e.indexes,2),s=o[0],h=o[1],f=[0];if(l<h){0!==s&&(f=t.getItemLength(s));var y=t.getDataWithLayout(f,u.slice(s,h),s||0),g=(0,r.default)(y,2),v=g[0],m=g[1];v.forEach((function(e,a){t.data.items[s+a]=e;var i=(e.data||{}).recyclerFlag,r=!0,o=c.get(e.key)||0;n.forEach((function(t,a){if(r&&!(a<o)){var n=((null==t?void 0:t.origin)||{}).key;e.key===n&&(d["currentItems["+a+"].origin.index"]=e.index,d["currentItems["+a+"].origin.left"]=e.left,d["currentItems["+a+"].origin.offset"]=e.offset,d["currentItems["+a+"].origin.column"]=e.column,d["currentItems["+a+"].origin.width"]=e.width,i&&(d["currentItems["+a+"].origin.data"]=e.data),r=!1,c.set(n,a+1))}}))}));var p="regions["+a+"]";d[p+".offset"]=f.length&&Math.max.apply(Math,(0,i.default)(f))||0,d[p+".height"]=m,d[p+".indexes"]=[s,h],d.containerLength=m+(f.length&&Math.max.apply(Math,(0,i.default)(f))||0)}})),d},spliceData:function(e,t,a,n){var o=this;a.forEach((function(e){e.recyclerFlag=1}));var s=this.data.items.map((function(e){return e.data})),u={},l=this.data,d=l.currentItems,c=l.regions,h=void 0===c?[]:c,f=e,y=a.length,g=[];s.splice.apply(s,[f,t].concat((0,i.default)(a)));var v=h[h.length-1],m=(0,r.default)(v.indexes,2),p=m[0],x=m[1];v.indexes=t>0?[p,x-t+a.length]:[p,x+y];var b=new Map;return h.forEach((function(e,t){var a=(0,r.default)(e.indexes,2),n=a[0],l=a[1],c=[0];if(f<l){0!==n&&(c=o.getItemLength(n));var h=o.getDataWithLayout(c,s.slice(n,l),n||0),y=(0,r.default)(h,2),v=y[0],m=y[1];v.forEach((function(e,t){o.data.items[n+t]=e;var a=(e.data||{}).recyclerFlag,i=!0,r=b.get(e.key)||0;d.forEach((function(t,n){if(i&&!(n<r)){var o=((null==t?void 0:t.origin)||{}).key;e.key===o&&(u["currentItems["+n+"].origin.index"]=e.index,u["currentItems["+n+"].origin.left"]=e.left,u["currentItems["+n+"].origin.offset"]=e.offset,u["currentItems["+n+"].origin.column"]=e.column,u["currentItems["+n+"].origin.width"]=e.width,a&&(u["currentItems["+n+"].origin.data"]=e.data),i=!1,b.set(o,n+1))}})),a&&i&&g.push(e)}));var p="regions["+t+"]";u[p+".offset"]=c.length&&Math.max.apply(Math,(0,i.default)(c))||0,u[p+".height"]=m,u[p+".indexes"]=[n,l],u.containerLength=m+(c.length&&Math.max.apply(Math,(0,i.default)(c))||0)}})),g.forEach((function(e,t){a[t].recyclerFlag=0,e.data.recyclerFlag=0;var i=o.data.itemPoolMaxKey+1;o.data.itemPoolMaxKey=i,u["currentItems["+(d.length+t)+"]"]={visible:!0,recyclerKey:i,origin:e}})),this.setData(u,(function(){"function"==typeof n&&n()})),this},renderItem:function(e,t,a){var n=this;void 0===t&&(t=function(){});var o=void 0!==a,s=[0];o&&(s=this.getItemLength(a));var u=this.getDataWithLayout(s,e,a||0),l=(0,r.default)(u,2),d=l[0],c=l[1],h="regions["+this.data.regions.length+"]",f={containerLength:c+(s.length&&Math.max.apply(Math,(0,i.default)(s))||0)},y=[];o?(f[h]={visible:!0,indexes:[a||0,(a||0)+e.length],offset:s.length&&Math.max.apply(Math,(0,i.default)(s))||0,height:c,placeholders:[]},d.forEach((function(e,t){n.data.items[a+t]=e;var i=n.reuseItem(e.type,e.key),r=i.recyclerKey,o=i.position,s=i.syncState;s&&y.push(s),f[h].placeholders.push({index:e.index,type:e.type,offset:e.offset,left:e.left,height:e.height,width:e.width}),f["currentItems["+o+"]"]={visible:!0,recyclerKey:r,origin:e}}))):(this.data.items=d,f.currentItems=d.map((function(e){var t=n.reuseItem(e.type,e.key),a=t.recyclerKey,i=t.syncState;return i&&y.push(i),{visible:!0,recyclerKey:a,origin:e}})),f.regions=[{visible:!0,indexes:[a||0,(a||0)+e.length],offset:s.length&&Math.max.apply(Math,(0,i.default)(s))||0,height:c,placeholders:f.currentItems.map((function(e){var t,a,i,r,n,o;return{index:null==e||null==(t=e.origin)?void 0:t.index,type:null==e||null==(a=e.origin)?void 0:a.type,offset:null==e||null==(i=e.origin)?void 0:i.offset,left:null==e||null==(r=e.origin)?void 0:r.left,height:null==e||null==(n=e.origin)?void 0:n.height,width:null==e||null==(o=e.origin)?void 0:o.width}}))}]),this.data.waitingData=!1,clearTimeout(this.data.waitingTimer),Date.now(),this.setData(f,(function(){n.observerItems(),t(),Date.now()})),y.forEach((function(e){return e()}))},reuseItem:function(e,t,a,i,r){var n,o=this;if(void 0===r&&(r=[]),i){var s=this.data.currentItems.findIndex((function(e){var i,r;return(null==e||null==(i=e.origin)?void 0:i.offset)===a&&(null==e||null==(r=e.origin)?void 0:r.key)===t}));if(s>-1){var u,l=this.data.currentItems[s],d=l.visible;return l.visible||(l.visible=!0,u=function(){return o.recoveryChildrenState(l.recyclerKey,t)}),{recyclerKey:l.recyclerKey,position:s,existed:d,syncState:u}}}var c=(null==(n=this.data)?void 0:n.regions)||[],h=this.data.currentItems.findIndex((function(t){var a;return!r.includes(null==t?void 0:t.origin.key)&&(null==t||null==(a=t.origin)?void 0:a.type)===e&&!t.visible&&c.length>1}));if(h>-1){var f,y=this.data.currentItems[h];return y.visible||(y.visible=!0,f=function(){return o.recoveryChildrenState(y.recyclerKey,t)}),{recyclerKey:y.recyclerKey,position:h,existed:!1,syncState:f}}var g=this.data.itemPoolMaxKey+1,v=this.data.itemPoolMaxKey;return this.data.itemPoolMaxKey=g,{recyclerKey:g,position:v,existed:!1,syncState:function(){return o.recoveryChildrenState(g,t)}}},releaseItem:function(e){var t=this,a=this.data.currentItems[e];if(a&&!0===a.visible)return a.visible=!1,function(){return t.resetChildrenState(a.recyclerKey,null==a?void 0:a.origin.key)}},getItemLength:function(e){var t,a,i=1,r=[],n=null==(t=this.data)||null==(a=t.itemLayout)?void 0:a.type;if(n&&"linear"!==n){if("grid"===n)for(var o=this.data.itemLayout.columnCount;r.includes(void 0)||r.length!==o;){var s=this.data.items[e-i];if(!s)return r;var u=s.column;r[u]||(r[u]=s.offset+(s&&s.height||0)),i+=1}}else{var l=this.data.items[e-i];r[0]=l.offset+(l&&l.height||0)}return r},getDataWithLayout:function(e,t,a){var n=this,o=(0,i.default)(e),s=this.data.itemLayout,u=this.data.itemContext,l=this.data.itemKey;return[t.map((function(e,t){var d,c,h=s.getLayoutType(t+a,e),f=s.getLayoutByType(h,e,n.data.itemProxyProps||{}),y={};u&&u.getContext&&(y=u.getContext(t+a,h,e)),l&&l.getKey&&(c=String(l.getKey(a+t,e)));var g=s.type,v=0,m=0,p=0;if(g&&"linear"!==g){if("grid"!==g)throw new Error("itemLayout 传入 type 为无法识别");var x,b,I=a+t,M=(null==(x=n.data)||null==(b=x.itemLayout)?void 0:b.columnCount)||0;if(I<M){var w=I%M;p=w,v=0,m=(n.data.itemLayout.rowGap||0)*(w+1)+w*f.width,o[I]=f.height}else{var K=Math.min.apply(Math,(0,i.default)(o)),L=o.indexOf(K),D=n.data.itemLayout.columnGap||0;p=L,v=D+K,m=(n.data.itemLayout.rowGap||0)*(L+1)+L*f.width,o[L]+=D+f.height}}else v=(0,r.default)(o,1)[0],o[0]+=f.height||0;return{index:t+a,key:null!=(d=c)?d:String(t+a),type:h,column:p,offset:v,left:m,height:f.height,width:f.width,context:y,data:e}})),Math.max.apply(Math,(0,i.default)(o))-(e.length&&Math.max.apply(Math,(0,i.default)(e))||0)]},handleProxyEvent:function(e){var t=e.detail,a=t.name,i=t.data;this.triggerEvent("item"+a,i)},syncData:function(e,t){for(var a=t.split("."),i=e.data,r=0;r<a.length;r++){var n=a[r];r===a.length-1?i[n]=this.data.items.map((function(e){return e.data})):i=i[n]}},getData:function(){return this.data.items.map((function(e){return e.data}))},loadMore:function(){var e=this;this.data.waitingData||(this.data.waitingData=!0,this.data.waitingTimer=setTimeout((function(){e.data.waitingData=!1}),3e3),this.triggerEvent("loaddata"))},observerItems:function(){var e=this,t=this.observer;this.observer=this.createIntersectionObserver({observeAll:!0}),this.observer.relativeToViewport({left:3e3,right:3e3,top:this.data.renderAheadOffset,bottom:this.data.renderAheadOffset}).observe(".observer ",(function(t){var a=t.dataset.index,i=0!==t.intersectionRatio;e.enqueueUpdateQueue(a,i)})),t&&t.disconnect()},enqueueUpdateQueue:function(e,t){void 0===this.updateQueue&&(this.updateQueue=new Map);var a=this.updateQueue.get(e);void 0!==a&&a!==t&&this.updateQueue.delete(e),this.updateQueue.set(e,t),this.data.batchUpdating||(this.data.batchUpdating=!0,this.batchUpdateItem(this.updateQueue))},batchUpdateItem:function(e){var t=this,a={},i=new Map;this.data.currentItems.forEach((function(e,t){var a;i.set(null==e||null==(a=e.origin)?void 0:a.key,t)}));var n=[];e.forEach((function(e,o){var s=t.data.regions[o];if(s&&s.indexes){for(var u=(0,r.default)(s.indexes,2),l=u[0],d=u[1],c=t.data.items.slice(l,d).map((function(e){return e.key})),h=l;h<d;h++){var f=t.data.items[h];if(e){var y=t.reuseItem(f.type,f.key,f.offset,!0,c),g=y.recyclerKey,v=y.position,m=y.existed,p=y.syncState;p&&n.push(p),m||(a["currentItems["+v+"]"]={visible:!0,recyclerKey:g,origin:f})}else{var x=i.get(f.key),b=t.releaseItem(x);b&&n.push(b)}}t.data.regions[o].visible!==e&&(a["regions["+o+"].visible"]=e)}}));var o=Object.keys(a).length;o>0&&(Date.now(),this.groupSetData((function(){t.setData(a,(function(){o>1&&Date.now()})),n.forEach((function(e){return e()}))}))),this.updateQueue=new Map,setTimeout((function(){0===t.updateQueue.size?t.data.batchUpdating=!1:t.batchUpdateItem(t.updateQueue)}),16)},handleRecyclableRegister:function(e){var t=e.target.dataset.recyclerKey;this.data.recyclables.set(Number(t),e.detail)},handleRecyclableInject:function(e){var t=e.target.dataset.recyclerKey;this.data.recyclables.delete(Number(t))},resetChildrenState:function(e,t){var a=this.data.recyclables.get(e);if(void 0!==a){var i=a.reset();i&&this.data.states.set(t,i)}},recoveryChildrenState:function(e,t){var a=this.data.recyclables.get(e);if(void 0!==a){var i=this.data.states.get(t);a.reuse(i)}}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-4/e46b.js'});require("youxuan-sub-4/e46b.js");