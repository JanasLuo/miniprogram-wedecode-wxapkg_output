$gwx42_XC_83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_83 || [];
function gz$gwx42_XC_83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_83_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_83_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'count-down-notice'])
Z([[2,'||'],[[7],[3,'endTimeMs']],[[6],[[12],[[6],[[7],[3,'tools']],[3,'parseString']],[[5],[[6],[[7],[3,'noticeVO']],[3,'extraInfo']]]],[3,'endTimeMs']]])
Z([3,'normal-count-down'])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_83_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_83_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_83=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_83=true;
var x=['./asyncCommonPackage/f787.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_83_1()
var aDAB=_mz(z,'ejff',['customerClassWrap',0,'endTime',1,'scene',1],[],e,s,gg)
_(r,aDAB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncCommonPackage/f787.wxml'] = [$gwx42_XC_83, './asyncCommonPackage/f787.wxml'];else __wxAppCode__['asyncCommonPackage/f787.wxml'] = $gwx42_XC_83( './asyncCommonPackage/f787.wxml' );
	;__wxRoute = "asyncCommonPackage/f787";__wxRouteBegin = true;__wxAppCurrentFile__="asyncCommonPackage/f787.js";define("asyncCommonPackage/f787.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,i=e().yx_req("./009f.js"),r=require("./24f9.js"),n=e().yx_req("./2ed2.js"),o=e().yx_req("./a47a.js"),s=(e().yx_req("./b8a1.js")(t),e()),a={5:0,6:1};(0,r.defineComponent)({propTypes:{},properties:{versionMode:Number,noticeVO:Object},data:{msg:"",content:"",endTimeMs:0},attached:function(){this.initRefreshNoticeTimer(),this.mv(this.data.noticeVO.noticeType)},detached:function(){this.clearTimer()},methods:{initRefreshNoticeTimer:function(){var e=this,t=JSON.parse(this.data.noticeVO.extraInfo||"{}").endTimeMs-Date.now(),i=t>0?t:0;this.refreshNoticeTimer=setTimeout((function(){e.refreshNotice(),e.clearTimer()}),i)},clearTimer:function(){clearTimeout(this.refreshNoticeTimer),this.refreshNoticeTimer=null},refreshNotice:function(){var e=this;(0,i.post)(this.genRequestParams()).then((function(t){var i=t||{},r=i.msg,n=void 0===r?"":r,o=i.extraInfo,s=void 0===o?"{}":o,a=JSON.parse(s),c=a.content,m=a.endTimeMs;e.setData({msg:n,content:c,endTimeMs:m}),e.mv(t.noticeType)})).catch((function(e){n.log.error("[CUT_OFF_ORDER_NOTICE] refresh failed:",e)}))},genRequestParams:function(){return{url:"/core/getStoreAggregateNotice",body:{msgOpSource:3},setting:{domain:(0,o.getExhibitionDomain)()}}},mv:function(e){var t;null==s||null==(t=s.$lxLog)||t.mv("b_youxuan_zjmbx7po_mv",{notice_type:a[e]},{cid:"c_youxuan_shouye"})}}});
},{isPage:false,isComponent:true,currentFile:'asyncCommonPackage/f787.js'});require("asyncCommonPackage/f787.js");