$gwx1_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_36 || [];
function gz$gwx1_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'title']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hasMore']]],[[2,'==='],[[6],[[7],[3,'messages']],[3,'length']],[1,0]]])
Z([a,[3,'暂时没有'],z[0],[3,'哦']])
Z([[7],[3,'messages']])
Z([3,'id'])
Z([3,'onItemAppear'])
Z([3,'onTap'])
Z([[7],[3,'item']])
Z([1,true])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,11]])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,6]])
Z([3,'padding'])
Z([[6],[[7],[3,'item']],[3,'time']])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,28]])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'item']],[3,'content']],[3,'template']],[3,'name']],[1,'idlefish_message_trade_notify_card']])
Z(z[13])
Z([[6],[[6],[[7],[3,'item']],[3,'content']],[3,'item']])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'item']],[3,'content']],[3,'template']],[3,'name']],[1,'idlefish_message_server_account_1']])
Z(z[13])
Z(z[18])
Z([[7],[3,'loadError']])
Z([3,'loadMore'])
Z([[7],[3,'hasMore']])
Z([3,'闲鱼是阿里巴巴旗下闲置交易平台，3亿+用户的选择'])
Z([3,'该功能不支持'])
Z([[7],[3,'showNotSupportGuide']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_36=true;
var x=['./sub-package-im/pages/notice-message/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_36_1()
var xQV=_n('navbar')
_rz(z,xQV,'title',0,e,s,gg)
_(r,xQV)
var oPV=_v()
_(r,oPV)
if(_oz(z,1,e,s,gg)){oPV.wxVkey=1
var oRV=_n('empty')
_rz(z,oRV,'title',2,e,s,gg)
_(oPV,oRV)
}
else{oPV.wxVkey=2
var fSV=_n('scroll-view')
fSV.attr['scrollY']=true
var hUV=_v()
_(fSV,hUV)
var oVV=function(oXV,cWV,lYV,gg){
var t1V=_mz(z,'appear',['bind:appear',5,'bind:tap',1,'data-item',2,'noRepeat',3],[],oXV,cWV,gg)
var e2V=_v()
_(t1V,e2V)
if(_oz(z,9,oXV,cWV,gg)){e2V.wxVkey=1
var b3V=_n('message-reply-card')
_rz(z,b3V,'message',10,oXV,cWV,gg)
_(e2V,b3V)
}
else if(_oz(z,11,oXV,cWV,gg)){e2V.wxVkey=2
var o4V=_n('view')
_rz(z,o4V,'class',12,oXV,cWV,gg)
var x5V=_n('time')
_rz(z,x5V,'time',13,oXV,cWV,gg)
_(o4V,x5V)
var o6V=_n('msg-card')
_rz(z,o6V,'item',14,oXV,cWV,gg)
_(o4V,o6V)
_(e2V,o4V)
}
else if(_oz(z,15,oXV,cWV,gg)){e2V.wxVkey=3
var f7V=_v()
_(e2V,f7V)
if(_oz(z,16,oXV,cWV,gg)){f7V.wxVkey=1
var c8V=_n('time')
_rz(z,c8V,'time',17,oXV,cWV,gg)
_(f7V,c8V)
var h9V=_n('idlefish-message-trade-notify-card-1666078053373')
_rz(z,h9V,'dxCardItem',18,oXV,cWV,gg)
_(f7V,h9V)
}
else if(_oz(z,19,oXV,cWV,gg)){f7V.wxVkey=2
var o0V=_n('time')
_rz(z,o0V,'time',20,oXV,cWV,gg)
_(f7V,o0V)
var cAW=_n('idlefish-message-server-account-1-1624334332227')
_rz(z,cAW,'dxCardItem',21,oXV,cWV,gg)
_(f7V,cAW)
}
f7V.wxXCkey=1
f7V.wxXCkey=3
f7V.wxXCkey=3
}
e2V.wxXCkey=1
e2V.wxXCkey=3
e2V.wxXCkey=3
e2V.wxXCkey=3
_(lYV,t1V)
return lYV
}
hUV.wxXCkey=4
_2z(z,3,oVV,e,s,gg,hUV,'item','index','id')
var cTV=_v()
_(fSV,cTV)
if(_oz(z,22,e,s,gg)){cTV.wxVkey=1
var oBW=_n('load-error')
_rz(z,oBW,'bind:click',23,e,s,gg)
_(cTV,oBW)
}
else if(_oz(z,24,e,s,gg)){cTV.wxVkey=2
var lCW=_n('load-more')
_(cTV,lCW)
}
else{cTV.wxVkey=3
var aDW=_n('no-more')
_(cTV,aDW)
}
cTV.wxXCkey=1
cTV.wxXCkey=3
cTV.wxXCkey=3
cTV.wxXCkey=3
_(oPV,fSV)
}
var tEW=_mz(z,'guide-to-app',['desc',25,'title',1,'visible',2],[],e,s,gg)
_(r,tEW)
oPV.wxXCkey=1
oPV.wxXCkey=3
oPV.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-im/pages/notice-message/index.wxml'] = [$gwx1_XC_36, './sub-package-im/pages/notice-message/index.wxml'];else __wxAppCode__['sub-package-im/pages/notice-message/index.wxml'] = $gwx1_XC_36( './sub-package-im/pages/notice-message/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub-package-im/pages/notice-message/index.wxss'] = setCssToHead(["body{height:100%}\n.",[1],"padding{padding:0 ",[0,32],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./sub-package-im/pages/notice-message/index.wxss:1:1)",{path:"./sub-package-im/pages/notice-message/index.wxss"});
}