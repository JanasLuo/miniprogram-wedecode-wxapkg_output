$gwx0_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_7 || [];
function gz$gwx0_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'suggestList']])
Z([3,'*this'])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'item']],[3,'query']],[[6],[[7],[3,'item']],[3,'preQuery']]],[[6],[[7],[3,'item']],[3,'postQuery']]])
Z([3,'handleSuggestClick'])
Z([3,'suggest-item-wrap'])
Z([[7],[3,'item']])
Z([3,'handleSuggestListAppear'])
Z([[7],[3,'idx']])
Z(z[7])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_7=true;
var x=['./sub-package-search/pages/search/components/suggest/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_7_1()
var bSD=_v()
_(r,bSD)
var oTD=function(oVD,xUD,fWD,gg){
var hYD=_v()
_(fWD,hYD)
if(_oz(z,4,oVD,xUD,gg)){hYD.wxVkey=1
var oZD=_mz(z,'view',['bind:tap',5,'class',1,'data-item',2],[],oVD,xUD,gg)
var c1D=_mz(z,'appear',['bind:appear',8,'data-index',1,'data-item',2,'noRepeat',3],[],oVD,xUD,gg)
_(oZD,c1D)
_(hYD,oZD)
}
hYD.wxXCkey=1
hYD.wxXCkey=3
return fWD
}
bSD.wxXCkey=4
_2z(z,2,oTD,e,s,gg,bSD,'item','idx','*this')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-search/pages/search/components/suggest/index.wxml'] = [$gwx0_XC_7, './sub-package-search/pages/search/components/suggest/index.wxml'];else __wxAppCode__['sub-package-search/pages/search/components/suggest/index.wxml'] = $gwx0_XC_7( './sub-package-search/pages/search/components/suggest/index.wxml' );
	;__wxRoute = "sub-package-search/pages/search/components/suggest/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-search/pages/search/components/suggest/index.js";define("sub-package-search/pages/search/components/suggest/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[2408],{"RI2+":function(e,t,i){var a=i("3+UJ"),r=i("kLiV");Component({properties:{query:{type:String,value:""},searchBucketId:{type:String,value:""},userInfo:{type:Object,value:{}}},data:{suggestList:[],enterTime:0},observers:{query:function(e){this.fetchSuggestData(e)}},lifetimes:{attached:function(){var e=parseInt(""+(new Date).getTime()/1e3,10);this.setData({enterTime:e})},detached:function(){var e,t=parseInt(""+(new Date).getTime()/1e3,10)-this.data.enterTime;(0,a.DR)("/idleFishWechatMiniProgram.pageHome.wxMini_SearchActStay",{stay_time:t,loginStatus:"success"===(null===(e=this.properties.userInfo)||void 0===e?void 0:e.loginResult)})}},methods:{fetchSuggestData:function(e){var t=this;(0,a.Up)({api:"mtop.taobao.idlemtopsearch.wx.search.suggest",v:"1.0",data:{inputWords:e,searchReqFromPage:"xyMiniHome"}}).then((function(i){if(i.data){var a=i.data.items,s=(0,r.Z)(a,e);t.setData({suggestList:s}),(i.data.bucketId||0===i.data.bucketId)&&t.triggerEvent("updateSearchBucketId",{searchBucketId:""+i.data.bucketId})}})).catch((function(e){}))},handleSuggestClick:function(e){var t,i=(((e.currentTarget||{}).dataset||{}).item||{}).suggest;(0,a.ki)("/idleFishWechatMiniProgram.pageSearchAct.wxMini_pageSearchActClkTipItem",{user_id:(null===(t=this.properties.userInfo)||void 0===t?void 0:t.munb)||"",bucket_id:this.properties.searchBucketId||"",query:i,keyword:i}),this.triggerEvent("suggestToResult",{suggest:i})},handleSuggestListAppear:function(e){var t,i=(e.currentTarget||{}).dataset||{},r=i.item,s=i.index;(0,a.Ko)("/idleFishWechatMiniProgram.pageSearchAct.wxMini_pageSearchActExpTipItem",{user_id:(null===(t=this.properties.userInfo)||void 0===t?void 0:t.munb)||"",bucket_id:this.properties.searchBucketId||"",TipWord:r.suggest,TipIndex:parseInt(s,10)+1})}}})}},function(e){e.O(0,[9986,2993,6019],(function(){return"RI2+",e(e.s="RI2+")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-search/pages/search/components/suggest/index.js'});require("sub-package-search/pages/search/components/suggest/index.js");