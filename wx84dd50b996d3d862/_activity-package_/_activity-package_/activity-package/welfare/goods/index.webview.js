$gwx2_XC_69=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_69 || [];
function gz$gwx2_XC_69_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_69_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_69_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_69_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'height: 0;'])
Z([1,true])
Z([[7],[3,'navBackground']])
Z([[7],[3,'nacTitleColor']])
Z(z[1])
Z([[7],[3,'iconTheme']])
Z([3,'兑换详情'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[7],[3,'isNoData']])
Z([3,'padding-top: 200rpx;'])
Z([3,'商品已兑完'])
Z([3,'toMoreGoods'])
Z([3,'list-nodata-button'])
Z([3,'查看更多可兑换商品'])
Z([3,'page-main'])
Z([[2,'=='],[[6],[[7],[3,'productInfo']],[3,'productType']],[1,1]])
Z([3,'exchangeClick'])
Z([[7],[3,'pageStyle']])
Z([[7],[3,'productInfo']])
Z(z[19])
Z([3,'toMyExchange'])
Z(z[20])
Z(z[21])
Z([3,'userInfoClick'])
Z([3,'loginBox'])
Z([[2,'&&'],[[7],[3,'exchangeShow']],[[7],[3,'productInfo']]])
Z([3,'closeExchange'])
Z(z[21])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_69_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_69_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_69=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_69=true;
var x=['./activity-package/welfare/goods/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_69_1()
var lAQB=_n('view')
_rz(z,lAQB,'style',0,e,s,gg)
var aBQB=_mz(z,'app-navigation',['back',1,'background',1,'color',2,'home',3,'iconTheme',4,'title',5],[],e,s,gg)
_(lAQB,aBQB)
_(r,lAQB)
var tCQB=_mz(z,'page-loading',['bind:reload',7,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,tCQB)
var eDQB=_n('view')
_rz(z,eDQB,'hidden',10,e,s,gg)
var bEQB=_v()
_(eDQB,bEQB)
if(_oz(z,11,e,s,gg)){bEQB.wxVkey=1
var oFQB=_n('view')
_rz(z,oFQB,'style',12,e,s,gg)
var xGQB=_n('list-nodata')
_rz(z,xGQB,'text',13,e,s,gg)
var oHQB=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
var fIQB=_oz(z,16,e,s,gg)
_(oHQB,fIQB)
_(xGQB,oHQB)
_(oFQB,xGQB)
_(bEQB,oFQB)
}
else{bEQB.wxVkey=2
var cJQB=_n('view')
_rz(z,cJQB,'class',17,e,s,gg)
var hKQB=_v()
_(cJQB,hKQB)
if(_oz(z,18,e,s,gg)){hKQB.wxVkey=1
var oLQB=_mz(z,'goods-real',['bind:exchange',19,'pageStyle',1,'productInfo',2],[],e,s,gg)
_(hKQB,oLQB)
}
else{hKQB.wxVkey=2
var cMQB=_mz(z,'goods-virtual',['bind:exchange',22,'bind:myExchange',1,'pageStyle',2,'productInfo',3],[],e,s,gg)
_(hKQB,cMQB)
}
hKQB.wxXCkey=1
hKQB.wxXCkey=3
hKQB.wxXCkey=3
_(bEQB,cJQB)
}
bEQB.wxXCkey=1
bEQB.wxXCkey=3
bEQB.wxXCkey=3
_(r,eDQB)
var oNQB=_mz(z,'app-user-login',['bind:userinfo',26,'id',1],[],e,s,gg)
_(r,oNQB)
var o0PB=_v()
_(r,o0PB)
if(_oz(z,28,e,s,gg)){o0PB.wxVkey=1
var lOQB=_mz(z,'exchange-box',['bind:close',29,'productInfo',1],[],e,s,gg)
_(o0PB,lOQB)
}
var aPQB=_n('app-privacy-setting')
_rz(z,aPQB,'id',31,e,s,gg)
_(r,aPQB)
o0PB.wxXCkey=1
o0PB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_69";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_69();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/goods/index.wxml'] = [$gwx2_XC_69, './activity-package/welfare/goods/index.wxml'];else __wxAppCode__['activity-package/welfare/goods/index.wxml'] = $gwx2_XC_69( './activity-package/welfare/goods/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['activity-package/welfare/goods/index.wxss'] = setCssToHead(["body{background-color:#fff}\n.",[1],"list-nodata-button{background-color:#2873ff;border-radius:",[0,16],";color:#fff;font-size:",[0,32],";height:",[0,68],";line-height:",[0,68],";margin:",[0,40]," auto;text-align:center;width:",[0,360],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./activity-package/welfare/goods/index.wxss:1:1)",{path:"./activity-package/welfare/goods/index.wxss"});
}