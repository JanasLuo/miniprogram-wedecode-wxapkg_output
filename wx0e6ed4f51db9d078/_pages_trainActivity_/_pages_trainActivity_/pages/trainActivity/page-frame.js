var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/trainActivity/robshareMidPage/index',{"navigationBarTitleText":"携程抢票","navigationBarBackgroundColor":"#2884FF","usingComponents":{"custom-wrapper":"../../../taroBase/custom-wrapper","comp":"../../../taroBase/comp","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/trainActivity/share/index',{"navigationBarTitleText":"分享","navigationStyle":"custom","usingComponents":{"authorization-float":"../../../cwx/component/authorizationFloat/index","perinfo-protect-float":"../../../cwx/component/perInfoProtectFloat/index","custom-wrapper":"../../../taroBase/custom-wrapper","comp":"../../../taroBase/comp","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/trainActivity/taroLanding1/taroLanding1',{"usingComponents":{"custom-wrapper":"../../../taroBase/custom-wrapper","comp":"../../../taroBase/comp","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/trainActivity/taroLanding2/taroLanding2',{"usingComponents":{"custom-wrapper":"../../../taroBase/custom-wrapper","comp":"../../../taroBase/comp","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/trainActivity/taroLanding3/taroLanding3',{"usingComponents":{"custom-wrapper":"../../../taroBase/custom-wrapper","comp":"../../../taroBase/comp","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/trainActivity/taroLanding4/taroLanding4',{"usingComponents":{"custom-wrapper":"../../../taroBase/custom-wrapper","comp":"../../../taroBase/comp","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/trainActivity/taroLanding5/taroLanding5',{"usingComponents":{"custom-wrapper":"../../../taroBase/custom-wrapper","comp":"../../../taroBase/comp","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/trainActivity/twebview/index',{"usingComponents":{"custom-wrapper":"../../../taroBase/custom-wrapper","comp":"../../../taroBase/comp","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/trainActivity/videoNumMidPage/index',{"navigationBarTitleText":"视频号唤醒","navigationBarBackgroundColor":"#EDEDED","usingComponents":{"custom-wrapper":"../../../taroBase/custom-wrapper","comp":"../../../taroBase/comp","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/trainActivity/videotask/index',{"navigationBarTitleText":"视频号任务","navigationStyle":"custom","usingComponents":{"authorization-float":"../../../cwx/component/authorizationFloat/index","perinfo-protect-float":"../../../cwx/component/perInfoProtectFloat/index","custom-wrapper":"../../../taroBase/custom-wrapper","comp":"../../../taroBase/comp","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addTemplateDependencies("pages/trainActivity/robshareMidPage/index",["taroBase/base"]);__wxCodeSpace__.addTemplateDependencies("pages/trainActivity/share/index",["taroBase/base"]);__wxCodeSpace__.addTemplateDependencies("pages/trainActivity/taroLanding1/taroLanding1",["taroBase/base"]);__wxCodeSpace__.addTemplateDependencies("pages/trainActivity/taroLanding2/taroLanding2",["taroBase/base"]);__wxCodeSpace__.addTemplateDependencies("pages/trainActivity/taroLanding3/taroLanding3",["taroBase/base"]);__wxCodeSpace__.addTemplateDependencies("pages/trainActivity/taroLanding4/taroLanding4",["taroBase/base"]);__wxCodeSpace__.addTemplateDependencies("pages/trainActivity/taroLanding5/taroLanding5",["taroBase/base"]);__wxCodeSpace__.addTemplateDependencies("pages/trainActivity/twebview/index",["taroBase/base"]);__wxCodeSpace__.addTemplateDependencies("pages/trainActivity/videoNumMidPage/index",["taroBase/base"]);__wxCodeSpace__.addTemplateDependencies("pages/trainActivity/videotask/index",["taroBase/base"]);__wxCodeSpace__.enableCodeChunk();__wxCodeSpace__.initializeCodeChunk("pages/trainActivity/chunk_0",["pages/trainActivity/robshareMidPage/index"]);__wxCodeSpace__.initializeCodeChunk("pages/trainActivity/chunk_1",["pages/trainActivity/share/index"]);__wxCodeSpace__.initializeCodeChunk("pages/trainActivity/chunk_2",["pages/trainActivity/taroLanding1/taroLanding1"]);__wxCodeSpace__.initializeCodeChunk("pages/trainActivity/chunk_3",["pages/trainActivity/taroLanding2/taroLanding2"]);__wxCodeSpace__.initializeCodeChunk("pages/trainActivity/chunk_4",["pages/trainActivity/taroLanding3/taroLanding3"]);__wxCodeSpace__.initializeCodeChunk("pages/trainActivity/chunk_5",["pages/trainActivity/taroLanding4/taroLanding4"]);__wxCodeSpace__.initializeCodeChunk("pages/trainActivity/chunk_6",["pages/trainActivity/taroLanding5/taroLanding5"]);__wxCodeSpace__.initializeCodeChunk("pages/trainActivity/chunk_7",["pages/trainActivity/twebview/index"]);__wxCodeSpace__.initializeCodeChunk("pages/trainActivity/chunk_8",["pages/trainActivity/videoNumMidPage/index"]);__wxCodeSpace__.initializeCodeChunk("pages/trainActivity/chunk_9",["pages/trainActivity/videotask/index"]);var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx60 || [];
__WXML_GLOBAL__.ops_set.$gwx60=z;
__WXML_GLOBAL__.ops_init.$gwx60=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx60();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/trainActivity/taroCommon.wxss'))__COMMON_STYLESHEETS__['./pages/trainActivity/taroCommon.wxss']=[".",[1],"popup{position:fixed;-webkit-transition:all .4s ease-in-out;transition:all .4s ease-in-out;z-index:1}\n.",[1],"popup.",[1],"botm{bottom:0;left:0;right:0;top:auto;-webkit-transform:translate3d(0,200%,0);transform:translate3d(0,200%,0);z-index:1000}\n.",[1],"popup.",[1],"botm.",[1],"active{-webkit-transform:translateZ(0);transform:translateZ(0)}\n.",[1],"popup.",[1],"mid{-ms-flex-align:center;-ms-flex-pack:center;-webkit-align-items:center;align-items:center;bottom:0;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-justify-content:center;justify-content:center;left:0;opacity:0;right:0;top:0;-webkit-transform:translate3d(0,",[0,-20],",0);transform:translate3d(0,",[0,-20],",0);z-index:-1}\n.",[1],"popup.",[1],"mid.",[1],"active{opacity:1;-webkit-transform:translateZ(0);transform:translateZ(0);z-index:1000}\n.",[1],"popup-mask{background:transparent;bottom:0;left:0;pointer-events:none;position:fixed;right:0;top:0;-webkit-transition:all .4s ease-in-out;transition:all .4s ease-in-out;z-index:-1}\n.",[1],"popup-mask.",[1],"active{background-color:rgba(0,0,0,.6);pointer-events:all;z-index:960}\n",];
var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead([])();setCssToHead([],undefined,{path:"./pages/trainActivity/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/trainActivity/');$gwx60_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_0 || [];
function gz$gwx60_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_0=true;
var x=['./pages/trainActivity/robshareMidPage/index.wxml','../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_0_1()
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],1,1)
var xC=_v()
_(r,xC)
var oD=_oz(z,1,e,s,gg)
var fE=_gd(x[0],oD,e_,d_)
if(fE){
var cF=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[0],2,14)
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/trainActivity/robshareMidPage/index.wxml'] = [$gwx60_XC_0, './pages/trainActivity/robshareMidPage/index.wxml'];else __wxAppCode__['pages/trainActivity/robshareMidPage/index.wxml'] = $gwx60_XC_0( './pages/trainActivity/robshareMidPage/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/trainActivity/robshareMidPage/index.wxss'] = setCssToHead([[2,"./pages/trainActivity/taroCommon.wxss"],],undefined,{path:"./pages/trainActivity/robshareMidPage/index.wxss"});
}$gwx60_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_1 || [];
function gz$gwx60_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_1=true;
var x=['./pages/trainActivity/share/index.wxml','../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_1_1()
var oH=e_[x[0]].i
_ai(oH,x[1],e_,x[0],1,1)
var cI=_v()
_(r,cI)
var oJ=_oz(z,1,e,s,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],2,14)
oH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/trainActivity/share/index.wxml'] = [$gwx60_XC_1, './pages/trainActivity/share/index.wxml'];else __wxAppCode__['pages/trainActivity/share/index.wxml'] = $gwx60_XC_1( './pages/trainActivity/share/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/trainActivity/share/index.wxss'] = setCssToHead([[2,"./pages/trainActivity/taroCommon.wxss"],".",[1],"share-page,body{background-color:#c6c1c1;height:100%;width:100%}\n.",[1],"share-page-new{background-color:#000;background-repeat:no-repeat;min-height:100vh;width:100%}\n.",[1],"title-text{pointer-events:none;right:0}\n.",[1],"img-box,.",[1],"title-text{left:0;position:absolute}\n.",[1],"img-box{-webkit-overflow-scrolling:touch;-webkit-box-sizing:border-box;box-sizing:border-box;display:table;height:100%;overflow-y:auto;padding:0 ",[0,36]," ",[0,140],";top:0;width:100%}\n.",[1],"img-mid{display:table-cell;vertical-align:middle}\n.",[1],"img{width:100%}\n.",[1],"btn-box{bottom:0;height:",[0,140],";left:0;position:fixed;right:0;text-align:center}\n.",[1],"btn-save,.",[1],"btn-share{border-radius:",[0,88],";display:inline-block;font-size:",[0,36],";height:",[0,88],";line-height:",[0,88],";margin:",[0,10]," ",[0,20],";width:",[0,280],"}\n.",[1],"btn-save::after,.",[1],"btn-share::after{border:0}\n.",[1],"main-box{height:auto;width:100%}\n.",[1],"navbar{-ms-flex-align:center;-webkit-align-items:center;align-items:center;display:-webkit-flex;display:-ms-flexbox;display:flex;height:100%;position:relative}\n.",[1],"navbar .",[1],"action{background-color:initial;height:auto;margin-left:",[0,30],";width:auto}\n.",[1],"img-back-btn{background-color:initial;bottom:0;left:0;top:0;width:",[0,48],"}\n.",[1],"img-back-btn,.",[1],"img-box-new{display:-webkit-flex;display:-ms-flexbox;display:flex}\n.",[1],"img-box-new{-webkit-overflow-scrolling:touch;-webkit-box-sizing:border-box;box-sizing:border-box;-webkit-flex-flow:column;-ms-flex-flow:column;flex-flow:column;height:auto;overflow-y:auto;padding:0 6.4%;position:relative;-webkit-transition:all 0s;transition:all 0s;width:100%}\n.",[1],"img-box-new,.",[1],"img-mid-new{-ms-flex-pack:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"img-mid-new{display:-webkit-flex;display:-ms-flexbox;display:flex}\n.",[1],"img-new{border-radius:",[0,16],";margin-bottom:",[0,20],";width:100%}\n.",[1],"btn-box-new{height:auto;text-align:center}\n.",[1],"btn-box-content-new{gap:",[0,40],";margin-bottom:4vh}\n.",[1],"btn-box-content-new,.",[1],"btn-save-new,.",[1],"btn-share-new{-ms-flex-pack:center;-ms-flex-align:center;-webkit-align-items:center;align-items:center;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"btn-save-new,.",[1],"btn-share-new{-ms-flex-positive:1;border:",[0,6]," solid #fff;border-radius:",[0,88],";-webkit-flex-grow:1;flex-grow:1;font-size:",[0,34],";height:",[0,116],";margin-top:",[0,20],";width:50%}\n.",[1],"btn-save-new wx-Image,.",[1],"btn-share-new wx-Image{height:",[0,43],";margin-right:",[0,12],";width:",[0,43],"}\n.",[1],"btn-share-new{background-color:#03b86f;color:#fff}\n.",[1],"btn-save-new{background-color:#fea81c;color:#fff}\n.",[1],"btn-save-new::after,.",[1],"btn-share-new::after{border:0}\n.",[1],"banner-txt{font-size:",[0,28],";height:",[0,28],"}\n.",[1],"banner,.",[1],"banner-txt{background-color:#fff}\n.",[1],"banner{border-radius:",[0,10],";margin-top:",[0,10],";padding:",[0,5]," ",[0,3],"}\n.",[1],"tred{color:#ff4545}\n.",[1],"image-btn{background-color:initial;height:",[0,116],";margin-top:",[0,20],";width:50%}\n.",[1],"image-btn::after{border:none}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/trainActivity/share/index.wxss:1:2250)",{path:"./pages/trainActivity/share/index.wxss"});
}$gwx60_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_2 || [];
function gz$gwx60_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_2=true;
var x=['./pages/trainActivity/taroLanding1/taroLanding1.wxml','../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_2_1()
var eN=e_[x[0]].i
_ai(eN,x[1],e_,x[0],1,1)
var bO=_v()
_(r,bO)
var oP=_oz(z,1,e,s,gg)
var xQ=_gd(x[0],oP,e_,d_)
if(xQ){
var oR=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[0],2,14)
eN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/trainActivity/taroLanding1/taroLanding1.wxml'] = [$gwx60_XC_2, './pages/trainActivity/taroLanding1/taroLanding1.wxml'];else __wxAppCode__['pages/trainActivity/taroLanding1/taroLanding1.wxml'] = $gwx60_XC_2( './pages/trainActivity/taroLanding1/taroLanding1.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/trainActivity/taroLanding1/taroLanding1.wxss'] = setCssToHead([[2,"./pages/trainActivity/taroCommon.wxss"],],undefined,{path:"./pages/trainActivity/taroLanding1/taroLanding1.wxss"});
}$gwx60_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_3 || [];
function gz$gwx60_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_3=true;
var x=['./pages/trainActivity/taroLanding2/taroLanding2.wxml','../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_3_1()
var cT=e_[x[0]].i
_ai(cT,x[1],e_,x[0],1,1)
var hU=_v()
_(r,hU)
var oV=_oz(z,1,e,s,gg)
var cW=_gd(x[0],oV,e_,d_)
if(cW){
var oX=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[0],2,14)
cT.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/trainActivity/taroLanding2/taroLanding2.wxml'] = [$gwx60_XC_3, './pages/trainActivity/taroLanding2/taroLanding2.wxml'];else __wxAppCode__['pages/trainActivity/taroLanding2/taroLanding2.wxml'] = $gwx60_XC_3( './pages/trainActivity/taroLanding2/taroLanding2.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/trainActivity/taroLanding2/taroLanding2.wxss'] = setCssToHead([[2,"./pages/trainActivity/taroCommon.wxss"],],undefined,{path:"./pages/trainActivity/taroLanding2/taroLanding2.wxss"});
}$gwx60_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_4 || [];
function gz$gwx60_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_4=true;
var x=['./pages/trainActivity/taroLanding3/taroLanding3.wxml','../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_4_1()
var aZ=e_[x[0]].i
_ai(aZ,x[1],e_,x[0],1,1)
var t1=_v()
_(r,t1)
var e2=_oz(z,1,e,s,gg)
var b3=_gd(x[0],e2,e_,d_)
if(b3){
var o4=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
t1.wxXCkey=3
b3(o4,o4,t1,gg)
gg.f=cur_globalf
}
else _w(e2,x[0],2,14)
aZ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/trainActivity/taroLanding3/taroLanding3.wxml'] = [$gwx60_XC_4, './pages/trainActivity/taroLanding3/taroLanding3.wxml'];else __wxAppCode__['pages/trainActivity/taroLanding3/taroLanding3.wxml'] = $gwx60_XC_4( './pages/trainActivity/taroLanding3/taroLanding3.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/trainActivity/taroLanding3/taroLanding3.wxss'] = setCssToHead([[2,"./pages/trainActivity/taroCommon.wxss"],],undefined,{path:"./pages/trainActivity/taroLanding3/taroLanding3.wxss"});
}$gwx60_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_5 || [];
function gz$gwx60_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_5=true;
var x=['./pages/trainActivity/taroLanding4/taroLanding4.wxml','../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_5_1()
var o6=e_[x[0]].i
_ai(o6,x[1],e_,x[0],1,1)
var f7=_v()
_(r,f7)
var c8=_oz(z,1,e,s,gg)
var h9=_gd(x[0],c8,e_,d_)
if(h9){
var o0=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
f7.wxXCkey=3
h9(o0,o0,f7,gg)
gg.f=cur_globalf
}
else _w(c8,x[0],2,14)
o6.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/trainActivity/taroLanding4/taroLanding4.wxml'] = [$gwx60_XC_5, './pages/trainActivity/taroLanding4/taroLanding4.wxml'];else __wxAppCode__['pages/trainActivity/taroLanding4/taroLanding4.wxml'] = $gwx60_XC_5( './pages/trainActivity/taroLanding4/taroLanding4.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/trainActivity/taroLanding4/taroLanding4.wxss'] = setCssToHead([[2,"./pages/trainActivity/taroCommon.wxss"],],undefined,{path:"./pages/trainActivity/taroLanding4/taroLanding4.wxss"});
}$gwx60_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_6 || [];
function gz$gwx60_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_6=true;
var x=['./pages/trainActivity/taroLanding5/taroLanding5.wxml','../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_6_1()
var oBB=e_[x[0]].i
_ai(oBB,x[1],e_,x[0],1,1)
var lCB=_v()
_(r,lCB)
var aDB=_oz(z,1,e,s,gg)
var tEB=_gd(x[0],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[0],2,14)
oBB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/trainActivity/taroLanding5/taroLanding5.wxml'] = [$gwx60_XC_6, './pages/trainActivity/taroLanding5/taroLanding5.wxml'];else __wxAppCode__['pages/trainActivity/taroLanding5/taroLanding5.wxml'] = $gwx60_XC_6( './pages/trainActivity/taroLanding5/taroLanding5.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/trainActivity/taroLanding5/taroLanding5.wxss'] = setCssToHead([[2,"./pages/trainActivity/taroCommon.wxss"],],undefined,{path:"./pages/trainActivity/taroLanding5/taroLanding5.wxss"});
}$gwx60_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_7 || [];
function gz$gwx60_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_7=true;
var x=['./pages/trainActivity/twebview/index.wxml','../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_7_1()
var oHB=e_[x[0]].i
_ai(oHB,x[1],e_,x[0],1,1)
var xIB=_v()
_(r,xIB)
var oJB=_oz(z,1,e,s,gg)
var fKB=_gd(x[0],oJB,e_,d_)
if(fKB){
var cLB=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
xIB.wxXCkey=3
fKB(cLB,cLB,xIB,gg)
gg.f=cur_globalf
}
else _w(oJB,x[0],2,14)
oHB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/trainActivity/twebview/index.wxml'] = [$gwx60_XC_7, './pages/trainActivity/twebview/index.wxml'];else __wxAppCode__['pages/trainActivity/twebview/index.wxml'] = $gwx60_XC_7( './pages/trainActivity/twebview/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/trainActivity/twebview/index.wxss'] = setCssToHead([[2,"./pages/trainActivity/taroCommon.wxss"],".",[1],"scan-pop .",[1],"btn-box{background-color:#fff;margin:",[0,48]," 0 0;padding:0}\n.",[1],"scan-pop .",[1],"btn-box .",[1],"btn-blue{background:#0080ff;border-radius:",[0,12],";color:#fff;font-size:",[0,34],";font-weight:700;height:",[0,98],";padding-top:",[0,2],";width:100%}\n.",[1],"scan-pop .",[1],"btn-box .",[1],"btn-line{background:#fff;border:",[0,2]," solid #0080ff;color:#0080ff}\n.",[1],"scan-pop .",[1],"btn-sms.",[1],"btn-box{margin:",[0,24]," 0 0;padding:0}\n.",[1],"scan-pop{background:url(https://pic.c-ctrip.com/train/wechat/pop-top-bg.png) no-repeat #fff;background-size:100% ",[0,184],";border-radius:",[0,16],";padding:",[0,48]," ",[0,40]," ",[0,40],";position:relative;text-align:center;width:",[0,600],"}\n.",[1],"scan-pop .",[1],"tit{color:#333;font-size:",[0,36],";font-weight:700;margin:0 ",[0,16]," ",[0,24],"}\n.",[1],"scan-pop .",[1],"sub{color:#666;margin:0 ",[0,16],"}\n.",[1],"icon-face-scan{background:url(https://images3.c-ctrip.com/train/wxapp/12306/icon-face-scan.png) no-repeat;background-size:cover;display:block;height:",[0,216],";margin:",[0,8]," auto ",[0,64],";width:",[0,220],"}\n.",[1],"grey-tips{background:#f6f8fa;border-radius:",[0,12],";font-size:",[0,34],";font-weight:700;line-height:",[0,100],";margin-top:",[0,24],"}\n.",[1],"more-scan-pop .",[1],"btn-box{background-color:#fff;margin:",[0,48]," 0 0;padding:0}\n.",[1],"more-scan-pop .",[1],"btn-box .",[1],"btn-blue{background:#0080ff;border-radius:",[0,12],";color:#fff;font-size:",[0,34],";font-weight:700;height:",[0,98],";padding-top:",[0,2],";width:100%}\n.",[1],"more-scan-pop .",[1],"btn-box .",[1],"btn-line{background:#fff;border:",[0,2]," solid #0080ff;color:#0080ff}\n.",[1],"more-scan-pop .",[1],"btn-sms.",[1],"btn-box{margin:",[0,24]," 0 0;padding:0}\n.",[1],"info{color:#999;font-size:",[0,24],";margin-top:",[0,32],";position:relative;text-align:left}\n.",[1],"info .",[1],"ifont-checkbox,.",[1],"info .",[1],"ifont-checked{color:#ccc;font-size:",[0,26],";margin-right:",[0,12],"}\n.",[1],"info .",[1],"tip{background:rgba(0,0,0,.7);border-radius:",[0,8],";bottom:0;color:#fff;font-size:",[0,26],";left:0;letter-spacing:",[0,-.16],";padding:",[0,16]," ",[0,24],";position:absolute;-webkit-transform:translate(",[0,-10],",120%);-ms-transform:translate(",[0,-10],",120%);transform:translate(",[0,-10],",120%)}\n.",[1],"info .",[1],"tip::before{border:",[0,10]," solid transparent;border-bottom-color:rgba(0,0,0,.7);content:\x22\x22;height:0;left:",[0,10],";position:absolute;top:",[0,-19],";width:0}\n.",[1],"ifont-closed{bottom:",[0,-112],";color:#fff;font-size:",[0,56],";height:",[0,56],";left:50%;line-height:",[0,56],";position:absolute;-webkit-transform:translateX(-50%);-ms-transform:translateX(-50%);transform:translateX(-50%);width:",[0,56],"}\n.",[1],"more-scan-pop{background:url(https://pic.c-ctrip.com/train/wechat/pop-top-bg.png) no-repeat #fff;background-size:100% ",[0,184],";border-radius:",[0,16],";padding:",[0,48]," ",[0,40]," ",[0,40],";position:relative;text-align:center;width:",[0,600],"}\n.",[1],"more-scan-pop .",[1],"text-face-scan{font-size:",[0,30],"}\n.",[1],"more-scan-pop .",[1],"tit{color:#333;font-size:",[0,36],";font-weight:700;margin:0 ",[0,16]," ",[0,24],"}\n.",[1],"more-scan-pop .",[1],"sub{color:#666;margin:0 ",[0,16],"}\n.",[1],"login12306-pop{background-color:#eef1f6;border-radius:",[0,32]," ",[0,32]," 0 0;overflow:hidden;padding:",[0,164]," 0 calc(",[0,48]," + env(safe-area-inset-bottom));position:relative}\n.",[1],"login12306-pop-hd{background:-webkit-gradient(linear,left bottom,left top,from(#eef1f6),to(#cbe8ff));background:-webkit-linear-gradient(bottom,#eef1f6,#cbe8ff);background:linear-gradient(0deg,#eef1f6,#cbe8ff);-webkit-box-sizing:border-box;box-sizing:border-box;height:",[0,376],";left:0;line-height:1;padding:",[0,40]," ",[0,36]," 0;position:absolute;text-align:left;top:0;width:100%}\n.",[1],"login12306-pop-hd .",[1],"tit{color:#333;font-size:",[0,40],";font-weight:600;letter-spacing:",[0,.76],";margin-bottom:",[0,14],"}\n.",[1],"login12306-pop-hd .",[1],"sub{color:#999;font-size:",[0,26],";letter-spacing:",[0,-.16],"}\n.",[1],"login12306-pop-hd .",[1],"ifont-closed-line{color:#666;font-size:",[0,26],";padding:",[0,20],";position:absolute;right:",[0,10],";top:",[0,10],"}\n.",[1],"login12306-pop-hd::before{background-image:url(https://images3.c-ctrip.com/train/2022/app/8.52/xiaochengxu/denglu/img-denglu@3x.png);background-repeat:no-repeat;background-size:contain;content:\x22\x22;height:",[0,200],";position:absolute;right:",[0,56],";top:",[0,16],";width:",[0,200],"}\n.",[1],"login12306-pop-bd{background-color:#fff;border-radius:",[0,16],";-webkit-box-sizing:border-box;box-sizing:border-box;margin:0 ",[0,16],";padding:",[0,16]," ",[0,32]," ",[0,40],";position:relative;z-index:1}\n.",[1],"login12306-pop-bd .",[1],"input-box{max-height:",[0,108],";overflow:hidden;-webkit-transition:all .2s ease;transition:all .2s ease}\n.",[1],"login12306-pop-bd .",[1],"input-box.",[1],"active{max-height:",[0,400],";overflow:inherit}\n.",[1],"login12306-pop-bd .",[1],"input-item{-ms-flex-align:center;-webkit-align-items:center;align-items:center;border-bottom:",[0,2]," solid #e4e4e4;display:-webkit-flex;display:-ms-flexbox;display:flex;height:",[0,106],";position:relative}\n.",[1],"login12306-pop-bd .",[1],"input-item .",[1],"input-pwd,.",[1],"login12306-pop-bd .",[1],"input-item .",[1],"input-text{color:#333;-webkit-flex:1;-ms-flex:1;flex:1;font-size:",[0,34],";font-weight:500;height:100%;letter-spacing:",[0,-.82],";line-height:",[0,106],"}\n.",[1],"login12306-pop-bd .",[1],"input-item .",[1],"icon-eyecloed,.",[1],"login12306-pop-bd .",[1],"input-item .",[1],"icon-eyeopen{background-size:contain;cursor:pointer;height:",[0,30],";margin:0 ",[0,32],";width:",[0,30],"}\n.",[1],"login12306-pop-bd .",[1],"input-item .",[1],"icon-eyeopen{background-image:url(https://images3.c-ctrip.com/train/activity/ctrip-order-static/eye-open.png)}\n.",[1],"login12306-pop-bd .",[1],"input-item .",[1],"icon-eyecloed{background-image:url(https://images3.c-ctrip.com/train/activity/ctrip-order-static/eye-closed.png)}\n.",[1],"login12306-pop-bd .",[1],"input-item .",[1],"btn-forget{border-left:",[0,2]," solid #e4e4e4;-webkit-box-sizing:border-box;box-sizing:border-box;color:#999;font-size:",[0,26],";height:",[0,38],";line-height:",[0,38],";text-align:right;width:",[0,152],"}\n.",[1],"login12306-pop-bd .",[1],"input-item .",[1],"ifont-clean{bottom:0;color:#ccc;font-size:",[0,28],";line-height:",[0,32],";padding:",[0,14],";position:absolute;right:",[0,-14],";-webkit-transform:translateY(-50%);-ms-transform:translateY(-50%);transform:translateY(-50%);z-index:3}\n.",[1],"login12306-pop-bd .",[1],"detail-info{-ms-flex-pack:justify;font-size:",[0,26],";-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,24]," 0 ",[0,72],";-webkit-transition:padding .2s ease;transition:padding .2s ease}\n.",[1],"login12306-pop-bd .",[1],"detail-info,.",[1],"login12306-pop-bd .",[1],"detail-info .",[1],"protocol,.",[1],"login12306-pop-bd .",[1],"detail-info .",[1],"remember{-ms-flex-align:center;-webkit-align-items:center;align-items:center;display:-webkit-flex;display:-ms-flexbox;display:flex}\n.",[1],"login12306-pop-bd .",[1],"detail-info .",[1],"protocol,.",[1],"login12306-pop-bd .",[1],"detail-info .",[1],"remember{color:#999;position:relative}\n.",[1],"login12306-pop-bd .",[1],"detail-info .",[1],"ifont-checkbox,.",[1],"login12306-pop-bd .",[1],"detail-info .",[1],"ifont-checked{color:#ccc;font-size:",[0,26],";padding:",[0,12]," ",[0,12]," ",[0,12]," 0}\n.",[1],"login12306-pop-bd .",[1],"detail-info .",[1],"tip{background:rgba(0,0,0,.7);border-radius:",[0,8],";bottom:0;color:#fff;font-size:",[0,26],";left:0;letter-spacing:",[0,-.16],";padding:",[0,16]," ",[0,24],";position:absolute;-webkit-transform:translate(",[0,-10],",120%);-ms-transform:translate(",[0,-10],",120%);transform:translate(",[0,-10],",120%);white-space:nowrap}\n.",[1],"login12306-pop-bd .",[1],"detail-info .",[1],"tip::before{border:",[0,10]," solid transparent;border-bottom-color:rgba(0,0,0,.7);content:\x22\x22;height:0;left:",[0,10],";position:absolute;top:",[0,-20],";width:0}\n.",[1],"login12306-pop-bd .",[1],"detail-info.",[1],"no-tip{padding:",[0,24]," 0}\n.",[1],"login12306-pop-bd \x3e .",[1],"btn-box{margin-top:",[0,40],";text-align:center}\n.",[1],"login12306-pop-bd \x3e .",[1],"btn-box .",[1],"btn-submit{background:-webkit-gradient(linear,right top,left top,from(#0076f5),to(#00a7fa));background:-webkit-linear-gradient(right,#0076f5,#00a7fa);background:linear-gradient(-90deg,#0076f5,#00a7fa);border-radius:",[0,8],";color:#fff;font-size:",[0,34],";font-weight:600;height:",[0,88],";letter-spacing:",[0,-.82],";line-height:",[0,88],";margin-bottom:",[0,32],";width:100%}\n.",[1],"login12306-pop-bd \x3e .",[1],"btn-box .",[1],"txt{font-size:",[0,26],";letter-spacing:",[0,-.16],";line-height:",[0,26],"}\n.",[1],"login12306-pop-bd \x3e .",[1],"btn-box .",[1],"txt.",[1],"noios{-ms-flex-align:center;-ms-flex-pack:center;-webkit-align-items:center;align-items:center;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"login12306-pop-bd \x3e .",[1],"btn-box .",[1],"txt .",[1],"ifont-arr{font-size:",[0,18],";line-height:",[0,26],";margin-left:",[0,6],";vertical-align:",[0,3],"}\n.",[1],"login12306-pop-bd.",[1],"pkg{-ms-flex-align:center;-ms-flex-pack:justify;-webkit-align-items:center;align-items:center;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,24],";padding:",[0,32],"}\n.",[1],"login12306-pop-bd.",[1],"pkg .",[1],"img{height:",[0,68],";margin-right:",[0,20],";width:",[0,68],"}\n.",[1],"login12306-pop-bd.",[1],"pkg .",[1],"cont{-ms-flex-pack:center;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;gap:",[0,8],";-webkit-justify-content:center;justify-content:center;margin-right:auto}\n.",[1],"login12306-pop-bd.",[1],"pkg .",[1],"cont .",[1],"tit{color:#333;font-size:",[0,34],";font-weight:600;line-height:",[0,42],"}\n.",[1],"login12306-pop-bd.",[1],"pkg .",[1],"cont .",[1],"tit .",[1],"price{font-size:",[0,24],";font-weight:400;margin-left:",[0,8],"}\n.",[1],"login12306-pop-bd.",[1],"pkg .",[1],"cont .",[1],"sub{color:#999;font-size:",[0,26],"}\n.",[1],"login12306-pop-bd.",[1],"pkg .",[1],"btn-pkg{background:-webkit-gradient(linear,right top,left top,from(#0076f5),to(#00a7fa));background:-webkit-linear-gradient(right,#0076f5,#00a7fa);background:linear-gradient(-90deg,#0076f5,#00a7fa);border-radius:",[0,4],";color:#fff;font-size:",[0,26],";font-weight:600;height:",[0,60],";line-height:",[0,60],";margin:0;padding:0;width:",[0,152],"}\n.",[1],"blue{color:#0085fe!important}\n.",[1],"placeHolder{color:#bbb!important;font-weight:400}\n@font-face{font-family:train-iconfont;src:url(https://images3.c-ctrip.com/train/train-wechat/font_1270175_r08s4prlsfg.ttf) format(\x22truetype\x22)}\n[class*\x3d\x22 ifont-\x22],[class^\x3difont-]{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;display:inline-block;font-family:train-iconfont!important;font-style:normal;vertical-align:middle}\n.",[1],"ifont-add:before{content:\x22\\e7f8\x22;font-family:train-iconfont}\n.",[1],"ifont-checkbox:before{content:\x22\\e7ff\x22;font-family:train-iconfont}\n.",[1],"ifont-checked:before{content:\x22\\e7fa\x22;font-family:train-iconfont}\n.",[1],"ifont-checkcircled:before{content:\x22\\e7f9\x22;font-family:train-iconfont}\n.",[1],"ifont-radioed:before{content:\x22\\e6a4\x22;font-family:train-iconfont}\n.",[1],"ifont-del:before{content:\x22\\e7fb\x22;font-family:train-iconfont}\n.",[1],"ifont-detail:before{content:\x22\\e7fc\x22}\n.",[1],"ifont-arr:before{content:\x22\\e7fd\x22;font-family:train-iconfont}\n.",[1],"ifont-cert:before{content:\x22\\e7fe\x22;font-family:train-iconfont}\n.",[1],"ifont-closed:before{content:\x22\\e800\x22;font-family:train-iconfont}\n.",[1],"ifont-edit:before{content:\x22\\e801\x22;font-family:train-iconfont}\n.",[1],"ifont-wechat:before{content:\x22\\e802\x22;font-family:train-iconfont}\n.",[1],"ifont-triangle:before{content:\x22\\e803\x22;font-family:train-iconfont}\n.",[1],"ifont-clean:before{content:\x22\\e804\x22;font-family:train-iconfont}\n.",[1],"ifont-screen:before{content:\x22\\e805\x22;font-family:train-iconfont}\n.",[1],"ifont-filtercheck:before{content:\x22\\e806\x22;font-family:train-iconfont}\n.",[1],"ifont-qun:before{content:\x22\\e813\x22;font-family:train-iconfont}\n.",[1],"ifont-pyq:before{content:\x22\\e814\x22;font-family:train-iconfont}\n.",[1],"ifont-on:before{content:\x22\\e841\x22;font-family:train-iconfont}\n.",[1],"ifont-select:before{content:\x22\\e834\x22;font-family:train-iconfont}\n.",[1],"ifont-tips:before{content:\x22\\e73a\x22}\n.",[1],"ifont-qus:before{content:\x22\\e84a\x22;font-family:train-iconfont}\n.",[1],"ifont-horn:before{content:\x22\\e84b\x22;font-family:train-iconfont}\n.",[1],"ifont-railway:before{content:\x22\\e850\x22;font-family:train-iconfont}\n.",[1],"ifont-wechat-w:before{content:\x22\\e854\x22;font-family:train-iconfont}\n.",[1],"ifont-closed-line:before{content:\x22\\e86e\x22;font-family:train-iconfont}\n.",[1],"ifont-refresh:before{content:\x22\\e870\x22;font-family:train-iconfont}\n.",[1],"ifont-menu:before{content:\x22\\e87c\x22;font-family:train-iconfont}\n.",[1],"ifont-more:before{content:\x22\\e891\x22;font-family:train-iconfont}\n.",[1],"ifont-gou:before{content:\x22\\e890\x22;font-family:train-iconfont}\n.",[1],"ifont-invite:before{content:\x22\\e899\x22;font-family:train-iconfont}\n.",[1],"ifont-lead:before{content:\x22\\e89a\x22;font-family:train-iconfont}\n.",[1],"ifont-detail:before{content:\x22\\e898\x22;font-family:train-iconfont}\n.",[1],"ifont-back:before{content:\x22\\e897\x22;font-family:train-iconfont}\n.",[1],"ifont-local:before{content:\x22\\e89b\x22;font-family:train-iconfont}\n.",[1],"ifont-gou2:before{content:\x22\\e89c\x22;font-family:train-iconfont}\n.",[1],"ifont-home:before{content:\x22\\e608\x22;font-family:train-iconfont}\n.",[1],"ifont-lock:before{content:\x22\\e8a9\x22;font-family:train-iconfont}\n.",[1],"ifont-numminus:before{content:\x22\\e8aa\x22;font-family:train-iconfont}\n.",[1],"ifont-numadd:before{content:\x22\\e8ab\x22;font-family:train-iconfont}\n.",[1],"ifont-scan:before{content:\x22\\e8b7\x22;font-family:train-iconfont}\n.",[1],"ifont-info::before{content:\x22\\e7fc\x22;font-family:train-iconfont}\n.",[1],"ifont-tips:before{content:\x22\\e855\x22;font-family:train-iconfont}\n.",[1],"ifont-zhida:before{content:\x22\\e884\x22;font-family:train-iconfont}\n.",[1],"ifont-seat:before{content:\x22\\e8ae\x22;font-family:train-iconfont}\n.",[1],"ifont-jifen:before{content:\x22\\e92f\x22;font-family:train-iconfont}\n.",[1],"ifont-gengkuai:before{content:\x22\\e930\x22;font-family:train-iconfont}\n.",[1],"ifont-contacts:before{content:\x22\\e931\x22;font-family:train-iconfont}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/trainActivity/twebview/index.wxss:1:9035)",{path:"./pages/trainActivity/twebview/index.wxss"});
}$gwx60_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_8 || [];
function gz$gwx60_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_8=true;
var x=['./pages/trainActivity/videoNumMidPage/index.wxml','../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_8_1()
var oNB=e_[x[0]].i
_ai(oNB,x[1],e_,x[0],1,1)
var cOB=_v()
_(r,cOB)
var oPB=_oz(z,1,e,s,gg)
var lQB=_gd(x[0],oPB,e_,d_)
if(lQB){
var aRB=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
cOB.wxXCkey=3
lQB(aRB,aRB,cOB,gg)
gg.f=cur_globalf
}
else _w(oPB,x[0],2,14)
oNB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/trainActivity/videoNumMidPage/index.wxml'] = [$gwx60_XC_8, './pages/trainActivity/videoNumMidPage/index.wxml'];else __wxAppCode__['pages/trainActivity/videoNumMidPage/index.wxml'] = $gwx60_XC_8( './pages/trainActivity/videoNumMidPage/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/trainActivity/videoNumMidPage/index.wxss'] = setCssToHead([[2,"./pages/trainActivity/taroCommon.wxss"],".",[1],"page,body{background-color:#fff}\n.",[1],"page{-ms-flex-align:center;-webkit-align-items:center;align-items:center;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column}\n.",[1],"title-pic{height:",[0,128],";margin-top:28.7%;width:",[0,128],"}\n.",[1],"title-txt{color:#111;font-size:",[0,34],";font-weight:400;margin-top:",[0,26],"}\n.",[1],"open-wechat-channel-btn{background-color:#00c353;margin-top:",[0,108],"}\n.",[1],"open-ctrip-application-btn,.",[1],"open-wechat-channel-btn{border-radius:",[0,8],";color:#fff;font-size:",[0,34],";font-weight:400;height:",[0,80],";letter-spacing:",[0,.6],";line-height:",[0,80],";text-align:center;width:",[0,368],"}\n.",[1],"open-ctrip-application-btn{background-color:#0086f6;margin-top:",[0,80],"}\n.",[1],"done-wrapper{-ms-flex-align:center;-webkit-align-items:center;align-items:center;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column}\n.",[1],"done-wrapper wx-image{margin-top:",[0,200],"}\n.",[1],"done-wrapper wx-text{color:#333;font-family:PingFangSC-Semibold;font-size:",[0,44],";font-weight:600;margin:",[0,28]," 0 ",[0,86],"}\n.",[1],"done-wrapper wx-button{background:-webkit-gradient(linear,right top,left top,color-stop(100%,#0076f5),color-stop(0,#00a7fa));background:-webkit-linear-gradient(right,#0076f5 100%,#00a7fa 0);background:linear-gradient(-90deg,#0076f5 100%,#00a7fa 0);border-radius:",[0,48],";color:#fff;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500;letter-spacing:",[0,0],";line-height:",[0,36],";padding:",[0,30]," ",[0,124],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/trainActivity/videoNumMidPage/index.wxss:1:1112)",{path:"./pages/trainActivity/videoNumMidPage/index.wxss"});
}$gwx60_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_9 || [];
function gz$gwx60_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_9=true;
var x=['./pages/trainActivity/videotask/index.wxml','../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_9_1()
var eTB=e_[x[0]].i
_ai(eTB,x[1],e_,x[0],1,1)
var bUB=_v()
_(r,bUB)
var oVB=_oz(z,1,e,s,gg)
var xWB=_gd(x[0],oVB,e_,d_)
if(xWB){
var oXB=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
bUB.wxXCkey=3
xWB(oXB,oXB,bUB,gg)
gg.f=cur_globalf
}
else _w(oVB,x[0],2,14)
eTB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/trainActivity/videotask/index.wxml'] = [$gwx60_XC_9, './pages/trainActivity/videotask/index.wxml'];else __wxAppCode__['pages/trainActivity/videotask/index.wxml'] = $gwx60_XC_9( './pages/trainActivity/videotask/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/trainActivity/videotask/index.wxss'] = setCssToHead([[2,"./pages/trainActivity/taroCommon.wxss"],"@font-face{font-family:train-iconfont;src:url(https://images3.c-ctrip.com/train/train-wechat/font_1270175_r08s4prlsfg.ttf) format(\x22truetype\x22)}\n[class*\x3d\x22 ifont-\x22],[class^\x3difont-]{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;display:inline-block;font-family:train-iconfont!important;font-style:normal;vertical-align:middle}\n.",[1],"ifont-add:before{content:\x22\\e7f8\x22;font-family:train-iconfont}\n.",[1],"ifont-checkbox:before{content:\x22\\e7ff\x22;font-family:train-iconfont}\n.",[1],"ifont-checked:before{content:\x22\\e7fa\x22;font-family:train-iconfont}\n.",[1],"ifont-checkcircled:before{content:\x22\\e7f9\x22;font-family:train-iconfont}\n.",[1],"ifont-radioed:before{content:\x22\\e6a4\x22;font-family:train-iconfont}\n.",[1],"ifont-del:before{content:\x22\\e7fb\x22;font-family:train-iconfont}\n.",[1],"ifont-detail:before{content:\x22\\e7fc\x22}\n.",[1],"ifont-arr:before{content:\x22\\e7fd\x22;font-family:train-iconfont}\n.",[1],"ifont-cert:before{content:\x22\\e7fe\x22;font-family:train-iconfont}\n.",[1],"ifont-closed:before{content:\x22\\e800\x22;font-family:train-iconfont}\n.",[1],"ifont-edit:before{content:\x22\\e801\x22;font-family:train-iconfont}\n.",[1],"ifont-wechat:before{content:\x22\\e802\x22;font-family:train-iconfont}\n.",[1],"ifont-triangle:before{content:\x22\\e803\x22;font-family:train-iconfont}\n.",[1],"ifont-clean:before{content:\x22\\e804\x22;font-family:train-iconfont}\n.",[1],"ifont-screen:before{content:\x22\\e805\x22;font-family:train-iconfont}\n.",[1],"ifont-filtercheck:before{content:\x22\\e806\x22;font-family:train-iconfont}\n.",[1],"ifont-qun:before{content:\x22\\e813\x22;font-family:train-iconfont}\n.",[1],"ifont-pyq:before{content:\x22\\e814\x22;font-family:train-iconfont}\n.",[1],"ifont-on:before{content:\x22\\e841\x22;font-family:train-iconfont}\n.",[1],"ifont-select:before{content:\x22\\e834\x22;font-family:train-iconfont}\n.",[1],"ifont-tips:before{content:\x22\\e73a\x22}\n.",[1],"ifont-qus:before{content:\x22\\e84a\x22;font-family:train-iconfont}\n.",[1],"ifont-horn:before{content:\x22\\e84b\x22;font-family:train-iconfont}\n.",[1],"ifont-railway:before{content:\x22\\e850\x22;font-family:train-iconfont}\n.",[1],"ifont-wechat-w:before{content:\x22\\e854\x22;font-family:train-iconfont}\n.",[1],"ifont-closed-line:before{content:\x22\\e86e\x22;font-family:train-iconfont}\n.",[1],"ifont-refresh:before{content:\x22\\e870\x22;font-family:train-iconfont}\n.",[1],"ifont-menu:before{content:\x22\\e87c\x22;font-family:train-iconfont}\n.",[1],"ifont-more:before{content:\x22\\e891\x22;font-family:train-iconfont}\n.",[1],"ifont-gou:before{content:\x22\\e890\x22;font-family:train-iconfont}\n.",[1],"ifont-invite:before{content:\x22\\e899\x22;font-family:train-iconfont}\n.",[1],"ifont-lead:before{content:\x22\\e89a\x22;font-family:train-iconfont}\n.",[1],"ifont-detail:before{content:\x22\\e898\x22;font-family:train-iconfont}\n.",[1],"ifont-back:before{content:\x22\\e897\x22;font-family:train-iconfont}\n.",[1],"ifont-local:before{content:\x22\\e89b\x22;font-family:train-iconfont}\n.",[1],"ifont-gou2:before{content:\x22\\e89c\x22;font-family:train-iconfont}\n.",[1],"ifont-home:before{content:\x22\\e608\x22;font-family:train-iconfont}\n.",[1],"ifont-lock:before{content:\x22\\e8a9\x22;font-family:train-iconfont}\n.",[1],"ifont-numminus:before{content:\x22\\e8aa\x22;font-family:train-iconfont}\n.",[1],"ifont-numadd:before{content:\x22\\e8ab\x22;font-family:train-iconfont}\n.",[1],"ifont-scan:before{content:\x22\\e8b7\x22;font-family:train-iconfont}\n.",[1],"ifont-info::before{content:\x22\\e7fc\x22;font-family:train-iconfont}\n.",[1],"ifont-tips:before{content:\x22\\e855\x22;font-family:train-iconfont}\n.",[1],"ifont-zhida:before{content:\x22\\e884\x22;font-family:train-iconfont}\n.",[1],"ifont-seat:before{content:\x22\\e8ae\x22;font-family:train-iconfont}\n.",[1],"ifont-jifen:before{content:\x22\\e92f\x22;font-family:train-iconfont}\n.",[1],"ifont-gengkuai:before{content:\x22\\e930\x22;font-family:train-iconfont}\n.",[1],"ifont-contacts:before{content:\x22\\e931\x22;font-family:train-iconfont}\n.",[1],"page,body{background-color:#f2f9fd}\n.",[1],"page{height:100%;width:100%}\n.",[1],"video-task{background:#3bbf78}\n.",[1],"video-task .",[1],"top-box{background:url(https://images3.c-ctrip.com/train/activity/20230111-ctrip-wecaht-channel-publish/bg.jpg) no-repeat 0 100%;background-size:100% ",[0,2030],";height:",[0,1900],";padding-top:calc(env(safe-area-inset-top));position:relative}\n.",[1],"trIcon{bottom:",[0,1552],";right:0;width:",[0,366],"}\n.",[1],"slogan,.",[1],"trIcon{position:absolute}\n.",[1],"slogan{bottom:",[0,1600],";height:",[0,236],";left:",[0,12],"}\n.",[1],"rule{position:fixed;right:0;top:calc(env(safe-area-inset-top) + ",[0,200],");width:",[0,50],";z-index:3}\n.",[1],"fixed-btn{-ms-flex-pack:justify;background:url(https://images3.c-ctrip.com/train/activity/20230111-ctrip-wecaht-channel-publish/btn-bg.png) no-repeat;background-size:100% 100%;border-radius:",[0,24],";bottom:",[0,58],";-webkit-box-shadow:0 ",[0,30]," ",[0,76]," rgba(14,161,81,.6);box-shadow:0 ",[0,30]," ",[0,76]," rgba(14,161,81,.6);height:",[0,104],";-webkit-justify-content:space-between;justify-content:space-between;left:",[0,36],";position:fixed;right:",[0,36],"}\n.",[1],"fixed-btn,.",[1],"fixed-btn-text{display:-webkit-flex;display:-ms-flexbox;display:flex}\n.",[1],"fixed-btn-text{-ms-flex-pack:end;-ms-flex-align:center;-webkit-align-items:center;align-items:center;-webkit-flex:1;-ms-flex:1;flex:1;-webkit-justify-content:flex-end;justify-content:flex-end;margin-right:",[0,70],"}\n.",[1],"fixed-btn-text wx-image{display:block;height:",[0,32],"}\n.",[1],"fixed-btn-r{background:url(https://images3.c-ctrip.com/train/activity/20221228-ctrip-douyin-guide-publish/bt_r.png) no-repeat;background-size:100% 100%;-webkit-box-sizing:border-box;box-sizing:border-box;font-size:",[0,24],";font-weight:600;height:",[0,100],";line-height:",[0,32],";margin:",[0,2]," ",[0,2]," 0 0;padding:",[0,16]," 0 0 ",[0,32],";text-align:center;width:",[0,152],"}\n.",[1],"fixed-btn-r wx-text{-webkit-text-fill-color:transparent;-webkit-background-clip:text;background-image:-webkit-linear-gradient(left,#fe7213,#fd3a00)}\n.",[1],"wrap{margin-top:",[0,-1560],";padding:0 ",[0,36]," ",[0,240],";position:relative}\n.",[1],"explainIcon{height:",[0,150],";left:0;position:absolute;top:",[0,-92],";width:",[0,274],";z-index:2}\n.",[1],"explain-box{position:relative}\n.",[1],"explain-img{display:block;width:100%}\n.",[1],"explain-box .",[1],"btm{-ms-flex-pack:justify;bottom:",[0,48],";display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-justify-content:space-between;justify-content:space-between;left:",[0,40],";position:absolute;right:",[0,40],"}\n.",[1],"explain-box .",[1],"l{height:",[0,32],";width:",[0,398],"}\n.",[1],"explain-box .",[1],"r{height:",[0,38],";width:",[0,120],"}\n.",[1],"tips-box{background-image:-webkit-gradient(linear,left top,left bottom,from(#eafff4),color-stop(78%,#fff));background-image:-webkit-linear-gradient(top,#eafff4,#fff 78%);background-image:linear-gradient(180deg,#eafff4,#fff 78%);border-radius:",[0,32],";-webkit-box-shadow:inset ",[0,0]," ",[0,0]," ",[0,60]," ",[0,0]," hsla(0,0%,100%,.5);box-shadow:inset ",[0,0]," ",[0,0]," ",[0,60]," ",[0,0]," hsla(0,0%,100%,.5);margin-top:",[0,40],";padding:",[0,48]," 0 ",[0,32]," ",[0,32],"}\n.",[1],"tips-img{display:block;width:100%}\n.",[1],"tips-box-sp2 .",[1],"txt-box.",[1],"pic::after{background:url(https://images3.c-ctrip.com/train/activity/20230111-ctrip-wecaht-channel-publish/tips-tag.png) no-repeat;background-size:100% 100%}\n.",[1],"txt-box{background:rgba(238,247,253,.6);border-radius:",[0,16],";-webkit-box-sizing:border-box;box-sizing:border-box;margin:",[0,94]," ",[0,32]," 0 0;padding:",[0,28]," ",[0,32],";position:relative}\n.",[1],"more-img-box{-ms-flex-align:center;-ms-flex-pack:justify;-webkit-align-items:center;align-items:center;border-radius:",[0,20],";display:-webkit-flex;display:-ms-flexbox;display:flex;height:",[0,258],";-webkit-justify-content:space-between;justify-content:space-between;margin-bottom:",[0,32],";overflow:hidden}\n.",[1],"more-img-box wx-image{-webkit-flex:1;-ms-flex:1;flex:1;height:100%;-o-object-fit:cover;object-fit:cover}\n.",[1],"btn-fenli{-ms-flex-pack:center;-ms-flex-align:center;-webkit-align-items:center;align-items:center;background-image:-webkit-gradient(linear,left top,right top,from(#3ac17b),to(#57df6c));background-image:-webkit-linear-gradient(left,#3ac17b,#57df6c);background-image:linear-gradient(90deg,#3ac17b,#57df6c);border-radius:",[0,24],";display:-webkit-flex;display:-ms-flexbox;display:flex;height:",[0,96],";-webkit-justify-content:center;justify-content:center;margin-top:",[0,24],"}\n.",[1],"btn-fenli wx-image{height:",[0,32],"}\n.",[1],"txt-box::after{background-size:100% 100%;content:\x22\x22;height:",[0,82],";left:",[0,-18],";position:absolute;top:",[0,-60],";width:",[0,184],"}\n.",[1],"tips-box-sp2 .",[1],"txt-box1.",[1],"pic::after{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/sept/shipinhaofawen/tag_sharepic.png) no-repeat;background-size:100% 100%;-webkit-transform:rotate(-6deg) scaleY(.9);-ms-transform:rotate(-6deg) scaleY(.9);transform:rotate(-6deg) scaleY(.9)}\n.",[1],"tips-box-sp{position:relative}\n.",[1],"tips-box-sp .",[1],"tips-area{height:",[0,60],";position:absolute;right:",[0,40],";top:",[0,180],";width:",[0,120],"}\n.",[1],"help-box{background-image:-webkit-gradient(linear,left top,left bottom,from(#eafff4),color-stop(78%,#fff));background-image:-webkit-linear-gradient(top,#eafff4,#fff 78%);background-image:linear-gradient(180deg,#eafff4,#fff 78%);border-radius:",[0,32],";-webkit-box-shadow:inset ",[0,0]," ",[0,0]," ",[0,60]," ",[0,0]," hsla(0,0%,100%,.5);box-shadow:inset ",[0,0]," ",[0,0]," ",[0,60]," ",[0,0]," hsla(0,0%,100%,.5);margin-top:",[0,40],";padding:",[0,48]," ",[0,40]," ",[0,40],"}\n.",[1],"help-box .",[1],"tit{display:block;height:",[0,40],";margin:0 auto}\n.",[1],"txt-list{background:url(https://images3.c-ctrip.com/train/activity/20221228-ctrip-douyin-guide-publish/xuxian.png) repeat-x 0 100%;background-size:",[0,606]," ",[0,6],";margin-top:",[0,40],";padding-bottom:",[0,34],"}\n.",[1],"txt-list wx-view{color:#092646;font-size:",[0,26],";font-weight:400;line-height:",[0,36],";margin-top:",[0,30],";padding-left:",[0,56],";position:relative}\n.",[1],"txt-list wx-text{background:-webkit-linear-gradient(left,#a1ffb6,rgba(80,255,124,.25) 90%,rgba(81,255,80,0));border-radius:",[0,6],";display:inline-block;padding:0 ",[0,10]," 0 ",[0,6],"}\n.",[1],"txt-list wx-view::after{content:\x22\x22;height:",[0,36],";left:0;position:absolute;top:",[0,-2],";width:",[0,36],"}\n.",[1],"txt-list wx-view:nth-of-type(1){margin-top:0}\n.",[1],"txt-list wx-view:nth-of-type(1)::after{background:url(https://images3.c-ctrip.com/train/activity/20230111-ctrip-wecaht-channel-publish/number1.png) no-repeat;background-size:100% 100%}\n.",[1],"txt-list wx-view:nth-of-type(2)::after{background:url(https://images3.c-ctrip.com/train/activity/20230111-ctrip-wecaht-channel-publish/number2.png) no-repeat;background-size:",[0,36]," ",[0,36],"}\n.",[1],"txt-list wx-view:nth-of-type(3)::after{background:url(https://images3.c-ctrip.com/train/activity/20230111-ctrip-wecaht-channel-publish/number3.png) no-repeat;background-size:",[0,36]," ",[0,36],"}\n.",[1],"qiye{font-size:0;height:",[0,144],";margin-top:",[0,26],";overflow:hidden}\n.",[1],"qiye .",[1],"tips{float:left;height:",[0,90],";margin-top:",[0,28],"}\n.",[1],"qiye .",[1],"wx{float:right;height:",[0,144],";width:",[0,166],"}\n.",[1],"help-box .",[1],"btn{-ms-flex-pack:center;-ms-flex-align:center;-webkit-align-items:center;align-items:center;background-image:-webkit-gradient(linear,left top,right top,from(#3ac17b),to(#57df6c));background-image:-webkit-linear-gradient(left,#3ac17b,#57df6c);background-image:linear-gradient(90deg,#3ac17b,#57df6c);border-radius:",[0,24],";display:-webkit-flex;display:-ms-flexbox;display:flex;height:",[0,96],";-webkit-justify-content:center;justify-content:center;margin-top:",[0,24],"}\n.",[1],"help-box .",[1],"btn wx-image{height:",[0,32],"}\n.",[1],"notescheck-modal__container{left:50%;position:fixed;top:50%;-webkit-transform:translate(-50%,-50%);-ms-transform:translate(-50%,-50%);transform:translate(-50%,-50%);z-index:5}\n.",[1],"box-1wImJ{background:#fff;border-radius:2.13vw;display:-ms-flexbox;display:-webkit-flex;display:flex;-ms-flex-direction:column;-webkit-flex-direction:column;flex-direction:column;padding-bottom:5.33vw;width:80vw}\n.",[1],"top-MtBek{color:#333;font-family:PingFangSC-Medium;font-size:4.53vw;font-weight:700;padding-top:6.4vw;text-align:center}\n.",[1],"content-YmjW{padding:0 6.4vw}\n.",[1],"row-ptQ9T{-ms-flex-direction:column;-webkit-flex-direction:column;flex-direction:column;margin-bottom:1.33vw}\n.",[1],"label-WhWuC,.",[1],"row-ptQ9T{display:-ms-flexbox;display:-webkit-flex;display:flex}\n.",[1],"label-WhWuC{color:#333;font-family:PingFangSC-Regular;font-size:3.73vw}\n.",[1],"star-bLRF2:before{color:#f5190b;content:\x22*\x22;margin-right:1.33vw;vertical-align:middle}\n.",[1],"tips-GdMO5{color:#999;font-family:PingFangSC-Regular;font-size:3.2vw;margin-left:auto}\n.",[1],"imgList-M0Bbt{margin-top:2.67vw}\n.",[1],"uploadImage-qh60A{-ms-flex-wrap:wrap;-webkit-flex-wrap:wrap;flex-wrap:wrap}\n.",[1],"img,.",[1],"uploadImage-qh60A,.",[1],"uploadbox-ERllP{display:-ms-flexbox;display:-webkit-flex;display:flex}\n.",[1],"uploadPlus-YojM3{color:#999;font-size:4.27vw;font-weight:300;-webkit-transform:scale(1.5);-ms-transform:scale(1.5);transform:scale(1.5)}\n.",[1],"uploadText-Lh9Pc{color:#999;font-size:3.2vw}\n.",[1],"uploadInput-VSl6D{bottom:0;height:16vw;left:0;opacity:0;position:absolute;right:0;top:0;width:16vw}\n.",[1],"footer-J4JA{-ms-flex-pack:justify;display:-ms-flexbox;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin-top:5.33vw;padding:0 6.4vw}\n.",[1],"cancelBtn-kHi4I{border:",[0,1]," solid #2698f7;border-radius:1.07vw;color:#0086f6}\n.",[1],"cancelBtn-kHi4I,.",[1],"submitBtn-LjcHU{-ms-flex-pack:center;-ms-flex-align:center;-webkit-align-items:center;align-items:center;display:-ms-flexbox;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:4vw;height:9.6vw;-webkit-justify-content:center;justify-content:center;width:31.6vw}\n.",[1],"submitBtn-LjcHU{background-color:#0086f6;border:",[0,1]," solid #0086f6;border-radius:1.07vw;color:#fff}\n.",[1],"uploadbox-ERllP{-ms-flex-pack:center;-ms-flex-align:center;-webkit-align-items:center;align-items:center;background-color:#f3efef;border:",[0,1]," dotted #dbd4d4;-ms-flex-direction:column;-webkit-flex-direction:column;flex-direction:column;height:16vw;-webkit-justify-content:center;justify-content:center;margin-top:1vh;position:relative;width:16vw}\n.",[1],"closeBtn-KelMZ{background-color:#eee4e4;border-radius:50%;-webkit-box-sizing:border-box;box-sizing:border-box;height:5.33vw;padding:.8vw;position:absolute;right:-2.67vw;top:-2.67vw;width:5.33vw}\n.",[1],"mask{background:rgba(0,0,0,.7);border-radius:0;bottom:0;height:100%;left:0;position:fixed;right:0;top:0;width:100%;z-index:4}\n.",[1],"img-upload{height:16vw;margin-right:2.67vw;margin-top:1vh;position:relative;width:16vw}\n.",[1],"inner-img{height:100%;width:100%}\n.",[1],"pop-botm{border-radius:",[0,32]," ",[0,32]," 0 0;bottom:0;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;left:0;max-height:75vh;padding-bottom:calc(env(safe-area-inset-bottom)/2);right:0;z-index:1000}\n.",[1],"pop-botm,.",[1],"pop-botm-hd{display:-webkit-flex;display:-ms-flexbox;display:flex}\n.",[1],"pop-botm-hd{-ms-flex-align:center;-ms-flex-negative:0;-webkit-align-items:center;align-items:center;-webkit-box-sizing:border-box;box-sizing:border-box;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,140],";padding:",[0,4]," ",[0,40]," 0;position:relative;z-index:2}\n.",[1],"pop-botm-hd .",[1],"icon-closed{background:url(https://images3.c-ctrip.com/train/activity/20220721-ctrip-red-book-hotel-recommended/pop-botm-closed.png) no-repeat;background-size:cover;height:",[0,64],";position:absolute;right:0;top:0;width:",[0,64],";z-index:2}\n.",[1],"pop-botm-hd .",[1],"tit{height:",[0,42],"}\n.",[1],"pop-rule{background-color:#f5f7f9;background-image:url(https://images3.c-ctrip.com/train/2023/zengzhang/weixinshipinhao/img_jianbian_green.png);background-position:0 0;background-repeat:no-repeat;background-size:contain}\n.",[1],"pop-rule .",[1],"pop-botm-hd{-ms-flex-pack:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"pop-rule-bd{-webkit-overflow-scrolling:touch;-webkit-flex:1;-ms-flex:1;flex:1;overflow-y:auto;padding:0 ",[0,40]," ",[0,40],";position:relative;z-index:2}\n.",[1],"pop-rule-bd wx-p{color:#092646;line-height:1.3;margin-bottom:",[0,36],"}\n.",[1],"pop-rule-bd wx-p:last-child{margin-bottom:0}\n.",[1],"pop-weixin{background:url(https://images3.c-ctrip.com/train/2022/app/8.59/zengzhang/yindaoyonghufabudouyinshipin/fc_zlb-30.png) no-repeat;background-size:100% 100%;bottom:0;height:",[0,1072],";left:0;right:0;z-index:101}\n.",[1],"pop-weixin .",[1],"pop-close{background:url(https://images3.c-ctrip.com/train/activity/20221228-ctrip-douyin-guide-publish/pop-close.png) no-repeat;background-size:100% 100%;height:",[0,64],";position:absolute;right:0;top:0;width:",[0,64],";z-index:2}\n.",[1],"pop-weixin.",[1],"cash{background:url(https://images3.c-ctrip.com/train/2022/app/8.59/zengzhang/yindaoyonghufabudouyinshipin/fc_xj80.png) no-repeat;background-size:100% 100%}\n.",[1],"pop-weixin wx-image{bottom:",[0,206],";height:",[0,466],";left:50%;margin-left:",[0,-233],";position:absolute;width:",[0,466],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/trainActivity/videotask/index.wxss:1:15218)",{path:"./pages/trainActivity/videotask/index.wxss"});
}