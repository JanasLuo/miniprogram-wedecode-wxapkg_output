$gwx79_XC_121=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_121 || [];
function gz$gwx79_XC_121_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_121_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_121_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_121_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'noop'])
Z([3,'take-photo'])
Z([3,'closeEvent'])
Z([3,'back-icon'])
Z([3,'take-photo-main'])
Z([3,'desc'])
Z([3,' 请将身份证人像面与边框对齐 '])
Z([3,'camera-main'])
Z([[7],[3,'cameraShow']])
Z([3,'error'])
Z([3,'camera'])
Z([3,'back'])
Z([3,'auto'])
Z([3,'camera-mask'])
Z([3,'https://p0.meituan.net/travelcube/e0a9bda13046174e91fcb88ba1110cba26729.png'])
Z([3,'bottom-area'])
Z([3,'no-image'])
Z([3,'choosePhoto'])
Z([3,'choose-photo-btn'])
Z([3,'btn'])
Z([3,'text'])
Z([3,'相册'])
Z([3,'takePhoto'])
Z([3,'take-photo-btn'])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_121_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_121_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_121=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_121=true;
var x=['./ticketOrderDetail/pages/order/components/take-photo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_121_1()
var c4YB=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var h5YB=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
_(c4YB,h5YB)
var o6YB=_n('view')
_rz(z,o6YB,'class',4,e,s,gg)
var c7YB=_n('view')
_rz(z,c7YB,'class',5,e,s,gg)
var o8YB=_oz(z,6,e,s,gg)
_(c7YB,o8YB)
_(o6YB,c7YB)
var l9YB=_n('view')
_rz(z,l9YB,'class',7,e,s,gg)
var a0YB=_v()
_(l9YB,a0YB)
if(_oz(z,8,e,s,gg)){a0YB.wxVkey=1
var tAZB=_mz(z,'camera',['binderror',9,'class',1,'devicePosition',2,'flash',3],[],e,s,gg)
_(a0YB,tAZB)
}
var eBZB=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(l9YB,eBZB)
a0YB.wxXCkey=1
_(o6YB,l9YB)
_(c4YB,o6YB)
var bCZB=_n('view')
_rz(z,bCZB,'class',15,e,s,gg)
var oDZB=_n('view')
_rz(z,oDZB,'class',16,e,s,gg)
var xEZB=_mz(z,'view',['bindtap',17,'class',1],[],e,s,gg)
var oFZB=_n('view')
_rz(z,oFZB,'class',19,e,s,gg)
_(xEZB,oFZB)
var fGZB=_n('view')
_rz(z,fGZB,'class',20,e,s,gg)
var cHZB=_oz(z,21,e,s,gg)
_(fGZB,cHZB)
_(xEZB,fGZB)
_(oDZB,xEZB)
var hIZB=_mz(z,'view',['bindtap',22,'class',1],[],e,s,gg)
_(oDZB,hIZB)
_(bCZB,oDZB)
_(c4YB,bCZB)
_(r,c4YB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_121";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_121();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/pages/order/components/take-photo/index.wxml'] = [$gwx79_XC_121, './ticketOrderDetail/pages/order/components/take-photo/index.wxml'];else __wxAppCode__['ticketOrderDetail/pages/order/components/take-photo/index.wxml'] = $gwx79_XC_121( './ticketOrderDetail/pages/order/components/take-photo/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['ticketOrderDetail/pages/order/components/take-photo/index.wxss'] = setCssToHead([".",[1],"take-photo{background-color:#363636;bottom:0;color:#fff;left:0;position:fixed;right:0;top:0;z-index:1000}\n.",[1],"take-photo .",[1],"back-icon{background-image:url(\x22data:image/svg+xml;utf8,%3Csvg%20width%3D%2210%22%20height%3D%2218%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M9.707%2016.293a1%201%200%2001-1.414%201.414l-8-8a1%201%200%20010-1.414l8-8a1%201%200%20011.414%201.414L2.414%209l7.293%207.293z%22%20fill%3D%22%23FFF%22%20fill-rule%3D%22nonzero%22%2F%3E%3C%2Fsvg%3E\x22);background-repeat:no-repeat;background-size:",[0,20]," ",[0,38],";height:",[0,38],";margin:",[0,200]," auto 0 ",[0,38],";padding-right:",[0,40],";width:",[0,60],"}\n.",[1],"take-photo-main{height:",[0,512],";left:50%;margin-left:",[0,-337],";position:absolute;top:",[0,350],";width:",[0,674],"}\n.",[1],"take-photo-main .",[1],"desc{font-size:",[0,40],";padding-bottom:",[0,44],";text-align:center}\n.",[1],"take-photo-main .",[1],"camera,.",[1],"take-photo-main .",[1],"camera-mask,.",[1],"take-photo-main .",[1],"image{bottom:0;height:",[0,420],";left:0;position:absolute;width:",[0,674],"}\n.",[1],"take-photo-main .",[1],"camera-main{height:",[0,420],";position:relative;width:",[0,674],"}\n.",[1],"take-photo-main .",[1],"camera-main .",[1],"camera-mask{z-index:6}\n.",[1],"take-photo-main .",[1],"image{max-height:",[0,420],"!important;max-width:",[0,674],"!important}\n.",[1],"take-photo .",[1],"bottom-area{bottom:0;line-height:1.4;position:absolute;width:100%}\n.",[1],"take-photo .",[1],"bottom-area .",[1],"no-image{align-items:center;display:flex;height:",[0,288],";padding:",[0,48],";width:100%}\n.",[1],"take-photo .",[1],"bottom-area .",[1],"no-image .",[1],"choose-photo-btn{align-items:center;display:flex;flex-direction:column;height:",[0,116],";justify-content:space-between}\n.",[1],"take-photo .",[1],"bottom-area .",[1],"no-image .",[1],"choose-photo-btn .",[1],"btn{background-image:url(\x22data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjMiIGhlaWdodD0iMTkiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMSAxKSIgc3Ryb2tlPSIjRkZGIiBzdHJva2Utd2lkdGg9IjEuNSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMjAuMjc0IDE0LjI5MWMwIDEuNDg0LTEuMzQzIDIuNjg3LTMgMi42ODdoLTE0Yy0xLjY1NyAwLTMtMS4yMDMtMy0yLjY4N1YzLjE1YzAtMS40ODQgMS4zNDMtMi42ODcgMy0yLjY4N2gxNGEzIDMgMCAwIDEgMyAzdjEwLjgyOGgwek0yLjM5IDEuMTc4bDE2LjExMiAxNS4wNTdNOC4yNSAxNi43NWw1LTUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxlbGxpcHNlIGN4PSI1LjI1IiBjeT0iMTIuMjE4IiByeD0iMS4zMzYiIHJ5PSIxLjM0MyIvPjwvZz48L3N2Zz4\x3d\x22);background-position-x:50%;background-repeat:no-repeat;background-size:contain;height:",[0,56],";width:",[0,56],"}\n.",[1],"take-photo .",[1],"bottom-area .",[1],"no-image .",[1],"choose-photo-btn .",[1],"text{color:#fff;font-size:",[0,36],"}\n.",[1],"take-photo .",[1],"bottom-area .",[1],"no-image .",[1],"take-photo-btn{background-image:url(\x22data:image/svg+xml;utf8,%3Csvg%20width%3D%2262%22%20height%3D%2262%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Ccircle%20stroke%3D%22%23FFF%22%20stroke-width%3D%225%22%20cx%3D%2231%22%20cy%3D%2231%22%20r%3D%2228.5%22%2F%3E%3Ccircle%20fill%3D%22%23FFF%22%20cx%3D%2231%22%20cy%3D%2231%22%20r%3D%2222.963%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E\x22);background-repeat:no-repeat;background-size:contain;height:",[0,192],";left:50%;position:absolute;transform:translateX(-50%);width:",[0,192],"}\n.",[1],"take-photo .",[1],"bottom-area .",[1],"has-image{color:#fff;display:flex;font-size:",[0,28],";justify-content:space-between;padding:",[0,82]," ",[0,48],"}\n.",[1],"take-photo .",[1],"bottom-area .",[1],"has-image .",[1],"submit-image-btn{font-weight:700}\n",],undefined,{path:"./ticketOrderDetail/pages/order/components/take-photo/index.wxss"});
}