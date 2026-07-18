$gwx34_XC_95=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_95 || [];
function gz$gwx34_XC_95_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_95_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_95_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_95_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wifi-info-section'])
Z([3,'wifi-info'])
Z([[2,'&&'],[[6],[[7],[3,'connectedWifi']],[3,'roomNo']],[[2,'!=='],[[7],[3,'wifiStatusType']],[1,'success']]])
Z([3,'wifi-info-row m-b-20'])
Z([3,'title'])
Z([3,'房间号：'])
Z([3,'content'])
Z([a,[[6],[[7],[3,'connectedWifi']],[3,'roomNo']]])
Z([3,'wifi-info-row f-sb'])
Z([3,'wifi-info-row'])
Z(z[4])
Z([3,'Wi-Fi：'])
Z([3,'content wifi-content'])
Z([a,[[6],[[7],[3,'connectedWifi']],[3,'SSID']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'notHotelWifi']]],[[6],[[7],[3,'connectedWifi']],[3,'wifiPwd']]])
Z([3,'btnClick'])
Z([3,'copy-text'])
Z([3,'查看并复制密码'])
Z([3,'wifi-tips'])
Z([a,[[2,'?:'],[[7],[3,'notHotelWifi']],[1,'非本店Wi-Fi'],[1,'免密连接']]])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_95_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_95_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_95=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_95=true;
var x=['./hotel-roomService/pkg/customer/roomCard/wifi/components/connected-wifi-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_95_1()
var o2AC=_n('view')
_rz(z,o2AC,'class',0,e,s,gg)
var x3AC=_n('view')
_rz(z,x3AC,'class',1,e,s,gg)
var o4AC=_v()
_(x3AC,o4AC)
if(_oz(z,2,e,s,gg)){o4AC.wxVkey=1
var f5AC=_n('view')
_rz(z,f5AC,'class',3,e,s,gg)
var c6AC=_n('view')
_rz(z,c6AC,'class',4,e,s,gg)
var h7AC=_oz(z,5,e,s,gg)
_(c6AC,h7AC)
_(f5AC,c6AC)
var o8AC=_n('view')
_rz(z,o8AC,'class',6,e,s,gg)
var c9AC=_oz(z,7,e,s,gg)
_(o8AC,c9AC)
_(f5AC,o8AC)
_(o4AC,f5AC)
}
var o0AC=_n('view')
_rz(z,o0AC,'class',8,e,s,gg)
var aBBC=_n('view')
_rz(z,aBBC,'class',9,e,s,gg)
var tCBC=_n('view')
_rz(z,tCBC,'class',10,e,s,gg)
var eDBC=_oz(z,11,e,s,gg)
_(tCBC,eDBC)
_(aBBC,tCBC)
var bEBC=_n('view')
_rz(z,bEBC,'class',12,e,s,gg)
var oFBC=_oz(z,13,e,s,gg)
_(bEBC,oFBC)
_(aBBC,bEBC)
_(o0AC,aBBC)
var lABC=_v()
_(o0AC,lABC)
if(_oz(z,14,e,s,gg)){lABC.wxVkey=1
var xGBC=_mz(z,'view',['bind:tap',15,'class',1],[],e,s,gg)
var oHBC=_oz(z,17,e,s,gg)
_(xGBC,oHBC)
_(lABC,xGBC)
}
else{lABC.wxVkey=2
var fIBC=_n('view')
_rz(z,fIBC,'class',18,e,s,gg)
var cJBC=_oz(z,19,e,s,gg)
_(fIBC,cJBC)
_(lABC,fIBC)
}
lABC.wxXCkey=1
_(x3AC,o0AC)
o4AC.wxXCkey=1
_(o2AC,x3AC)
_(r,o2AC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_95";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_95();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/pkg/customer/roomCard/wifi/components/connected-wifi-info/index.wxml'] = [$gwx34_XC_95, './hotel-roomService/pkg/customer/roomCard/wifi/components/connected-wifi-info/index.wxml'];else __wxAppCode__['hotel-roomService/pkg/customer/roomCard/wifi/components/connected-wifi-info/index.wxml'] = $gwx34_XC_95( './hotel-roomService/pkg/customer/roomCard/wifi/components/connected-wifi-info/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['hotel-roomService/pkg/customer/roomCard/wifi/components/connected-wifi-info/index.wxss'] = setCssToHead([".",[1],"wifi-info-section{background-color:#fff;box-sizing:border-box;margin:0 auto;padding:0 ",[0,32],";width:",[0,686],"}\n.",[1],"m-b-20{margin-bottom:",[0,22],"}\n.",[1],"m-t-20{margin-top:",[0,22],"}\n.",[1],"wifi-info-row{display:flex;flex-direction:row}\n.",[1],"wifi-info-row .",[1],"title{font-family:PingFangSC-Regular;width:",[0,115],"}\n.",[1],"wifi-info-row .",[1],"content,.",[1],"wifi-info-row .",[1],"title{color:#202020;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500}\n.",[1],"wifi-info-row .",[1],"wifi-tips{color:#999}\n.",[1],"wifi-info-row .",[1],"wifi-content{max-width:",[0,322],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"f-sb{justify-content:space-between}\n.",[1],"copy-text{color:#3187f5}\n.",[1],"wifi-info{box-sizing:border-box;padding-bottom:",[0,12],";position:relative}\n.",[1],"wifi-password{box-sizing:border-box;display:flex;flex-direction:row;justify-content:space-between;padding:",[0,44]," 0}\n.",[1],"wifi-password .",[1],"row{margin-bottom:0}\n.",[1],"no-pwd{padding-bottom:",[0,48],";padding-top:",[0,52],";position:relative}\n.",[1],"no-pwd-line{background-color:#ddd;height:1px;position:absolute;top:0;transform:scaleY(.5);width:",[0,622],"}\n.",[1],"tips{color:#999;font-size:",[0,24],"}\n.",[1],"btn{background:#3187f5;border-radius:",[0,40],";color:#fff;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;height:",[0,72],";line-height:",[0,72],";text-align:center;width:",[0,200],"}\n.",[1],"ciphertext{padding-top:",[0,5],"}\n",],undefined,{path:"./hotel-roomService/pkg/customer/roomCard/wifi/components/connected-wifi-info/index.wxss"});
}