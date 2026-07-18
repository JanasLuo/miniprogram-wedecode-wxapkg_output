$gwx24_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_31 || [];
function gz$gwx24_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'send-way-warpper '],[[2,'?:'],[[2,'==='],[[7],[3,'activeSendWayIndex']],[[6],[[7],[3,'SEND_WAY']],[3,'SELF_SEND']]],[1,'bg-right'],[1,'']]])
Z([[2,'==='],[[7],[3,'activeSendWayIndex']],[[6],[[7],[3,'SEND_WAY']],[3,'PICK_UP']]])
Z([3,'radio'])
Z([3,'switchSendWay'])
Z([a,[3,'send-way-item '],[[2,'?:'],[[2,'==='],[[7],[3,'activeSendWayIndex']],[[6],[[7],[3,'SEND_WAY']],[3,'PICK_UP']]],[1,'active'],[1,'']]])
Z([3,'上门取件'])
Z([[6],[[7],[3,'SEND_WAY']],[3,'PICK_UP']])
Z([3,' 上门取件 '])
Z([[2,'==='],[[7],[3,'activeSendWayIndex']],[[6],[[7],[3,'SEND_WAY']],[3,'SELF_SEND']]])
Z(z[2])
Z(z[3])
Z([a,z[4][1],[[2,'?:'],[[2,'==='],[[7],[3,'activeSendWayIndex']],[[6],[[7],[3,'SEND_WAY']],[3,'SELF_SEND']]],[1,'active'],[1,'']]])
Z([3,'服务点自寄'])
Z([[6],[[7],[3,'SEND_WAY']],[3,'SELF_SEND']])
Z([3,'tips'])
Z([3,'服务点自寄'])
Z([[2,'!'],[[7],[3,'isEReturn']]])
Z([3,'bubble-prompt tips-bubble'])
Z([3,'寄件更优惠'])
Z(z[8])
Z([3,'item-class order-warpper self-send-way-warpper'])
Z([3,'self-send-way'])
Z([[7],[3,'showFcSendWay']])
Z([3,'switchSiteEvent'])
Z([a,[3,'self-send-item-box '],[[2,'?:'],[[2,'==='],[[7],[3,'expressType']],[[6],[[7],[3,'EXPRESS_TYPE_MAP']],[3,'FC_BOX_NEW']]],[1,'active'],[1,'']]])
Z([3,'丰巢柜'])
Z([3,'1'])
Z([[6],[[7],[3,'STORE_TYPE']],[3,'FC']])
Z([3,'self-send-item'])
Z([3,'丰巢柜'])
Z(z[23])
Z([a,z[24][1],[[2,'?:'],[[2,'==='],[[7],[3,'expressType']],[[6],[[7],[3,'EXPRESS_TYPE_MAP']],[3,'SERVICE_NEW']]],[1,'active'],[1,'']]])
Z([3,'顺丰网点'])
Z([3,'2'])
Z([[6],[[7],[3,'STORE_TYPE_COMBO']],[3,'AUTARKY']])
Z(z[28])
Z([3,'顺丰网点'])
Z([[7],[3,'showShopSendWay']])
Z(z[23])
Z([a,z[24][1],[[2,'?:'],[[2,'==='],[[7],[3,'expressType']],[[6],[[7],[3,'EXPRESS_TYPE_MAP']],[3,'SHOP']]],[1,'active'],[1,'']]])
Z([3,'合作商家店'])
Z([3,'3'])
Z([[6],[[7],[3,'STORE_TYPE']],[3,'SHOP']])
Z(z[28])
Z([3,'合作商家店'])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_31=true;
var x=['./pages/order/sending/order-home/fragment/order-send-way/order-send-way.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_31_1()
var cPDB=_n('view')
_rz(z,cPDB,'class',0,e,s,gg)
var hQDB=_mz(z,'view',['ariaChecked',1,'ariaRole',1,'bind:tap',2,'class',3,'data-content',4,'data-method-index',5],[],e,s,gg)
var oRDB=_oz(z,7,e,s,gg)
_(hQDB,oRDB)
_(cPDB,hQDB)
var cSDB=_mz(z,'view',['ariaChecked',8,'ariaRole',1,'bind:tap',2,'class',3,'data-content',4,'data-method-index',5],[],e,s,gg)
var oTDB=_n('view')
_rz(z,oTDB,'class',14,e,s,gg)
var aVDB=_n('text')
var tWDB=_oz(z,15,e,s,gg)
_(aVDB,tWDB)
_(oTDB,aVDB)
var lUDB=_v()
_(oTDB,lUDB)
if(_oz(z,16,e,s,gg)){lUDB.wxVkey=1
var eXDB=_n('view')
_rz(z,eXDB,'class',17,e,s,gg)
var bYDB=_oz(z,18,e,s,gg)
_(eXDB,bYDB)
_(lUDB,eXDB)
}
lUDB.wxXCkey=1
_(cSDB,oTDB)
_(cPDB,cSDB)
_(r,cPDB)
var fODB=_v()
_(r,fODB)
if(_oz(z,19,e,s,gg)){fODB.wxVkey=1
var oZDB=_n('view')
_rz(z,oZDB,'class',20,e,s,gg)
var x1DB=_n('view')
_rz(z,x1DB,'class',21,e,s,gg)
var o2DB=_v()
_(x1DB,o2DB)
if(_oz(z,22,e,s,gg)){o2DB.wxVkey=1
var c4DB=_mz(z,'view',['bind:tap',23,'class',1,'data-content',2,'data-service-type',3,'data-store-type',4],[],e,s,gg)
var h5DB=_n('view')
_rz(z,h5DB,'class',28,e,s,gg)
var o6DB=_oz(z,29,e,s,gg)
_(h5DB,o6DB)
_(c4DB,h5DB)
_(o2DB,c4DB)
}
var c7DB=_mz(z,'view',['bind:tap',30,'class',1,'data-content',2,'data-service-type',3,'data-store-type',4],[],e,s,gg)
var o8DB=_n('view')
_rz(z,o8DB,'class',35,e,s,gg)
var l9DB=_oz(z,36,e,s,gg)
_(o8DB,l9DB)
_(c7DB,o8DB)
_(x1DB,c7DB)
var f3DB=_v()
_(x1DB,f3DB)
if(_oz(z,37,e,s,gg)){f3DB.wxVkey=1
var a0DB=_mz(z,'view',['bind:tap',38,'class',1,'data-content',2,'data-service-type',3,'data-store-type',4],[],e,s,gg)
var tAEB=_n('view')
_rz(z,tAEB,'class',43,e,s,gg)
var eBEB=_oz(z,44,e,s,gg)
_(tAEB,eBEB)
_(a0DB,tAEB)
_(f3DB,a0DB)
}
o2DB.wxXCkey=1
f3DB.wxXCkey=1
_(oZDB,x1DB)
_(fODB,oZDB)
}
fODB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sending/order-home/fragment/order-send-way/order-send-way.wxml'] = [$gwx24_XC_31, './pages/order/sending/order-home/fragment/order-send-way/order-send-way.wxml'];else __wxAppCode__['pages/order/sending/order-home/fragment/order-send-way/order-send-way.wxml'] = $gwx24_XC_31( './pages/order/sending/order-home/fragment/order-send-way/order-send-way.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/order/sending/order-home/fragment/order-send-way/order-send-way.wxss'] = setCssToHead([".",[1],"method-container{background:#fff;border-bottom:1px solid #f3f3f3;color:#666;font-size:",[0,28],";height:",[0,92],";line-height:",[0,93],";padding-right:",[0,22],"}\n.",[1],"method-container .",[1],"express-way{border:1px solid #999;border-radius:",[0,28],";color:#999;font-size:",[0,24],";height:",[0,48],";line-height:",[0,48],";margin-left:",[0,16],";padding:0 ",[0,10],";position:relative;text-align:center;width:",[0,140],"}\n.",[1],"method-container .",[1],"express-way .",[1],"image{height:",[0,50],";left:",[0,16],";position:absolute;top:",[0,-32],";width:",[0,164],"}\n.",[1],"method-container .",[1],"express-way-active{border:1px solid #ff3a3a;color:#ff3a3a}\n.",[1],"send-way-warpper{border-radius:",[0,26]," ",[0,26]," 0 0;margin:0 ",[0,-30],";position:relative}\n.",[1],"send-way-warpper,.",[1],"send-way-warpper .",[1],"send-way-item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,80],"}\n.",[1],"send-way-warpper .",[1],"send-way-item{background:#ebeced;border-radius:0 ",[0,26]," 0 ",[0,26],";color:#333;-webkit-flex:1;flex:1;font-size:",[0,28],";font-weight:400;-webkit-justify-content:center;justify-content:center}\n.",[1],"send-way-warpper .",[1],"send-way-item.",[1],"active{background:#fff;border-radius:",[0,26]," ",[0,26]," 0 0;color:#0f1214;font-size:",[0,32],";font-weight:700;height:",[0,100],";line-height:",[0,100],";position:relative;top:",[0,-10],"}\n.",[1],"send-way-warpper .",[1],"send-way-item .",[1],"tips{line-height:150%;position:relative}\n.",[1],"send-way-warpper .",[1],"send-way-item .",[1],"tips .",[1],"tips-bubble{left:70%;position:absolute;top:",[0,-32],";white-space:nowrap}\n.",[1],"send-way-warpper.",[1],"bg-right .",[1],"send-way-item{border-radius:",[0,26]," 0 ",[0,26]," 0}\n.",[1],"send-way-warpper.",[1],"bg-right .",[1],"send-way-item.",[1],"active{border-radius:",[0,26]," ",[0,26]," 0 0}\n.",[1],"order-warpper.",[1],"self-send-way-warpper{border-bottom:none;padding:0}\n.",[1],"order-warpper.",[1],"self-send-way-warpper .",[1],"self-send-way{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;-webkit-justify-content:flex-start;justify-content:flex-start;padding-top:",[0,30],";position:relative;width:100%}\n.",[1],"order-warpper.",[1],"self-send-way-warpper .",[1],"self-send-way .",[1],"self-send-item-box{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex:0 0 calc(100% / 3);flex:0 0 calc(100% / 3);-webkit-justify-content:center;justify-content:center;width:calc(100% / 3)}\n.",[1],"order-warpper.",[1],"self-send-way-warpper .",[1],"self-send-way .",[1],"self-send-item-box.",[1],"active .",[1],"self-send-item{color:#d2001c;font-weight:700}\n.",[1],"order-warpper.",[1],"self-send-way-warpper .",[1],"self-send-way .",[1],"self-send-item{color:grey;font-size:",[0,28],";font-weight:400;line-height:150%;margin:0;position:relative;white-space:normal}\n.",[1],"order-warpper.",[1],"self-send-way-warpper .",[1],"self-send-way .",[1],"self-send-item::after{background-color:#ff3a3a;border-radius:",[0,8],";bottom:",[0,-15],";content:\x22\x22;display:none;height:",[0,8],";left:0;position:absolute;right:0}\n",],undefined,{path:"./pages/order/sending/order-home/fragment/order-send-way/order-send-way.wxss"});
}