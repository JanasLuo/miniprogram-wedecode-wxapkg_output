$gwx22_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_4 || [];
function gz$gwx22_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeType'])
Z([3,'income-expenditure-container'])
Z([[7],[3,'displayType']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_4=true;
var x=['./pages/vmall/vcoin/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_4_1()
var cZB=e_[x[0]].j
var h1B=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,2,e,s,gg)){o2B.wxVkey=1
}
o2B.wxXCkey=1
_(r,h1B)
_ic(x[1],e_,x[0],e,s,r,gg);
cZB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vmall/vcoin/index.wxml'] = [$gwx22_XC_4, './pages/vmall/vcoin/index.wxml'];else __wxAppCode__['pages/vmall/vcoin/index.wxml'] = $gwx22_XC_4( './pages/vmall/vcoin/index.wxml' );
	;__wxRoute = "pages/vmall/vcoin/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vmall/vcoin/index.js";define("pages/vmall/vcoin/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MoviePage({val_cid:"c_po3rjhw5",data:{currentCoinCount:"-",accountChangeRecordVOSList:[{data:[],paging:{pageNum:0,hasMore:!0}},{data:[],paging:{pageNum:0,hasMore:!0}},{data:[],paging:{pageNum:0,hasMore:!0}}],displayType:!1,typeList:[],typeNumList:[],choseDisplayType:0},onLoad:function(e){var a=this;this.options&&this.options.choseDisplayType&&this.setData({choseDisplayType:e.choseDisplayType}),t.$user.token?this.loginAfter():t.checkLogin({success:function(){a.loginAfter()}})},loginAfter:function(){this.fetchCoinNum(),this.fetchDetailData()},fetchCoinNum:function(){var e=this;t.request().get("/merchandise/vcoin/api/vcoin/queryVCoinNum.json").config("loading",!0).query({coinType:1,userId:t.$user.userId}).header({token:t.$user.token,"content-type":"application/json"}).proxy("api").end().then((function(t){if(!t.body.success)throw new Error(t.tError);return t.body.data.amountCanUse})).then((function(t){e.setData({currentCoinCount:t})})).catch((function(t){e.toast("查询喵币数目失败~")}))},fetchDetailData:function(){var e=this,a=this.data,n=a.choseDisplayType,o=a.accountChangeRecordVOSList;return t.request().get("/merchandise/vcoin/api/record/queryRecord.json").config("loading",!0).query({coinType:1,pageNum:o[n].paging.pageNum,queryType:n}).header({token:t.$user.token,"content-type":"application/json;charset=utf-8"}).proxy("api").end().then((function(t){if(t.body.success)return t.body.data;throw new Error(t.body.errMsg)})).then((function(t){var a=t.typeMap,n=t.accountChangeRecordVOS,o=t.pageNum,i=e.data,s=i.accountChangeRecordVOSList,c=i.choseDisplayType,r=[],h=t.hasMore,p=Object.keys(a);p.forEach((function(t){r.push(a[t])})),n.forEach((function(t,e,a){var n=new Date(t.changeTime),o=n.getMonth()>=9?n.getMonth()+1:"0"+(n.getMonth()+1),i=n.getDate()>9?n.getDate():"0"+n.getDate();t.changeTime=n.getFullYear()+"."+o+"."+i,parseInt(t.changeNum,10)>0?(t.isAddOrMinus="add",t.changeNum="+"+t.changeNum):t.isAddOrMinus="minus"})),[].push.apply(s[c].data,n),s[c].paging={hasMore:h,pageNum:parseInt(o+1,10)},e.setData({typeList:p,typeNumList:r,accountChangeRecordVOSList:s})})).catch((function(t){e.toast("查询喵币记录失败~")}))},onReachBottom:function(){var t=this.data;t.accountChangeRecordVOSList[t.choseDisplayType].paging.hasMore&&this.fetchDetailData()},onDisplayType:function(){this.stats("view","b_movie_2uo1vmbh_mv"),this.setData({displayType:!0})},closeType:function(){this.setData({displayType:!1})},onCloseDisplayType:function(t){var e=t.target.dataset.index;if(void 0!==e){this.stats("b_ucapsueh",{type:["all","pay","checkIn"][e]}),e!==this.data.choseDisplayType&&(this.setData({choseDisplayType:e}),this.fetchDetailData()),this.closeType()}},gotoMiaoCoinRules:function(){this.stats("b_ha3mpqr2"),t.goto("/pages/vmall/vcoin/miao-coin-rules")}})}();
},{isPage:true,isComponent:true,currentFile:'pages/vmall/vcoin/index.js'});require("pages/vmall/vcoin/index.js");