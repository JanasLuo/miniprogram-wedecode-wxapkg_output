$gwx97_XC_75=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_75 || [];
function gz$gwx97_XC_75_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_75_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_75_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_75_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'orders'])
Z([3,'order'])
Z([[7],[3,'orders']])
Z([3,'unique'])
Z([3,'orderClickHandler'])
Z([a,[3,'order '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'order']],[3,'orderStatusCode']],[[6],[[7],[3,'ordersState']],[3,'HAS_CANCELED']]],[[2,'==='],[[6],[[7],[3,'order']],[3,'orderStatusCode']],[[6],[[7],[3,'ordersState']],[3,'PAY_TIMEOUT']]]],[[2,'==='],[[6],[[7],[3,'order']],[3,'orderStatusCode']],[[6],[[7],[3,'ordersState']],[3,'TO_BE_PAY_HOLDSEAT_CANCEL']]]],[[2,'==='],[[6],[[7],[3,'order']],[3,'orderStatusCode']],[[6],[[7],[3,'ordersState']],[3,'TO_BE_PAY_HOLDSEAT_TIMEOUT']]]],[1,'order-cancel'],[1,'']]])
Z([[7],[3,'order']])
Z([3,'order-info'])
Z([3,'order-stations'])
Z([a,[[6],[[7],[3,'order']],[3,'fromStationName']]])
Z([3,'city-arrow'])
Z([3,'city-arrow-icon'])
Z([a,[[6],[[7],[3,'order']],[3,'toStationName']]])
Z([[6],[[7],[3,'order']],[3,'grabTicket']])
Z([3,'grab-flag'])
Z([3,'抢'])
Z([3,'order-info-item'])
Z([a,[3,'车次：'],[[6],[[7],[3,'order']],[3,'trainNo']]])
Z(z[16])
Z([a,[3,'出发：'],[[6],[[7],[3,'order']],[3,'departDateTime']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'order']],[3,'grabTicket']]],[[6],[[7],[3,'order']],[3,'price']]])
Z(z[16])
Z([a,[3,'总价：¥'],[[6],[[7],[3,'order']],[3,'price']]])
Z([3,'order-status'])
Z([a,[3,'order-status-name '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'order']],[3,'orderStatusCode']],[[6],[[7],[3,'ordersState']],[3,'TO_PAY']]],[1,'order-status-pay'],[1,'']]])
Z([a,[[6],[[7],[3,'order']],[3,'orderStatusTip']]])
Z([[6],[[7],[3,'order']],[3,'orderCanHide']])
Z([3,'hideOrderHandler'])
Z([3,'order-status-btn'])
Z([3,'delete'])
Z([[7],[3,'index']])
Z(z[6])
Z([3,'删除'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_75_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_75_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_75=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_75=true;
var x=['./train/pages/order-list/components/order-list/order-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_75_1()
var oNXB=_n('view')
_rz(z,oNXB,'class',0,e,s,gg)
var lOXB=_v()
_(oNXB,lOXB)
var aPXB=function(eRXB,tQXB,bSXB,gg){
var xUXB=_mz(z,'view',['bindtap',4,'class',1,'data-order',2],[],eRXB,tQXB,gg)
var oVXB=_n('view')
_rz(z,oVXB,'class',7,eRXB,tQXB,gg)
var cXXB=_n('view')
_rz(z,cXXB,'class',8,eRXB,tQXB,gg)
var oZXB=_n('view')
var c1XB=_oz(z,9,eRXB,tQXB,gg)
_(oZXB,c1XB)
_(cXXB,oZXB)
var o2XB=_n('view')
_rz(z,o2XB,'class',10,eRXB,tQXB,gg)
var l3XB=_n('icon')
_rz(z,l3XB,'class',11,eRXB,tQXB,gg)
_(o2XB,l3XB)
_(cXXB,o2XB)
var a4XB=_n('view')
var t5XB=_oz(z,12,eRXB,tQXB,gg)
_(a4XB,t5XB)
_(cXXB,a4XB)
var hYXB=_v()
_(cXXB,hYXB)
if(_oz(z,13,eRXB,tQXB,gg)){hYXB.wxVkey=1
var e6XB=_n('view')
_rz(z,e6XB,'class',14,eRXB,tQXB,gg)
var b7XB=_oz(z,15,eRXB,tQXB,gg)
_(e6XB,b7XB)
_(hYXB,e6XB)
}
hYXB.wxXCkey=1
_(oVXB,cXXB)
var o8XB=_n('view')
_rz(z,o8XB,'class',16,eRXB,tQXB,gg)
var x9XB=_oz(z,17,eRXB,tQXB,gg)
_(o8XB,x9XB)
_(oVXB,o8XB)
var o0XB=_n('view')
_rz(z,o0XB,'class',18,eRXB,tQXB,gg)
var fAYB=_oz(z,19,eRXB,tQXB,gg)
_(o0XB,fAYB)
_(oVXB,o0XB)
var fWXB=_v()
_(oVXB,fWXB)
if(_oz(z,20,eRXB,tQXB,gg)){fWXB.wxVkey=1
var cBYB=_n('view')
_rz(z,cBYB,'class',21,eRXB,tQXB,gg)
var hCYB=_oz(z,22,eRXB,tQXB,gg)
_(cBYB,hCYB)
_(fWXB,cBYB)
}
fWXB.wxXCkey=1
_(xUXB,oVXB)
var oDYB=_n('view')
_rz(z,oDYB,'class',23,eRXB,tQXB,gg)
var oFYB=_n('view')
_rz(z,oFYB,'class',24,eRXB,tQXB,gg)
var lGYB=_oz(z,25,eRXB,tQXB,gg)
_(oFYB,lGYB)
_(oDYB,oFYB)
var cEYB=_v()
_(oDYB,cEYB)
if(_oz(z,26,eRXB,tQXB,gg)){cEYB.wxVkey=1
var aHYB=_mz(z,'view',['catchtap',27,'class',1,'data-id',2,'data-index',3,'data-order',4],[],eRXB,tQXB,gg)
var tIYB=_oz(z,32,eRXB,tQXB,gg)
_(aHYB,tIYB)
_(cEYB,aHYB)
}
cEYB.wxXCkey=1
_(xUXB,oDYB)
_(bSXB,xUXB)
return bSXB
}
lOXB.wxXCkey=2
_2z(z,2,aPXB,e,s,gg,lOXB,'order','index','unique')
_(r,oNXB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_75";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_75();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-list/components/order-list/order-list.wxml'] = [$gwx97_XC_75, './train/pages/order-list/components/order-list/order-list.wxml'];else __wxAppCode__['train/pages/order-list/components/order-list/order-list.wxml'] = $gwx97_XC_75( './train/pages/order-list/components/order-list/order-list.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/order-list/components/order-list/order-list.wxss'] = setCssToHead([".",[1],"orders{background-color:#f4f4f4;padding:",[0,8]," 0}\n.",[1],"orders .",[1],"order{background:#fff;border-radius:",[0,6],";display:flex;line-height:1;margin:",[0,20]," ",[0,16],";padding:",[0,24]," ",[0,32],"}\n.",[1],"orders .",[1],"order .",[1],"order-info{color:#888;flex:1;font-size:",[0,24],";letter-spacing:",[0,.04],"}\n.",[1],"orders .",[1],"order .",[1],"order-info .",[1],"order-stations{color:#000;display:flex;font-size:",[0,32],";margin-bottom:",[0,16],"}\n.",[1],"orders .",[1],"order .",[1],"order-info .",[1],"order-info-item{line-height:",[0,32],";margin:",[0,10]," 0}\n.",[1],"orders .",[1],"order .",[1],"order-info .",[1],"city-arrow{display:inline-block;height:11px;margin:0 5px;position:relative;width:15px}\n.",[1],"orders .",[1],"order .",[1],"order-info .",[1],"city-arrow .",[1],"city-arrow-icon{border-bottom:1px solid #dadada;border-right:1px solid #dadada;display:block;height:2px;left:50%;position:absolute;top:50%;transform:skewX(40deg) translate(-50%,-50%);transform-origin:50% 50%;width:15px}\n.",[1],"orders .",[1],"order .",[1],"order-info .",[1],"grab-flag{background:#f5483b;border-radius:",[0,4],";color:#fff;font-size:",[0,22],";line-height:",[0,32],";margin-left:",[0,21],";padding:0 ",[0,5],"}\n.",[1],"orders .",[1],"order .",[1],"order-status .",[1],"order-status-name{color:#888;font-size:",[0,26],";line-height:",[0,40],";text-align:right}\n.",[1],"orders .",[1],"order .",[1],"order-status .",[1],"order-status-btn{border:1px solid #ccc;border-radius:",[0,8],";box-sizing:border-box;color:#4d4d4d;font-size:",[0,28],";line-height:",[0,40],";margin-top:",[0,40],";padding:",[0,8]," ",[0,32],";text-align:center}\n.",[1],"orders .",[1],"order .",[1],"order-status .",[1],"order-status-pay{color:#ff9835}\n.",[1],"orders .",[1],"order-cancel .",[1],"order-info,.",[1],"orders .",[1],"order-cancel .",[1],"order-info .",[1],"order-stations{color:rgba(82,42,42,.4)}\n.",[1],"orders .",[1],"order-cancel .",[1],"order-info .",[1],"grab-flag{background:#c5c5c5}\n",],undefined,{path:"./train/pages/order-list/components/order-list/order-list.wxss"});
}