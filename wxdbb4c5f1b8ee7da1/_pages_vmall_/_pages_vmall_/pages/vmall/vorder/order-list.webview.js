$gwx22_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_7 || [];
function gz$gwx22_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order-container'])
Z([3,'order'])
Z([[7],[3,'orderList']])
Z([3,'vorderId'])
Z([[9],[[9],[[10],[[7],[3,'order']]],[[10],[[9],[[8],'mv_bid',[[7],[3,'mv_bid']]],[[8],'bid_val_lab',[[9],[[8],'deal_id',[[6],[[6],[[6],[[7],[3,'order']],[3,'skuList']],[1,0]],[3,'skuId']]],[[8],'order_id',[[6],[[7],[3,'order']],[3,'vorderId']]]]]]]],[[10],[[9],[[9],[[9],[[9],[[8],'bid_data',[[7],[3,'bid_data']]],[[8],'mainDesc',[[7],[3,'mainDesc']]]],[[8],'contentBackGd',[1,true]]],[[8],'gotoDetail',[[7],[3,'gotoDetail']]]],[[8],'imageName',[[2,'+'],[1,'orderList.'],[[7],[3,'index']]]]]]])
Z([3,'orderItem'])
Z([[6],[[7],[3,'paging']],[3,'hasMore']])
Z([3,'onReachBottom'])
Z([3,'load-more'])
Z([3,'加载更多'])
Z(z[7])
Z(z[8])
Z([a,[[7],[3,'noMoreDesc']]])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_7=true;
var x=['./pages/vmall/vorder/order-list.wxml','../tpl/order-item.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_7_1()
var oFL=e_[x[0]].i
var lGL=e_[x[0]].j
_ai(oFL,x[1],e_,x[0],1,1)
var tIL=_n('view')
_rz(z,tIL,'class',0,e,s,gg)
var eJL=_v()
_(tIL,eJL)
var bKL=function(xML,oLL,oNL,gg){
var cPL=_v()
_(oNL,cPL)
var hQL=_oz(z,5,xML,oLL,gg)
var oRL=_gd(x[0],hQL,e_,d_)
if(oRL){
var cSL=_1z(z,4,xML,oLL,gg) || {}
var cur_globalf=gg.f
cPL.wxXCkey=3
oRL(cSL,cSL,cPL,gg)
gg.f=cur_globalf
}
else _w(hQL,x[0],1,149)
return oNL
}
eJL.wxXCkey=2
_2z(z,2,bKL,e,s,gg,eJL,'order','index','vorderId')
_(r,tIL)
var aHL=_v()
_(r,aHL)
if(_oz(z,6,e,s,gg)){aHL.wxVkey=1
var oTL=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var lUL=_oz(z,9,e,s,gg)
_(oTL,lUL)
_(aHL,oTL)
}
else{aHL.wxVkey=2
var aVL=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var tWL=_oz(z,12,e,s,gg)
_(aVL,tWL)
_(aHL,aVL)
}
_ic(x[2],e_,x[0],e,s,r,gg);
aHL.wxXCkey=1
oFL.pop()
lGL.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vmall/vorder/order-list.wxml'] = [$gwx22_XC_7, './pages/vmall/vorder/order-list.wxml'];else __wxAppCode__['pages/vmall/vorder/order-list.wxml'] = $gwx22_XC_7( './pages/vmall/vorder/order-list.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/vmall/vorder/order-list.wxss'] = setCssToHead([[2,"./pages/vmall/tpl/order-item.wxss"],".",[1],"order-container{background:#f5f5f5;font-family:PingFangSC-Regular;letter-spacing:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/vmall/vorder/order-list.wxss:1:1470)",{path:"./pages/vmall/vorder/order-list.wxss"});
}