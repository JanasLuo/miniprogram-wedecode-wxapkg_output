$gwx41_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_72 || [];
function gz$gwx41_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'observed-container'])
Z([a,[3,'padding-bottom: '],[[2,'+'],[[2,'+'],[[7],[3,'tipHeight']],[[7],[3,'cartHeight']]],[[7],[3,'diffHeight']]],[3,'rpx; '],[[7],[3,'containerStyle']]])
Z([[2,'&&'],[[7],[3,'isLoad']],[[2,'!'],[[7],[3,'hideCartBar']]]])
Z([[2,'!'],[[7],[3,'hideRedBar']]])
Z([3,'packet-container fst-esc'])
Z([[2,'!'],[[7],[3,'appear']]])
Z([[12],[[6],[[7],[3,'tools']],[3,'joinStrToStyle']],[[5],[[5],[[7],[3,'packetContainerStyle']]],[[2,'+'],[[2,'+'],[1,'bottom:'],[[2,'-'],[[2,'+'],[[7],[3,'cartHeight']],[[7],[3,'diffHeight']]],[1,2]]],[1,'rpx']]]])
Z([3,'showRedPacketBar'])
Z([[6],[[7],[3,'cartBar']],[3,'cid']])
Z([1,true])
Z([[7],[3,'isShowMarketingTips']])
Z(z[10])
Z([[7],[3,'mvHandler']])
Z([[2,'&&'],[[2,'>'],[[7],[3,'tipHeight']],[1,0]],[[2,'==='],[[7],[3,'cartSkuNum']],[1,0]]])
Z([3,'tips-bottom'])
Z([a,[3,'bottom: '],[[2,'-'],[[7],[3,'diffHeight']]],[3,'rpx; height: '],[[7],[3,'diffHeight']],[3,'rpx;']])
Z([3,'fst-esc'])
Z(z[6])
Z([3,'closeCartPopUp'])
Z([3,'showAddCartBar'])
Z(z[9])
Z([[6],[[7],[3,'cartBar']],[3,'hasTabBar']])
Z([3,'new-add-cart-bar'])
Z([[6],[[7],[3,'cartBar']],[3,'isAutoShare']])
Z([[6],[[7],[3,'cartBar']],[3,'isShareLandingPage']])
Z(z[13])
Z(z[10])
Z([[7],[3,'queryParams']])
Z([[6],[[7],[3,'cartBar']],[3,'showShareIcon']])
Z([3,'left: 0'])
Z([1,101])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_72=true;
var x=['./youxuan-sub-5/b0f6.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_72_1()
var h1VB=_mz(z,'view',['class',0,'id',1,'style',1],[],e,s,gg)
var o2VB=_n('slot')
_(h1VB,o2VB)
_(r,h1VB)
var cZVB=_v()
_(r,cZVB)
if(_oz(z,3,e,s,gg)){cZVB.wxVkey=1
var c3VB=_v()
_(cZVB,c3VB)
if(_oz(z,4,e,s,gg)){c3VB.wxVkey=1
var o4VB=_mz(z,'view',['class',5,'hidden',1,'style',2],[],e,s,gg)
var a6VB=_mz(z,'ddgd',['bind:showRedPacketBar',8,'cid',1,'hasAddCartBar',2,'isShowMarketingTips',3,'isShowRedPacket',4,'mvHandler',5],[],e,s,gg)
_(o4VB,a6VB)
var l5VB=_v()
_(o4VB,l5VB)
if(_oz(z,14,e,s,gg)){l5VB.wxVkey=1
var t7VB=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
_(l5VB,t7VB)
}
l5VB.wxXCkey=1
_(c3VB,o4VB)
}
var e8VB=_mz(z,'view',['class',17,'hidden',1],[],e,s,gg)
var b9VB=_mz(z,'fbhg',['bind:closeCartPopUp',19,'bind:showAddCartBar',1,'cid',2,'hasTabBar',3,'id',4,'isAutoShare',5,'isShareLandingPage',6,'mvHandler',7,'needHide',8,'queryParams',9,'showShareIcon',10,'wrapperStyle',11,'zIndex',12],[],e,s,gg)
_(e8VB,b9VB)
_(cZVB,e8VB)
c3VB.wxXCkey=1
c3VB.wxXCkey=3
}
cZVB.wxXCkey=1
cZVB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-5/b0f6.wxml'] = [$gwx41_XC_72, './youxuan-sub-5/b0f6.wxml'];else __wxAppCode__['youxuan-sub-5/b0f6.wxml'] = $gwx41_XC_72( './youxuan-sub-5/b0f6.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['youxuan-sub-5/b0f6.wxss'] = setCssToHead([".",[1],"container{box-sizing:border-box;width:100%}\n.",[1],"packet-container{height:fit-content;left:0;position:fixed;width:100%;z-index:100}\n.",[1],"tips-bottom{background-color:#fff;left:0;position:absolute;width:100%}\n",],undefined,{path:"./youxuan-sub-5/b0f6.wxss"});
}