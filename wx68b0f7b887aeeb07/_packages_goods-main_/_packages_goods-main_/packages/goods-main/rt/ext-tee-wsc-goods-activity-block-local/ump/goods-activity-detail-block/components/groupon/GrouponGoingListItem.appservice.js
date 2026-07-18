$gwx66_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_18 || [];
function gz$gwx66_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'ee50d'])
Z([[8],'tap',[[8],'en',[1,'goJoinUrl']]])
Z([1,true])
Z([3,'small'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_18=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_18_1()
var o2E=_mz(z,'a',['bind:_init',0,'bind:tap',1,'customClass',1,'data-t',2,'round',3,'size',4],[],e,s,gg)
_(r,o2E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.wxml'] = [$gwx66_XC_18, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.wxml'] = $gwx66_XC_18( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.js";define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("cEbv",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{cEbv:function(t,i,e){e.r(i);var a=e("YeA1"),r=e("LmKK"),c=e("AGZf"),o={name:"groupon-going-list-item",props:{alias:String,kdtId:Number,title:String,gapNum:Number,thumbUrl:String,countDown:String,activityInfo:Object},computed:{},methods:{goJoinUrl(){var{activityType:t,activityId:i}=this.activityInfo,e={alias:this.alias,kdt_id:this.kdtId};t&&(e.type=t),Object(r.a)({activityId:i,groupAlias:this.alias}).then(()=>{Object(a.a)().dmc.navigate("GrouponDetail",e)}).catch(t=>{160706002===(null==t?void 0:t.code)?Object(c.a)("该团已满或结束，请选择其他团参与"):Object(a.a)().dmc.navigate("GrouponDetail",e)})}},ud:!0},n=e("9ZMt");i.default=n.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.js");