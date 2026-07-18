var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/ticketStub/activity.json'] = {"navigationBarTitleText":"我的纪念票","usingComponents":{"exception":"./../../components/exception/index"}};
		__wxAppCode__['pages/ticketStub/list.json'] = {"navigationBarTitleText":"我的数字纪念票夹","usingComponents":{"exception":"./../../components/exception/index"}};
		__wxAppCode__['pages/ticketStub/pay/wxpay.json'] = {"navigationBarTitleText":"支付订单","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['pages/ticketStub/share.json'] = {"navigationBarTitleText":"我的纪念票","usingComponents":{}};
		__wxAppCode__['pages/ticketStub/slide.json'] = {"navigationBarTitleText":"我的数字纪念票夹","disableScroll":true,"usingComponents":{"exception":"./../../components/exception/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/ticketStub/activity.wxml"]=["./footer.wxml","./pages/ticketStub/template/_modal.wxml","./pages/ticketStub/template/_movie-card.wxml",];__WXML_DEP__["./pages/ticketStub/list.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/ticketStub/pay/wxpay.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/ticketStub/share.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/ticketStub/slide.wxml"]=["./footer.wxml","./pages/ticketStub/template/_blind-box.wxml","./pages/ticketStub/template/_custom.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49 || [];
function gz$gwx49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_1)return __WXML_GLOBAL__.ops_cached.$gwx49_1
__WXML_GLOBAL__.ops_cached.$gwx49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'blindBox'])
Z([3,'noop'])
Z([a,[3,'blind-box-modal '],[[2,'?:'],[[7],[3,'hideShowBlindBoxModal']],[1,'hide-blind-box-modal'],[1,'']]])
Z([a,[3,'background-color: '],[[7],[3,'blindBoxBgColor']],[3,'; background-image: url('],[[7],[3,'blindBoxHeadImage']],[3,'); pointer-events: '],[[2,'?:'],[[7],[3,'isShowBlindBoxRule']],[1,'none'],[1,'auto']]])
Z([[7],[3,'blindBoxSelectedId']])
Z([[7],[3,'hasBlindBoxRule']])
Z([[7],[3,'isShowBlindBoxRule']])
})(__WXML_GLOBAL__.ops_cached.$gwx49_1);return __WXML_GLOBAL__.ops_cached.$gwx49_1
}
function gz$gwx49_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_2)return __WXML_GLOBAL__.ops_cached.$gwx49_2
__WXML_GLOBAL__.ops_cached.$gwx49_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'customModal'])
Z([3,'customLabelModal'])
Z([3,'customNickModal'])
})(__WXML_GLOBAL__.ops_cached.$gwx49_2);return __WXML_GLOBAL__.ops_cached.$gwx49_2
}
function gz$gwx49_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_3)return __WXML_GLOBAL__.ops_cached.$gwx49_3
__WXML_GLOBAL__.ops_cached.$gwx49_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'modal'])
Z([[7],[3,'visible']])
Z([3,'doNothing'])
Z([3,'my-modal'])
Z([[2,'||'],[[2,'==='],[[7],[3,'modalType']],[1,'no-ticket']],[[2,'==='],[[7],[3,'modalType']],[1,'no-sp-ticket']]])
Z([3,'errModal'])
Z([[7],[3,'visibleErr']])
})(__WXML_GLOBAL__.ops_cached.$gwx49_3);return __WXML_GLOBAL__.ops_cached.$gwx49_3
}
function gz$gwx49_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_4)return __WXML_GLOBAL__.ops_cached.$gwx49_4
__WXML_GLOBAL__.ops_cached.$gwx49_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'movieCard'])
Z([[6],[[7],[3,'movie']],[3,'img']])
Z([[2,'?:'],[[6],[[7],[3,'movie']],[3,'id']],[1,'onTapNavi'],[1,'doNothing']])
Z([3,'movie-container'])
Z([a,[3,'/pages/movie/movie?movieId\x3d'],[[6],[[7],[3,'movie']],[3,'id']],[3,'\x26preImg\x3d'],z[1],[3,'\x26preName\x3d'],[[6],[[7],[3,'movie']],[3,'nm']]])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'movie']],[3,'nm']],[[6],[[7],[3,'movie']],[3,'enm']]],[[6],[[7],[3,'movie']],[3,'img']]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showst']],[[6],[[7],[3,'SHOW_ST']],[3,'ORDER']]],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showst']],[[6],[[7],[3,'SHOW_ST']],[3,'SALE']]]])
Z([3,'wishTap'])
Z([a,[3,'movie-btn '],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'movie']],[3,'wishst']]],[1,'btn-wish'],[1,'btn-wished']]])
Z([[2,'!'],[[6],[[7],[3,'movie']],[3,'wishst']]])
})(__WXML_GLOBAL__.ops_cached.$gwx49_4);return __WXML_GLOBAL__.ops_cached.$gwx49_4
}
__WXML_GLOBAL__.ops_set.$gwx49=z;
__WXML_GLOBAL__.ops_init.$gwx49=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/ticketStub/template/_blind-box.wxml','./pages/ticketStub/template/_custom.wxml','./pages/ticketStub/template/_modal.wxml','./pages/ticketStub/template/_movie-card.wxml'];d_[x[0]]={}
d_[x[0]]["blindBox"]=function(e,s,r,gg){
var z=gz$gwx49_1()
var b=x[0]+':blindBox'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_blind-box.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'catchtap',1,e,s,gg)
var oD=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,6,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx49_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["customModal"]=function(e,s,r,gg){
var z=gz$gwx49_2()
var b=x[1]+':customModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_custom.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["customLabelModal"]=function(e,s,r,gg){
var z=gz$gwx49_2()
var b=x[1]+':customLabelModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_custom.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["customNickModal"]=function(e,s,r,gg){
var z=gz$gwx49_2()
var b=x[1]+':customNickModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_custom.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx49_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["modal"]=function(e,s,r,gg){
var z=gz$gwx49_3()
var b=x[2]+':modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_modal.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'div',['catchtap',2,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["errModal"]=function(e,s,r,gg){
var z=gz$gwx49_3()
var b=x[2]+':errModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_modal.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,6,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx49_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["movieCard"]=function(e,s,r,gg){
var z=gz$gwx49_4()
var b=x[3]+':movieCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_movie-card.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catchtap',2,'class',1,'data-url',2],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,5,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,6,e,s,gg)){fE.wxVkey=1
}
else{fE.wxVkey=2
var cF=_mz(z,'view',['catchtap',7,'class',1],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,9,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
_(fE,cF)
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx49_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/template/_blind-box.wxml'] = [$gwx49, './pages/ticketStub/template/_blind-box.wxml'];else __wxAppCode__['pages/ticketStub/template/_blind-box.wxml'] = $gwx49( './pages/ticketStub/template/_blind-box.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/template/_custom.wxml'] = [$gwx49, './pages/ticketStub/template/_custom.wxml'];else __wxAppCode__['pages/ticketStub/template/_custom.wxml'] = $gwx49( './pages/ticketStub/template/_custom.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/template/_modal.wxml'] = [$gwx49, './pages/ticketStub/template/_modal.wxml'];else __wxAppCode__['pages/ticketStub/template/_modal.wxml'] = $gwx49( './pages/ticketStub/template/_modal.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/template/_movie-card.wxml'] = [$gwx49, './pages/ticketStub/template/_movie-card.wxml'];else __wxAppCode__['pages/ticketStub/template/_movie-card.wxml'] = $gwx49( './pages/ticketStub/template/_movie-card.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/ticketStub/_api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(t[o]=n[o])}return t};exports.tangApi=function(t){return o.default.db.collection("activity-data").doc(t).get().then((function(t){return"document.get:ok"===t.errMsg?t.data.data:null}))},exports.stubListV2Api=function(e){return r.request().get("/ticketStub/listV2").header({token:r.getPropSafely("$user.token",r,""),"content-type":"application/json"}).query(t({},e,{channelId:r.channelId})).host("ticketStub").end().then((function(t){return t.body}))},exports.saveImageApi=function(t){return r.request().post("/ticketStub/saveImageUrl").header({token:r.getPropSafely("$user.token",r,"")}).send(t).host("ticketStub").allowErrObj().end().then((function(t){return t.body}))},exports.checkActivityInfoApi=function(t){return r.request().get("/ticketStub/checkActivityInfo").header({token:r.getPropSafely("$user.token",r,""),"content-type":"application/json",channelId:r.channelId,clientType:r.clientType||"",ci:r.getPropSafely("$location.city.id",r,0),uuid:r.$uuidV2}).query({activityId:t}).host("ticketStub").end().then((function(t){return t.body}))},exports.getUnclaimedStubList=function(){return r.request().get("/ticketStub/notObtainedV2").header({token:r.getPropSafely("$user.token",r,""),"content-type":"application/json"}).host("ticketStub").end().then((function(t){return t.body}))},exports.getActivityList=function(){return r.request().get("/ticketStub/activityList").header({token:r.getPropSafely("$user.token",r,""),"content-type":"application/json"}).host("ticketStub").end().then((function(t){return t.body}))},exports.getUserInfo=function(){return r.request().get("/ticketStub/userInfo").header({token:r.getPropSafely("$user.token",r,""),"content-type":"application/json",channelId:r.channelId}).host("ticketStub").end().then((function(t){return t.body}))},exports.getTicketStubStyle=function(t){return r.request().post("/ticketStub/getTicketStubStyle").header({token:r.getPropSafely("$user.token",r,""),"content-type":"application/json"}).query(t).host("ticketStub").end().then((function(t){return t.body}))},exports.reviewNickName=function(e){return r.request().get("/ticketStub/customizedNickName").header({token:r.getPropSafely("$user.token",r,""),"content-type":"application/json"}).query(t({},e,{channelId:r.channelId})).host("ticketStub").end().then((function(t){return t.body}))},exports.getTicketStubStatus=function(e){return r.request().get("/ticketStub/getTicketStubStatus").header({token:r.getPropSafely("$user.token",r,""),"content-type":"application/json"}).query(t({},e,{channelId:r.channelId})).host("ticketStub").allowErrObj().end().then((function(t){return t.body}))},exports.getActivityGroupInfo=function(t){return r.request().get("/ticketStub/getActivityGroupInfo").header({token:r.getPropSafely("$user.token",r,""),"content-type":"application/json"}).query(t).host("ticketStub").end().then((function(t){return t.body}))};var e,n=require("../../scripts/cloud"),o=(e=n)&&e.__esModule?e:{default:e},r=getApp()}();
},{isPage:false,isComponent:false,currentFile:'pages/ticketStub/_api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/ticketStub/_constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={ACTIVE_END_PNG:"https://obj.pipi.cn/festatic/common/image/93f23f55754e565dbbf72fe3ffa97435.png",SHOW_ST:{COMING:1,OFFLINE:2,SALE:3,ORDER:4},STATUS_TYPE:{NORMAL:"00",DATA_ERR:"01",NET_ERR:"02"},ERR_PNG:"https://obj.pipi.cn/festatic/common/image/55cadeaf784471972c664c17d64d5527.png",COUPON_TYPE:{1:"代金券",2:"通兑券",4:"折扣券"},COUPON_UNIT_TYPE:{1:"元",2:"元",4:"折"},I_HOST:{test:"i.test.maoyan.com",staging:"i.st.maoyan.com",prod:"i.maoyan.com"},BUTTON_ICON:{DOWNLOAD:"https://obj.pipi.cn/prevue/d40112aca3bd44bcc52d94ff2b168d5b.png",SHARE:"https://obj.pipi.cn/prevue/3b9368b62b3b15c635de8576ddf50790.png",TICKET_HOLDER:"https://p0.pipi.cn/mediaplus/fe_rock_web/0fa334fc8d314d3cbcf87b5e28450784adb43.png?imageMogr2/thumbnail/2500x2500%3E",HANDSEL:"https://p0.pipi.cn/mediaplus/fe_rock_web/cdf05c14e3277e25cb5c29ba259f153c639bc.png?imageMogr2/thumbnail/2500x2500%3E",HANDSEL_DISABLED:"https://p0.pipi.cn/mediaplus/fe_rock_web/cdf05c14e32ea425cbf87bba259f153c3ce4d.png?imageMogr2/thumbnail/2500x2500%3E",PRINT:"https://obj.pipi.cn/prevue/51f1f47fbb959421a06e31bcfdc95ce8.png",PRINT_DISABLED:"https://obj.pipi.cn/prevue/6d204814ae7dbbb27b2233527266115f.png"},RARITY_STUB_IMAGE:"https://obj.pipi.cn/tangram/299e50c1f6b604bfb414cc7f92206117.png",RARITY_STUB_LOGO:"https://p0.pipi.cn/rock/prod/common/image/ec5b40b52de214e39acb8a1aed4592f8.png?imageMogr2/thumbnail/2500x2500%3E"}}();
},{isPage:false,isComponent:false,currentFile:'pages/ticketStub/_constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/ticketStub/_util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getPrintStubDrawData=exports.getShareStubDrawData=exports.getStubDrawData=void 0;var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(t[i]=r[i])}return t},e=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var r=[],i=!0,d=!1,a=void 0;try{for(var o,h=t[Symbol.iterator]();!(i=(o=h.next()).done)&&(r.push(o.value),!e||r.length!==e);i=!0);}catch(t){d=!0,a=t}finally{try{!i&&h.return&&h.return()}finally{if(d)throw a}}return r}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},r=require("../../scripts/utils"),i=720/470,d={0:14.399993896484375,1:14.399993896484375,2:14.399993896484375,3:14.399993896484375,4:14.399993896484375,5:14.399993896484375,6:14.399993896484375,7:14.399993896484375,8:14.399993896484375,9:14.399993896484375," ":7.9919891357421875,"!":7.9919891357421875,'"':10.24798583984375,"#":14.399993896484375,$:14.399993896484375,"%":23.279998779296875,"&":17.423995971679688,"'":5.855987548828125,"(":7.9919891357421875,")":7.9919891357421875,"*":12.143997192382812,"+":14.519989013671875,",":6.33599853515625,"-":14.519989013671875,".":6.33599853515625,"/":12,":":6.33599853515625,";":6.33599853515625,"<":14.519989013671875,"=":14.519989013671875,">":14.519989013671875,"?":12.887985229492188,A:15.767990112304688,B:16.24798583984375,C:17.47198486328125,D:16.943984985351562,E:15.287994384765625,F:13.847991943359375,G:17.951995849609375,H:17.279998779296875,I:8,J:12.407989501953125,K:16.55999755859375,L:14.11199951171875,M:21.167999267578125,N:17.255996704101562,O:18.407989501953125,P:15.407989501953125,Q:18.407989501953125,R:16.2239990234375,S:15.167999267578125,T:14.855987548828125,U:17.135986328125,V:15.33599853515625,W:22.319992065429688,X:15.287994384765625,Y:15.887985229492188,Z:14.975997924804688,"[":7.9919891357421875,"]":7.9919891357421875,"^":12.431991577148438,_:12,"`":7.9919891357421875,a:13.415985107421875,b:14.063995361328125,c:13.12799072265625,d:14.063995361328125,e:13.319992065429688,f:8.951995849609375,g:14.183990478515625,h:13.343994140625,i:6.1439971923828125,j:6.407989501953125,k:12.695999145507812,l:5.6399993896484375,m:20.519989013671875,n:13.415985107421875,o:14.063995361328125,p:14.063995361328125,q:14.063995361328125,r:8.759994506835938,s:12.1199951171875,t:8.519989013671875,u:13.439987182617188,v:11.5679931640625,w:18.1199951171875,x:12.215988159179688,y:11.90399169921875,z:11.68798828125,"{":7.9919891357421875,"|":4.67999267578125,"}":7.9919891357421875,"~":12,"":0},a=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null,i=0;if(r){var a=r.split(" "),o=e(a,2),h=o[0],n=(o[1],parseInt(h));if(n)for(var g=n/24,x=0;x<t.length;x++)i+=d[t[x]]?d[t[x]]*g:24*g}return i},o=function(t,e,r){if(a(t,r)<e)return t;for(var i=t,d=1;d<=i.length;d++){var o=i.substring(0,i.length-d)+"...";if(a(o,r)<=e){i=o;break}}return i};exports.getStubDrawData=function(t){var e=t.movieName,d=void 0===e?"":e,h=t.hall,n=void 0===h?"":h,g=t.showTime,x=t.seat,u=void 0===x?"":x,l=t.cinemaName,y=void 0===l?"":l,w=t.stubBgType,p=t.stubBgImage,f=t.stubBgVideoCover,c=t.stubBgColor,b=void 0===c?"#ffffff":c,s=t.rarityStubImage,m=t.rarityStubLogo,T=t.showTicketInfo,z=void 0===T||T,I=t.userName,A=void 0===I?"":I,S=t.serialNumBgImage,v=t.stubNumber,R=t.leftCharacterImg,F=t.rightCharacterImg,C=t.firstUserName,M=void 0===C?"":C,B=t.secondtUserName,k=void 0===B?"":B,D=t.addTag,L=t.customTicketConfig,P=void 0===L?{}:L,N=t.ticketStubImageType,j=void 0===N?1:N,H=t.fontColor||"#ffffff",O=(0,r.formatDate)(g,"yyyy/MM/dd hh:mm"),U=u.split(":"),W=o(U[0]+"排"+U[1]+"座 "+n+" "+y,210,"9px PingFangSC-Medium"),E=a(String(v),"10px MaoYanHeiTi-Regular"),Y=2*E+10+100,_="",q=0,V=0,G=0;2!==j||2===j&&D?(_=o(A,87,"10px PingFangSC-Medium"),q=a(_,"10px PingFangSC-Medium",!0)):(V=a(M,"10px PingFangSC-Medium",!0),G=k?a(k,"10px PingFangSC-Medium",!0):0);var J={width:720,height:1354,imgArr:[{drawType:"image",url:1!==w?p:f,x:25,y:24,height:971,width:670,zIndex:30,borderRadius:6,id:2}],rectArr:[{drawType:"rect",x:0,y:0,height:996,width:720,zIndex:1,backgroundColor:b,borderWidth:.01,borderTopLeftRadius:18,borderTopRightRadius:18},{drawType:"rect",x:53,y:1023,height:6,width:30,zIndex:2,backgroundColor:"rgba(0, 0, 0, .5)"},{drawType:"rect",x:126,y:1023,height:6,width:30,zIndex:2,backgroundColor:"rgba(0, 0, 0, .5)"},{drawType:"rect",x:199,y:1023,height:6,width:30,zIndex:2,backgroundColor:"rgba(0, 0, 0, .5)"},{drawType:"rect",x:272,y:1023,height:6,width:30,zIndex:2,backgroundColor:"rgba(0, 0, 0, .5)"},{drawType:"rect",x:345,y:1023,height:6,width:30,zIndex:2,backgroundColor:"rgba(0, 0, 0, .5)"},{drawType:"rect",x:418,y:1023,height:6,width:30,zIndex:2,backgroundColor:"rgba(0, 0, 0, .5)"},{drawType:"rect",x:491,y:1023,height:6,width:30,zIndex:2,backgroundColor:"rgba(0, 0, 0, .5)"},{drawType:"rect",x:564,y:1023,height:6,width:30,zIndex:2,backgroundColor:"rgba(0, 0, 0, .5)"},{drawType:"rect",x:637,y:1023,height:6,width:30,zIndex:2,backgroundColor:"rgba(0, 0, 0, .5)"},{drawType:"rect",x:0,y:1056,height:298,width:720,zIndex:5,backgroundColor:b,borderBottomLeftRadius:18,borderBottomRightRadius:18}],avatarArr:[],circleArr:[],textArr:[{drawType:"text",x:36,y:1100,zIndex:11,color:H,text:o(d,s&&m?158:210,"15px PingFangSC-Medium"),fontSize:46,fontWeight:600,textAlign:"left",id:6,width:119,height:64},{drawType:"text",x:36,y:1173,zIndex:11,color:(0,r.hexToRgba)(H,.9),text:O,fontSize:28,textAlign:"left",width:116,height:40,id:7}],lineArr:[{drawType:"line",borderWidth:.5,borderColor:"rgba(255, 255, 255, .8)",points:[{x:34,y:1264},{x:686,y:1264}],id:9,zIndex:9,x:null,y:null}],shapeArr:[{drawType:"shape",borderWidth:.01,points:[{x:0,y:996},{x:720,y:996},{x:690,y:1026},{x:720,y:1056},{x:0,y:1056},{x:30,y:1026}],backgroundColor:b,id:3,zIndex:1}]};return s&&m&&(J.imgArr=J.imgArr.concat([{drawType:"image",url:s,x:0,y:0,width:720,height:1354,zIndex:10,id:10},{drawType:"image",url:m,x:518,y:996,width:202,height:184,zIndex:23,id:23}])),z&&J.textArr.push({drawType:"text",x:36,y:1219,zIndex:11,color:(0,r.hexToRgba)(H,.8),text:W,fontSize:28,width:588,height:40,textAlign:"left",id:8}),v&&R&&F&&(J.imgArr.push({drawType:"image",url:S,x:0,y:995,height:86,width:720,zIndex:20,id:66},{drawType:"image",url:R,x:Math.round((470-Y)/2*i),y:1013,height:28,width:21,zIndex:30,id:67},{drawType:"image",url:F,x:Math.round(((470-Y)/2+14+10+2*E)*i),y:1013,height:28,width:132,zIndex:30,id:68}),J.textArr.push({drawType:"text",x:Math.round(((470-Y)/2+14+6+E)*i),y:1026,zIndex:30,color:"#ffffff",fontFamily:"MaoYanHeiTi-H1",text:v,fontSize:31,width:Math.round(E*i),height:40,lineHeight:40,textAlign:"center",id:88})),!D&&2===j&&M?(J.textArr.push({drawType:"text",x:36,y:1306,zIndex:11,color:H,text:M,fontSize:31,height:31,textAlign:"left",id:8},{drawType:"text",x:Math.ceil((24+2*(V+G)+(k?38:6))*i),y:1306,zIndex:11,color:(0,r.hexToRgba)(H,.8),text:"专属",fontSize:31,height:40,textAlign:"left",id:8}),J.imgArr.push({drawType:"image",url:"https://obj.pipi.cn/festatic/common/image/46ff5be6df56facfa7364a6becd3b4ba.png?imageMogr2/thumbnail/2500x2500%3E",x:0,y:1262,height:92,width:720,zIndex:7,id:69}),k&&J.textArr.push({drawType:"text",x:Math.round((24+2*V+8)*i),y:1306,zIndex:11,color:(0,r.hexToRgba)(H,.8),text:"&",fontSize:31,height:40,textAlign:"left",id:8},{drawType:"text",x:Math.round((24+2*V+32)*i),y:1306,zIndex:11,color:H,text:k,fontSize:31,height:31,textAlign:"left",id:8})):(J.textArr.push({drawType:"text",x:36,y:1306,zIndex:11,color:H,text:_,fontSize:31,width:211,height:31,textAlign:"left",id:8},{drawType:"text",x:Math.ceil((24+2*q+6)*i),y:1306,zIndex:11,color:(0,r.hexToRgba)(H,.8),text:"专属",fontSize:31,width:588,height:40,textAlign:"left",id:8}),D&&P.customTagImage&&J.imgArr.push({drawType:"image",url:P.customTagImage,x:383,y:1268,height:80,width:303,zIndex:25,id:70})),J},exports.getShareStubDrawData=function(t){var e=t.isRarityStub,r=t.userName,i=void 0===r?"":r,d=t.avatarUrl,a=t.imageUrl,h=t.erCodeImg,n=t.rarityStubBgImg,g=t.normalStubBgImg,x=t.isHistoryStub,u={width:966,height:1962,imgArr:[{drawType:"image",url:g,x:0,y:0,width:966,height:1962,zIndex:1,borderTopLeftRadius:28,borderTopRightRadius:28,borderBottomLeftRadius:28,borderBottomRightRadius:28,id:1},{drawType:"image",url:d,x:34,y:43,width:129,height:129,zIndex:2,id:2,borderTopLeftRadius:64,borderTopRightRadius:64,borderBottomLeftRadius:64,borderBottomRightRadius:64},{drawType:"image",url:a,x:120,y:x?386:288,width:720,height:x?1158:1354,zIndex:5,borderTopLeftRadius:28,borderTopRightRadius:28,borderBottomLeftRadius:28,borderBottomRightRadius:28,id:5},{drawType:"image",url:h,x:755,y:1751,width:169,height:169,zIndex:13,id:13}],rectArr:[{drawType:"rect",x:0,y:1703,height:257,width:965,zIndex:6,id:6,borderRadius:28,backgroundColor:"rgba(255, 255, 255, .16)"},{drawType:"rect",x:741,y:1737,height:196,width:196,zIndex:12,borderRadius:28,id:12}],avatarArr:[],circleArr:[],textArr:[{drawType:"text",x:193,y:144,zIndex:3,color:"rgba(255, 255, 255, .7)",text:"我刚刚在猫眼获取了专属数字票根",fontSize:40,textAlign:"left",id:4,width:286,height:40},{drawType:"text",x:193,y:75,zIndex:3,color:"#FFFFFF",text:o(i,239,"15px PingFangSC-Medium"),fontSize:46,textAlign:"left",height:46,id:3,width:90},{drawType:"text",x:36,y:1785,zIndex:7,color:"rgba(254, 254, 254, .7)",text:"扫码查看完整票根",fontSize:40,textAlign:"left",id:7,width:152,height:40},{drawType:"text",x:391,y:1877,zIndex:8,color:"#61BDFF",text:"数字票根",fontSize:49,textAlign:"left",id:10,width:76,height:49},{drawType:"text",x:36,y:1877,zIndex:8,color:"#FFFFFF",text:"来",fontSize:46,textAlign:"left",id:8,width:19,height:46},{drawType:"text",x:87,y:1877,zIndex:8,color:"#FFFFFF",text:"猫眼",fontSize:49,textAlign:"left",id:9,width:46,height:49},{drawType:"text",x:196,y:1877,zIndex:8,color:"#FFFFFF",text:"购票可获",fontSize:46,textAlign:"left",id:10,width:76,height:46}],lineArr:[],shapeArr:[]};return e&&(u.imgArr=u.imgArr.concat([{drawType:"image",url:n,x:12,y:165,width:941,height:1578,zIndex:2,id:16}])),u},exports.getPrintStubDrawData=function(e){var r=e.imageUrl,i=e.rarityStubImage,d=e.stubBgColor;return{width:756,height:1382,imgArr:[t({},i?{drawType:"image",url:i,x:0,y:0,width:756,height:1382,zIndex:2,id:2}:{}),{drawType:"image",url:r,x:18,y:14,width:720,height:1354,zIndex:3,id:3,borderTopLeftRadius:18,borderTopRightRadius:18,borderBottomLeftRadius:18,borderBottomRightRadius:18}],rectArr:[{drawType:"rect",x:0,y:0,height:1382,width:756,zIndex:1,id:1,backgroundColor:d}],avatarArr:[],circleArr:[],textArr:[],lineArr:[],shapeArr:[]}}}();
},{isPage:false,isComponent:false,currentFile:'pages/ticketStub/_util.js'});$gwx49_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_0 || [];
function gz$gwx49_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'movieData']],[[7],[3,'tangData']]])
Z([3,'wrapper'])
Z([a,[3,'background-color: '],[[7],[3,'pageBgColor']]])
Z([3,'main-page'])
Z([3,'ticket-info'])
Z([[6],[[6],[[6],[[6],[[6],[[7],[3,'tangData']],[3,'ticketConfigList']],[1,0]],[3,'stubList']],[1,0]],[3,'rarityStubImage']])
Z([[6],[[6],[[6],[[6],[[6],[[7],[3,'tangData']],[3,'ticketConfigList']],[1,0]],[3,'stubList']],[1,0]],[3,'rarityStubLogo']])
Z([[6],[[7],[3,'tangData']],[3,'mainBadgeImage']])
Z([3,'main-content-wrapper'])
Z([3,'i'])
Z([3,'list'])
Z([[7],[3,'allStubList']])
Z(z[9])
Z(z[4])
Z([[6],[[7],[3,'list']],[3,'rarityStubImage']])
Z([[6],[[7],[3,'list']],[3,'rarityStubLogo']])
Z([[6],[[7],[3,'list']],[3,'stubCornerImage']])
Z([[7],[3,'movieData']])
Z([[9],[[8],'movie',[[7],[3,'movieData']]],[[8],'SHOW_ST',[[7],[3,'SHOW_ST']]]])
Z([3,'movieCard'])
Z([[6],[[7],[3,'tangData']],[3,'ruleContent']])
Z([[7],[3,'showModal']])
Z([[9],[[9],[[9],[[8],'visible',[[7],[3,'showModal']]],[[8],'modalType',[[7],[3,'modalType']]]],[[8],'modalImg',[[7],[3,'modalImg']]]],[[8],'movieId',[[6],[[7],[3,'tangData']],[3,'movieId']]]])
Z([3,'modal'])
Z([[7],[3,'showErrModal']])
Z([[9],[[8],'visibleErr',[[7],[3,'showErrModal']]],[[8],'modalImg',[[7],[3,'modalImg']]]])
Z([3,'errModal'])
Z([[7],[3,'couponInfo']])
Z([3,'initData'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'status']],[1,'01']],[1,1],[1,2]])
Z([[2,'||'],[[2,'=='],[[7],[3,'status']],[1,'01']],[[2,'=='],[[7],[3,'status']],[1,'02']]])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_0=true;
var x=['./pages/ticketStub/activity.wxml','template/_movie-card.wxml','template/_modal.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_0_1()
var cF=e_[x[0]].i
var hG=e_[x[0]].j
_ai(cF,x[1],e_,x[0],1,1)
_ai(cF,x[2],e_,x[0],1,42)
var oH=_v()
_(r,oH)
if(_oz(z,0,e,s,gg)){oH.wxVkey=1
var cI=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var tM=_n('view')
_rz(z,tM,'class',3,e,s,gg)
var eN=_n('view')
_rz(z,eN,'class',4,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,5,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,6,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(eN,xQ)
if(_oz(z,7,e,s,gg)){xQ.wxVkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
_(tM,eN)
var oR=_n('view')
_rz(z,oR,'class',8,e,s,gg)
var hU=_v()
_(oR,hU)
var oV=function(oX,cW,lY,gg){
var t1=_n('view')
_rz(z,t1,'class',13,oX,cW,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,14,oX,cW,gg)){e2.wxVkey=1
}
var b3=_v()
_(t1,b3)
if(_oz(z,15,oX,cW,gg)){b3.wxVkey=1
}
var o4=_v()
_(t1,o4)
if(_oz(z,16,oX,cW,gg)){o4.wxVkey=1
}
e2.wxXCkey=1
b3.wxXCkey=1
o4.wxXCkey=1
_(lY,t1)
return lY
}
hU.wxXCkey=2
_2z(z,11,oV,e,s,gg,hU,'list','i','i')
var fS=_v()
_(oR,fS)
if(_oz(z,17,e,s,gg)){fS.wxVkey=1
var x5=_v()
_(fS,x5)
var o6=_oz(z,19,e,s,gg)
var f7=_gd(x[0],o6,e_,d_)
if(f7){
var c8=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
x5.wxXCkey=3
f7(c8,c8,x5,gg)
gg.f=cur_globalf
}
else _w(o6,x[0],1,7587)
}
var cT=_v()
_(oR,cT)
if(_oz(z,20,e,s,gg)){cT.wxVkey=1
}
fS.wxXCkey=1
cT.wxXCkey=1
_(tM,oR)
_(cI,tM)
var oJ=_v()
_(cI,oJ)
if(_oz(z,21,e,s,gg)){oJ.wxVkey=1
var h9=_v()
_(oJ,h9)
var o0=_oz(z,23,e,s,gg)
var cAB=_gd(x[0],o0,e_,d_)
if(cAB){
var oBB=_1z(z,22,e,s,gg) || {}
var cur_globalf=gg.f
h9.wxXCkey=3
cAB(oBB,oBB,h9,gg)
gg.f=cur_globalf
}
else _w(o0,x[0],1,8167)
}
var lK=_v()
_(cI,lK)
if(_oz(z,24,e,s,gg)){lK.wxVkey=1
var lCB=_v()
_(lK,lCB)
var aDB=_oz(z,26,e,s,gg)
var tEB=_gd(x[0],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,25,e,s,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[0],1,8304)
}
var aL=_v()
_(cI,aL)
if(_oz(z,27,e,s,gg)){aL.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
_(oH,cI)
}
var bGB=_mz(z,'exception',['bindrefresh',28,'type',1,'visible',2],[],e,s,gg)
_(r,bGB)
_ic(x[3],e_,x[0],e,s,r,gg);
oH.wxXCkey=1
cF.pop()
cF.pop()
hG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/activity.wxml'] = [$gwx49_XC_0, './pages/ticketStub/activity.wxml'];else __wxAppCode__['pages/ticketStub/activity.wxml'] = $gwx49_XC_0( './pages/ticketStub/activity.wxml' );
	;__wxRoute = "pages/ticketStub/activity";__wxRouteBegin = true;__wxAppCurrentFile__="pages/ticketStub/activity.js";define("pages/ticketStub/activity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,a){return function i(n,o){try{var s=e[n](o),r=s.value}catch(t){return void a(t)}if(!s.done)return Promise.resolve(r).then((function(t){i("next",t)}),(function(t){i("throw",t)}));t(r)}("next")}))}}var e,a=require("./_api"),i=require("../../scripts/movie"),n=require("./_constants"),o=require("../../scripts/utils"),s=(e=o)&&e.__esModule?e:{default:e},r=getApp(),u={showErrModal:!0,modalImg:n.ERR_PNG,modalType:"data-err"};r.MoviePage({val_cid:"c_movie_xyrew9tt",data:{hasShow:!1,SHOW_ST:n.SHOW_ST,status:n.STATUS_TYPE.NORMAL,tangData:null,movieData:null,showModal:!1,modalImg:"",couponInfo:null},onLoad:function(t){this.tangId=t.tangId,this.tangId?this.initData():this.setData({status:n.STATUS_TYPE.DATA_ERR})},onShow:function(){this.data.hasShow?this.getMovieData():this.setData({hasShow:!0})},initData:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var i,o,u,c,m,d,h,l,v,g;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=Date.now(),o=null,u=null,c=null,m=0,d=[],t.prev=6,t.next=9,(0,a.tangApi)(e.tangId);case 9:if(o=t.sent,u=r.getPropSafely("custom.ticketStubTemplate",o,""),c=r.getPropSafely("common.validtime",o,""),e.finish=c[1]<=i?1:0,!e.finish){t.next=17;break}e.setData({showModal:!0,modalImg:n.ACTIVE_END_PNG,modalType:"end"}),t.next=20;break;case 17:if(!(c[0]>=i)){t.next=20;break}return e.setData({status:n.STATUS_TYPE.DATA_ERR}),t.abrupt("return");case 20:l=(h=u||{}).ticketConfigList,v=h.bgColor,"ticket_stub_1737451141805"===e.tangId&&(l=l.slice(0,1)),g=v,v||(g=s.default.darkenHexColor(l[0].stubList[0].stubBgColor,-20)),l.map((function(t){m+=t.stubList.length,d=d.concat(t.stubList)})),d.map((function(t){(1===t.stubBgType&&1===t.audioType||2===t.stubBgType)&&(t.rarityStubImage=n.RARITY_STUB_IMAGE,t.rarityStubLogo=n.RARITY_STUB_LOGO)})),e.setData({tangData:u,ticketLength:m,allStubList:d,pageBgColor:g}),e.getMovieData(u.movieId),t.next=34;break;case 30:t.prev=30,t.t0=t.catch(6),e.reportError(t.t0),e.setData({status:n.STATUS_TYPE.NET_ERR});case 34:case"end":return t.stop()}}),t,e,[[6,30]])})))()},getMovieData:function(e){var a=this;return t(regeneratorRuntime.mark((function t(){var n,o;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=a.data.tangData,t.next=3,(0,i.movie)(n.movieId||e);case 3:(o=t.sent).nm&&wx.setNavigationBarTitle({title:"《"+o.nm+"》电子纪念票"}),o.pubDate=s.default.formatDate(o.pubDate,"yyyy/MM/dd hh:mm:ss"),a.setData({movieData:o});case 7:case"end":return t.stop()}}),t,a)})))()},gotoListHandle:function(){var e,a=this;r.checkLogin({success:(e=t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:r.goto("/pages/ticketStub/list");case 1:case"end":return t.stop()}}),t,a)}))),function(){return e.apply(this,arguments)}),fail:function(t){a.reportError(t)}})},create:function(){var e=this;if(!this.requesting){this.requesting=!0;var i=this.data.tangData,o=i.movieId,c=i.dailyLimitImage,m=i.notTimeImage;this.movieId=o,this.setTag("movie",{c_movie_xyrew9tt:{bid:"b_movie_153zsm05_mc",movie_id:o,pic_id:""}}),this.stats("b_movie_153zsm05_mc",{movie_id:o,pic_id:""}),r.checkLogin({success:function(){var i=t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:(0,a.checkActivityInfoApi)(e.tangId).then((function(t){var a=t.success,i=t.data;if(a&&i){var d=i.status,h=i.couponInfo,l=i.stubListType;0===d?0===l?h&&h.title&&h.type&&h.value?(h.value=h.value/(4===h.type?1e3:100),h.typeDesc=n.COUPON_TYPE[h.type],h.unit=n.COUPON_UNIT_TYPE[h.type],h.validityDesc="有效期 "+s.default.formatDate(h.startTime,"yyyy.MM.dd")+"-"+s.default.formatDate(h.endTime,"yyyy.MM.dd"),e.setData({couponInfo:h})):e.toMovie():r.goto("/pages/ticketStub/slide?stubListType="+l+"&movieId="+o):1===d?(e.setData({showModal:!0,modalImg:c,modalType:"no-ticket"}),e.stats("view","b_movie_pyo7blea_mv")):2===d?(e.setData({showModal:!0,modalImg:m,modalType:"no-sp-ticket"}),e.stats("view","b_movie_1yoonxkz_mv")):e.toMovie()}else e.setData(u);e.requesting=!1})).catch((function(t){e.setData(u),e.requesting=!1,e.reportError(t)}));case 1:case"end":return t.stop()}}),t,e)})));return function(){return i.apply(this,arguments)}}(),fail:function(){e.requesting=!1}})}},toMovie:function(){r.goto("/pages/cinemasub/movie?movieId="+this.movieId),this.data.couponInfo&&this.setData({couponInfo:null})},closeModal:function(){this.setData({showModal:!1,showErrModal:!1})},wishTap:function(){var t=this;if(!this.waiting){this.waiting=!0;var e=this.data.tangData,a=this.data.movieData;if(a.wishst)return wx.showToast({title:"已想看，不能再点啦～",icon:"none",duration:1e3}),void(this.waiting=!1);this.stats("b_movie_i55bqupa_mc"),r.checkLogin({success:function(){(0,i.movieWish)({method:"post",movieId:e.movieId,bid:"b_movie_i55bqupa_mc"}).then((function(e){e.data.id&&(a.wishst=a.wishst?0:1,t.setData({movieData:a})),t.waiting=!1})).catch((function(e){t.reportError(e),t.waiting=!1}))},fail:function(){t.waiting=!1}})}},onShareAppMessage:function(){var t=this.data.tangData,e=t.shareTitle,a=t.shareImage,i=t.movieId;return{path:"/pages/ticketStub/activity?tangId="+this.tangId+"&movie_id="+i,title:e,imageUrl:a}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/ticketStub/activity.js'});require("pages/ticketStub/activity.js");$gwx49_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_1 || [];
function gz$gwx49_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'showError']]])
Z([3,'wrapper'])
Z([3,'goToRecordList'])
Z([3,'record scroll-view-stats'])
Z([3,'b_movie_1jewsd25_mv'])
Z([[7],[3,'redDot']])
Z([3,'stub-list'])
Z([[2,'||'],[[2,'>'],[[7],[3,'unclaimedStub']],[1,0]],[[2,'>'],[[6],[[7],[3,'stubList']],[3,'length']],[1,0]]])
Z([[2,'>'],[[7],[3,'unclaimedStub']],[1,0]])
Z([[7],[3,'stubList']])
Z([3,'index'])
Z([3,'stub'])
Z([a,[3,'margin-right: '],[[2,'?:'],[[2,'==='],[[2,'%'],[[2,'?:'],[[2,'>'],[[7],[3,'unclaimedStub']],[1,0]],[[2,'+'],[[7],[3,'index']],[1,2]],[[2,'+'],[[7],[3,'index']],[1,1]]],[1,3]],[1,0]],[1,0],[1,'20rpx']]])
Z([[2,'&&'],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'giftInfo']],[3,'iconTxt']]],[[6],[[7],[3,'item']],[3,'isNew']]])
Z([[6],[[6],[[7],[3,'item']],[3,'giftInfo']],[3,'iconTxt']])
Z([[7],[3,'hasMore']])
Z([3,'initData'])
Z([1,1])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_1=true;
var x=['./pages/ticketStub/list.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_1_1()
var xIB=e_[x[0]].j
var oJB=_v()
_(r,oJB)
if(_oz(z,0,e,s,gg)){oJB.wxVkey=1
var fKB=_n('view')
_rz(z,fKB,'class',1,e,s,gg)
var cLB=_mz(z,'view',['catchtap',2,'class',1,'data-view_bid',2],[],e,s,gg)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,5,e,s,gg)){hMB.wxVkey=1
}
hMB.wxXCkey=1
_(fKB,cLB)
var oNB=_n('view')
_rz(z,oNB,'class',6,e,s,gg)
var cOB=_v()
_(oNB,cOB)
if(_oz(z,7,e,s,gg)){cOB.wxVkey=1
var oPB=_v()
_(cOB,oPB)
if(_oz(z,8,e,s,gg)){oPB.wxVkey=1
}
var aRB=_v()
_(cOB,aRB)
var tSB=function(bUB,eTB,oVB,gg){
var oXB=_mz(z,'view',['class',11,'style',1],[],bUB,eTB,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,13,bUB,eTB,gg)){fYB.wxVkey=1
}
var cZB=_v()
_(oXB,cZB)
if(_oz(z,14,bUB,eTB,gg)){cZB.wxVkey=1
}
fYB.wxXCkey=1
cZB.wxXCkey=1
_(oVB,oXB)
return oVB
}
aRB.wxXCkey=2
_2z(z,9,tSB,e,s,gg,aRB,'item','index','index')
var lQB=_v()
_(cOB,lQB)
if(_oz(z,15,e,s,gg)){lQB.wxVkey=1
}
oPB.wxXCkey=1
lQB.wxXCkey=1
}
else{cOB.wxVkey=2
}
cOB.wxXCkey=1
_(fKB,oNB)
_(oJB,fKB)
}
else{oJB.wxVkey=2
var h1B=_mz(z,'exception',['bindrefresh',16,'type',1,'visible',2],[],e,s,gg)
_(oJB,h1B)
}
_ic(x[1],e_,x[0],e,s,r,gg);
oJB.wxXCkey=1
oJB.wxXCkey=3
xIB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/list.wxml'] = [$gwx49_XC_1, './pages/ticketStub/list.wxml'];else __wxAppCode__['pages/ticketStub/list.wxml'] = $gwx49_XC_1( './pages/ticketStub/list.wxml' );
	;__wxRoute = "pages/ticketStub/list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/ticketStub/list.js";define("pages/ticketStub/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t,e,r){return e in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}function e(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,r){return function a(n,s){try{var i=e[n](s),u=i.value}catch(t){return void r(t)}if(!i.done)return Promise.resolve(u).then((function(t){a("next",t)}),(function(t){a("throw",t)}));t(u)}("next")}))}}var r,a=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var r=[],a=!0,n=!1,s=void 0;try{for(var i,u=t[Symbol.iterator]();!(a=(i=u.next()).done)&&(r.push(i.value),!e||r.length!==e);a=!0);}catch(t){n=!0,s=t}finally{try{!a&&u.return&&u.return()}finally{if(n)throw s}}return r}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},n=require("./_api"),s=require("../../scripts/utils"),i=(r=s)&&r.__esModule?r:{default:r},u=require("./_constants"),c=getApp();c.MoviePage({val_cid:"c_movie_582y0vne",data:{nickName:"",avatarUrl:"",showError:!1,unclaimedStub:0,stubList:[],offset:0,total:0,hasMore:!1,activityList:[]},onLoad:function(){var t,r=this;c.checkLogin({success:(t=e(regeneratorRuntime.mark((function t(){var e,a,s,u;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r.initData(),e=i.default.safeGet(c,"$user.wxUserInfo.userInfo.nickName",""),a=i.default.safeGet(c,"$user.wxUserInfo.userInfo.avatarUrl",""),t.prev=3,t.next=6,(0,n.getUserInfo)();case 6:s=t.sent,u=s.data,s.success&&u&&u.nickName&&u.avatarUrl&&(e=u.nickName,a=u.avatarUrl,r.setData({nickName:e,avatarUrl:a,redDot:u.redDot})),t.next=14;break;case 12:t.prev=12,t.t0=t.catch(3);case 14:case"end":return t.stop()}}),t,r,[[3,12]])}))),function(){return t.apply(this,arguments)})})},onShow:function(){this.hasShow&&this.refreshData(),this.hasShow=!0},refreshData:function(){var t,r=this;c.checkLogin({success:(t=e(regeneratorRuntime.mark((function t(){var e,a,s,u;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r.initData(),e=i.default.safeGet(c,"$user.wxUserInfo.userInfo.nickName",""),a=i.default.safeGet(c,"$user.wxUserInfo.userInfo.avatarUrl",""),t.prev=3,t.next=6,(0,n.getUserInfo)();case 6:s=t.sent,u=s.data,s.success&&u&&u.nickName&&u.avatarUrl&&(e=u.nickName,a=u.avatarUrl,r.setData({nickName:e,avatarUrl:a,redDot:u.redDot})),t.next=14;break;case 12:t.prev=12,t.t0=t.catch(3);case 14:case"end":return t.stop()}}),t,r,[[3,12]])}))),function(){return t.apply(this,arguments)})})},initData:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var r,n,s,i,u,c,o,f,v,l;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,t.getActivityList(),e.next=4,Promise.all([t.unclaimedStub(),t.getSubList(0)]);case 4:if(r=e.sent,n=a(r,2),s=n[0],!(i=n[1])){e.next=13;break}return u=i.imageList,c=i.paging,(o=u?u.length:0)>0&&(f=u,v=o,l=c.hasMore,s>0&&(!t.data.hasMore&&t.data.stubList.length<9&&9===o&&(l=!0),f=l?u.slice(0,o-1):u,v-=1),t.setData({unclaimedStub:s,stubList:f,offset:v,hasMore:l,total:c.total})),e.abrupt("return");case 13:e.next=17;break;case 15:e.prev=15,e.t0=e.catch(0);case 17:t.resetData();case 18:case"end":return e.stop()}}),e,t,[[0,15]])})))()},resetData:function(){this.setData({stubList:[],offset:0,hasMore:!1,total:0})},unclaimedStub:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var r,a;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,(0,n.getUnclaimedStubList)();case 3:if(r=e.sent,a=r.data,r.success){e.next=9;break}return t.setData({unclaimedStub:0}),e.abrupt("return",0);case 9:if(!(a&&a.length>0)){e.next=13;break}return t.unclaimedStubList=a,t.setData({unclaimedStub:a.length}),e.abrupt("return",a.length);case 13:e.next=17;break;case 15:e.prev=15,e.t0=e.catch(0);case 17:return t.setData({unclaimedStub:0}),e.abrupt("return",0);case 19:case"end":return e.stop()}}),e,t,[[0,15]])})))()},getSubList:function(t){var r=this;return e(regeneratorRuntime.mark((function e(){var a,s,i,u,c,o;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,a=r.data.stubList,s=(void 0===a?[]:a).length,i={offset:t,limit:0!==t||0===s?9:9*Math.floor(s/9)+(s%9>0?9:0)},e.next=6,(0,n.stubListV2Api)(i);case 6:if(u=e.sent,c=u.success,o=u.data,c){e.next=11;break}return e.abrupt("return",null);case 11:return e.abrupt("return",o);case 14:return e.prev=14,e.t0=e.catch(0),e.abrupt("return",null);case 17:case"end":return e.stop()}}),e,r,[[0,14]])})))()},getMore:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var r,a,n,s,i,u;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=t.data,a=r.stubList,n=r.offset,e.next=3,t.getSubList(n);case 3:(s=e.sent)&&(i=s.imageList,u=s.paging,t.setData({stubList:a.concat(i||[]),offset:n+9,hasMore:u.hasMore,total:u.total}));case 5:case"end":return e.stop()}}),e,t)})))()},getActivityList:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var r,a,s,u,c,o,f,v,l;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,(0,n.getActivityList)();case 3:if(r=e.sent,a=r.success,s=r.data,a){e.next=9;break}return t.setData({activityList:[]}),e.abrupt("return");case 9:if(!(s&&s.length>0)){e.next=32;break}for(u=!0,c=!1,o=void 0,e.prev=13,f=s[Symbol.iterator]();!(u=(v=f.next()).done);u=!0)!(l=v.value).score&&l.movieWishNum&&(l.movieWishNum=i.default.num(l.movieWishNum));e.next=21;break;case 17:e.prev=17,e.t0=e.catch(13),c=!0,o=e.t0;case 21:e.prev=21,e.prev=22,!u&&f.return&&f.return();case 24:if(e.prev=24,!c){e.next=27;break}throw o;case 27:return e.finish(24);case 28:return e.finish(21);case 29:t.setData({activityList:s}),e.next=33;break;case 32:t.setData({activityList:[]});case 33:e.next=38;break;case 35:e.prev=35,e.t1=e.catch(0),t.setData({activityList:[]});case 38:case"end":return e.stop()}}),e,t,[[0,35],[13,17,21,29],[22,,24,28]])})))()},viewUnclaimedSlide:function(){c.stubData={stubList:this.unclaimedStubList},c.goto("/pages/ticketStub/slide?stubListType=1&current=0&from=list")},viewSlide:function(e){var r=this.data,a=r.stubList,n=r.offset,s=r.total,u=r.hasMore,o=e.target.dataset.index,f=e.target.dataset.tag;c.stubData={stubList:i.default.cloneDeep(a),offset:n,total:s,hasMore:u},"print-entry-click"===f&&(this.setTag("movie",t({},this.val_cid,{bid:"b_movie_w13ccgn4_mc"})),this.stats("b_movie_w13ccgn4_mc")),a.length?c.goto("/pages/ticketStub/slide?stubListType=2&current="+o+"&from=list"):wx.showToast({title:"暂未获得票根，快去购票获取票根",icon:"none"})},jumpToActivity:function(t){var e=this.data.activityList[t.currentTarget.dataset.index];if(e){var r="/pages/ticketStub/activity?tangId="+e.activityId;c.goto(r)}},goToOrderList:function(){var e=c.getApiEnv();this.setTag("movie",t({},this.val_cid,{bid:"b_movie_bbvdjsxr_mc"})),this.stats("b_movie_bbvdjsxr_mc"),c.goto("https://"+u.I_HOST[e]+"/asgard/_ticketstub/my-order?_noShare=true")},goToRecordList:function(){var t=c.getApiEnv();this.stats("b_movie_1jewsd25_mc"),c.goto("https://"+u.I_HOST[t]+"/asgard/_ticketstub/my-record?_noShare=true")}})}();
},{isPage:true,isComponent:true,currentFile:'pages/ticketStub/list.js'});require("pages/ticketStub/list.js");$gwx49_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_2 || [];
function gz$gwx49_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_2=true;
var x=['./pages/ticketStub/pay/wxpay.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_2_1()
var c3B=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
c3B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/pay/wxpay.wxml'] = [$gwx49_XC_2, './pages/ticketStub/pay/wxpay.wxml'];else __wxAppCode__['pages/ticketStub/pay/wxpay.wxml'] = $gwx49_XC_2( './pages/ticketStub/pay/wxpay.wxml' );
	;__wxRoute = "pages/ticketStub/pay/wxpay";__wxRouteBegin = true;__wxAppCurrentFile__="pages/ticketStub/pay/wxpay.js";define("pages/ticketStub/pay/wxpay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var o=1;o<arguments.length;o++){var n=arguments[o];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},o=getApp();o.MoviePage({data:{url:""},onLoad:function(t){this.options=t,this.initApp()},initApp:function(){this.checkOptions()&&this.requestPay()},checkOptions:function(){var t=!0;return this.options.url||(wx.showToast({title:"缺少支付参数 url",icon:"none"}),t=!1),t},requestPay:function(){var n=this,i=this.options,e=i.url,s=i.orderId;o.wx2promiseify(wx.requestPayment,t({},JSON.parse(e))).then((function(){n.paySuccess(s)})).catch((function(t){/cancel$/.test(t.errMsg)&&void 0!==s?o.goto(-1):(wx.showToast({title:"支付失败:"+t.errMsg,icon:"none"}),setTimeout((function(){o.goto(-1)}),1500))}))},paySuccess:function(){var t=this.options.successRedirectUrl;t&&o.goto(t,!0)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/ticketStub/pay/wxpay.js'});require("pages/ticketStub/pay/wxpay.js");$gwx49_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_3 || [];
function gz$gwx49_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrapper'])
Z([[7],[3,'sharedUrl']])
Z([[7],[3,'localImg']])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_3=true;
var x=['./pages/ticketStub/share.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_3_1()
var l5B=e_[x[0]].j
var a6B=_n('view')
_rz(z,a6B,'class',0,e,s,gg)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,1,e,s,gg)){t7B.wxVkey=1
}
var e8B=_v()
_(a6B,e8B)
if(_oz(z,2,e,s,gg)){e8B.wxVkey=1
}
t7B.wxXCkey=1
e8B.wxXCkey=1
_(r,a6B)
_ic(x[1],e_,x[0],e,s,r,gg);
l5B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/share.wxml'] = [$gwx49_XC_3, './pages/ticketStub/share.wxml'];else __wxAppCode__['pages/ticketStub/share.wxml'] = $gwx49_XC_3( './pages/ticketStub/share.wxml' );
	;__wxRoute = "pages/ticketStub/share";__wxRouteBegin = true;__wxAppCurrentFile__="pages/ticketStub/share.js";define("pages/ticketStub/share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,a){return function r(i,n){try{var o=t[i](n),s=o.value}catch(e){return void a(e)}if(!o.done)return Promise.resolve(s).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(s)}("next")}))}}var t,a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e},r=require("./_api"),i=require("./_util.js"),n=require("../../scripts/utils"),o=(t=n)&&t.__esModule?t:{default:t},s=require("../../scripts/wxacode-unlimit"),u=getApp(),c={activityKey:"0EgaLNhPFBB3WEP9kJUPuX31PQ9XESmp",activityId:"6529857E588287C2BF546966CBA6A77E"};u.MoviePage({data:{sharedUrl:"",localImg:""},onLoad:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var a,r;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.stubShareData=u.stubShareData,u.stubShareData=null,wx.showLoading({title:"正在生成图片...",mask:!0}),!(a=t.stubShareData.newSharedUrl)){e.next=12;break}return t.setData({sharedUrl:a}),e.next=8,t.downloadPromise(a);case 8:r=e.sent,t.setData({localImg:u.getPropSafely("tempFilePath",r,"")}),e.next=13;break;case 12:t.generateStubImage();case 13:case"end":return e.stop()}}),e,t)})))()},generateStubImage:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var n,l,g,m,d,f,p,h,b,w,v,x,S,I,y,U,P,k,B,D,L,N,A,T,R,F,j,C,E,q;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,n=t.stubShareData,l=n.ticketNumber,g=n.imageUrl,m=n.rarityStubImage,d=n.rarityStubLogo,f=n.activityVersionId,p=n.stubBgType,h=n.stubBgImage,b=n.stubBgVideo,w=n.movieName,v=n.specialShow,x=n.stubBgAudio,S=n.audioBgImage,I=n.audioType,y=o.default.safeGet(u,"$user.wxUserInfo.userInfo.nickName",""),U=o.default.safeGet(u,"$user.wxUserInfo.userInfo.avatarUrl",""),e.prev=4,e.next=7,(0,r.getUserInfo)();case 7:P=e.sent,k=P.data,P.success&&k&&k.nickName&&k.avatarUrl&&(y=k.nickName,U=k.avatarUrl),e.next=15;break;case 13:e.prev=13,e.t0=e.catch(4);case 15:for(F in B=!!(1===I||x&&S),D=!!(m&&d||B)||"",L=1!==p&&h.includes(".gif")?h:"",N=1===p&&b?b:"",A=f?new Date(f.replace(/^.*?-/,"").split("-")[0]).getTime():null,T=!(A&&A>=16787232e5),R={imageUrl:g,isRarityStub:D,gifUrl:L,videoUrl:N,movieName:w,lstype:"qr",isSpecialStub:v,stubBgAudio:x,audioBgImage:S,audioType:I})Object.hasOwnProperty.call(R,F)&&(R[F]?R[F]=encodeURIComponent(R[F]):delete R[F]);return e.next=25,(0,s.getWxcode)({pageurl:"/pages/ticketStub/slide",scene:R,width:256});case 25:return j=e.sent,C=(0,i.getShareStubDrawData)({isRarityStub:D,imageUrl:g,userName:y,avatarUrl:U,erCodeImg:j,rarityStubBgImg:"https://obj.pipi.cn/festatic/common/image/cf07bcc9c99fb58a0caa2f31014f9d96.png",normalStubBgImg:"https://obj.pipi.cn/festatic/common/image/a24e4e8ebefb396e949e30b152291af3.png",isHistoryStub:T}),e.next=29,u.generateImage(a({},c,{drawData:C}));case 29:if(!(E=e.sent)){e.next=39;break}return t.setData({sharedUrl:E}),(0,r.saveImageApi)({ticketNumber:l,newSharedUrl:E}).catch(t.reportError),e.next=35,t.downloadPromise(E);case 35:q=e.sent,t.setData({localImg:u.getPropSafely("tempFilePath",q,"")}),e.next=40;break;case 39:wx.hideLoading();case 40:e.next=45;break;case 42:e.prev=42,e.t1=e.catch(0),wx.hideLoading();case 45:case"end":return e.stop()}}),e,t,[[0,42],[4,13]])})))()},hideLoading:function(){wx.hideLoading()},downloadPromise:function(e){return new Promise((function(t,a){wx.downloadFile({url:e.replace(/^(http:\/\/)/g,"https://"),success:function(e){t(e)},fail:function(){a("downloadFail")}})}))},saveShareImg:function(){var e=this,t=this.data.localImg;t&&(wx.showLoading({title:"正在保存图片...",mask:!0}),wx.authorize({scope:"scope.writePhotosAlbum",success:function(){u.saveImageToPhotosAlbum({filePath:t,reportParams:{},success:function(){e.toast("已保存到你的相册，快去分享吧！"),wx.hideLoading()},fail:function(){wx.hideLoading()}})},fail:function(){wx.showModal({content:"检测到您未打开微信图片保存授权，开启授权即可保存图片",confirmText:"去开启",confirmColor:"#2FB922",success:function(e){e.confirm&&wx.openSetting({success:function(e){e.authSetting["scope.writePhotosAlbum"]?wx.showToast({title:"获取权限成功，请再次点击保存到相册",icon:"none"}):wx.showToast({title:"获取权限失败，无法保存到相册",icon:"none"})}})}}),wx.hideLoading()}}))},onShareAppMessage:function(){var e=this.stubShareData,t=e.imageUrl,a=e.rarityStubImage,r=e.rarityStubLogo,i=e.stubBgType,n=e.stubBgImage,o=e.stubBgVideo,s=e.stubBgVideoCover,u=e.movieName;return{path:"/pages/ticketStub/slide?imageUrl="+t+"&isRarityStub="+(!(!a||!r)||"")+"&gifUrl="+(0===i&&n.includes(".gif")?n:"")+"&videoUrl="+(1===i&&o?o:"")+"&movieName="+u,title:"《"+u+"》数字纪念票根",imageUrl:n||s}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/ticketStub/share.js'});require("pages/ticketStub/share.js");$gwx49_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_4 || [];
function gz$gwx49_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'stub-wrapper'])
Z([a,[3,'pointer-events: '],[[2,'?:'],[[7],[3,'isShowBlindBoxModal']],[1,'none'],[1,'auto']]])
Z([[2,'||'],[[2,'&&'],[[7],[3,'stubList']],[[2,'>'],[[6],[[7],[3,'stubList']],[3,'length']],[1,0]]],[[7],[3,'guestImageUrl']]])
Z([[2,'!'],[[7],[3,'claimedMode']]])
Z([[7],[3,'showFirstGuide']])
Z(z[4])
Z([[2,'||'],[[7],[3,'showFirstGuide']],[[2,'&&'],[[7],[3,'firstLoadImage']],[[7],[3,'showNextGuide']]]])
Z([[2,'&&'],[[2,'||'],[[7],[3,'claimedMode']],[[2,'&&'],[[2,'!'],[[7],[3,'claimedMode']]],[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'imageHasLoad']]]],[[7],[3,'isShowMutedBtn']]])
Z([[2,'!'],[[7],[3,'guestImageUrl']]])
Z([3,'swiperChange'])
Z([3,'stub-swiper'])
Z([[7],[3,'current']])
Z([a,[[2,'/'],[1,130],[[7],[3,'ratio']]],[3,'rpx']])
Z([a,z[12][1],z[12][2]])
Z([a,[3,'height: '],[[7],[3,'cardHeight']],[3,'rpx; padding-top: '],[[2,'?:'],[[7],[3,'claimedMode']],[1,'194rpx'],[1,'56rpx']],[3,'; padding-bottom: '],[[2,'?:'],[[7],[3,'claimedMode']],[1,'104rpx'],[1,'36rpx']]])
Z([[7],[3,'stubList']])
Z([3,'index'])
Z([a,[3,'swiper-item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'imageHasLoad']],[1,'dynamic-scale'],[1,'']]])
Z([a,[3,'width: '],[[7],[3,'cardWidth']],[3,'rpx; transform: scale('],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]],[[2,'!'],[[7],[3,'initRenderSwiper']]]],[1,1],[1,0.8]],[3,'); transition: transform 500ms']])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'||'],[[7],[3,'claimedMode']],[[2,'&&'],[[2,'!'],[[7],[3,'claimedMode']]],[[6],[[7],[3,'item']],[3,'imageHasLoad']]]],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]]],[[6],[[7],[3,'item']],[3,'supportCustomTicket']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'ticketStubImageType']],[1,1]]])
Z([[7],[3,'showCustomGuide']])
Z(z[3])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'imageHasLoad']]])
Z([[2,'||'],[[2,'||'],[[7],[3,'gifUrl']],[[7],[3,'videoUrl']]],[[2,'&&'],[[7],[3,'guestStubBgAudio']],[[7],[3,'guestAudioBgImage']]]])
Z([[6],[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'giftInfo']],[3,'giftNickName']])
Z([[6],[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'giftInfo']],[3,'iconTxt']])
Z(z[8])
Z(z[8])
Z([3,'stub-btn-wrapper'])
Z([[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'giftInfo']])
Z([3,'toPrintStubHandle'])
Z([a,[3,'stub-btn scroll-view-stats '],[[2,'?:'],[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'ticketPrint']],[1,''],[1,'disabled-style']]])
Z([3,'b_movie_62nufcj2_mc'])
Z([[8],'movie_id',[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'movieId']]])
Z([3,'b_movie_xtte9jtk_mv'])
Z([[9],[[8],'movie_id',[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'movieId']]],[[8],'type',[1,2]]])
Z([[2,'&&'],[[7],[3,'isShowStubTip']],[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'ticketPrint']]])
Z([[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'ticketPrintCornerImage']])
Z([[7],[3,'temImageUrl']])
Z([[7],[3,'isShowCustomModal']])
Z([[8],'customTicketConfig',[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'customTicketConfig']]])
Z([3,'customModal'])
Z([[7],[3,'isShowNickCustomModal']])
Z([[9],[[9],[[8],'customTicketConfig',[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'customTicketConfig']]],[[8],'userNickname',[[7],[3,'userNickname']]]],[[8],'companionNickname',[[7],[3,'companionNickname']]]])
Z([3,'customNickModal'])
Z([[7],[3,'isShowLabelCustomModal']])
Z(z[41])
Z([3,'customLabelModal'])
Z([[7],[3,'showError']])
Z([3,'initData'])
Z([1,1])
Z([1,true])
Z([[7],[3,'isShowBlindBoxModal']])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'blindBoxData']]],[[8],'hideShowBlindBoxModal',[[7],[3,'hideShowBlindBoxModal']]]],[[8],'blindBoxSelectedId',[[7],[3,'blindBoxSelectedId']]]],[[8],'isShowBlindBoxRule',[[7],[3,'isShowBlindBoxRule']]]],[[8],'blindBoxAnimation',[[7],[3,'blindBoxAnimation']]]],[[8],'randomNumber1to3',[[7],[3,'randomNumber1to3']]]])
Z([3,'blindBox'])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_4=true;
var x=['./pages/ticketStub/slide.wxml','template/_custom.wxml','template/_blind-box.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_4_1()
var o0B=e_[x[0]].i
var xAC=e_[x[0]].j
_ai(o0B,x[1],e_,x[0],1,1)
_ai(o0B,x[2],e_,x[0],1,38)
var fCC=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,2,e,s,gg)){cDC.wxVkey=1
var aJC=_v()
_(cDC,aJC)
if(_oz(z,3,e,s,gg)){aJC.wxVkey=1
var fQC=_v()
_(aJC,fQC)
if(_oz(z,4,e,s,gg)){fQC.wxVkey=1
}
var cRC=_v()
_(aJC,cRC)
if(_oz(z,5,e,s,gg)){cRC.wxVkey=1
}
var hSC=_v()
_(aJC,hSC)
if(_oz(z,6,e,s,gg)){hSC.wxVkey=1
}
fQC.wxXCkey=1
cRC.wxXCkey=1
hSC.wxXCkey=1
}
var tKC=_v()
_(cDC,tKC)
if(_oz(z,7,e,s,gg)){tKC.wxVkey=1
}
var eLC=_v()
_(cDC,eLC)
if(_oz(z,8,e,s,gg)){eLC.wxVkey=1
var oTC=_mz(z,'swiper',['bindchange',9,'class',1,'current',2,'nextMargin',3,'previousMargin',4,'style',5],[],e,s,gg)
var cUC=_v()
_(oTC,cUC)
var oVC=function(aXC,lWC,tYC,gg){
var b1C=_mz(z,'view',['class',17,'style',1],[],aXC,lWC,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,19,aXC,lWC,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(b1C,x3C)
if(_oz(z,20,aXC,lWC,gg)){x3C.wxVkey=1
var f5C=_v()
_(x3C,f5C)
if(_oz(z,21,aXC,lWC,gg)){f5C.wxVkey=1
}
f5C.wxXCkey=1
}
var o4C=_v()
_(b1C,o4C)
if(_oz(z,22,aXC,lWC,gg)){o4C.wxVkey=1
var c6C=_v()
_(o4C,c6C)
if(_oz(z,23,aXC,lWC,gg)){c6C.wxVkey=1
}
c6C.wxXCkey=1
}
o2C.wxXCkey=1
x3C.wxXCkey=1
o4C.wxXCkey=1
_(tYC,b1C)
return tYC
}
cUC.wxXCkey=2
_2z(z,15,oVC,e,s,gg,cUC,'item','index','index')
_(eLC,oTC)
}
else{eLC.wxVkey=2
var h7C=_v()
_(eLC,h7C)
if(_oz(z,24,e,s,gg)){h7C.wxVkey=1
}
h7C.wxXCkey=1
}
var bMC=_v()
_(cDC,bMC)
if(_oz(z,25,e,s,gg)){bMC.wxVkey=1
}
var oNC=_v()
_(cDC,oNC)
if(_oz(z,26,e,s,gg)){oNC.wxVkey=1
}
var xOC=_v()
_(cDC,xOC)
if(_oz(z,27,e,s,gg)){xOC.wxVkey=1
}
var oPC=_v()
_(cDC,oPC)
if(_oz(z,28,e,s,gg)){oPC.wxVkey=1
var o8C=_n('view')
_rz(z,o8C,'class',29,e,s,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,30,e,s,gg)){c9C.wxVkey=1
}
var o0C=_mz(z,'button',['bindtap',31,'class',1,'data-val_bid',2,'data-val_lab',3,'data-view_bid',4,'data-view_lab',5],[],e,s,gg)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,37,e,s,gg)){lAD.wxVkey=1
}
var aBD=_v()
_(o0C,aBD)
if(_oz(z,38,e,s,gg)){aBD.wxVkey=1
}
lAD.wxXCkey=1
aBD.wxXCkey=1
_(o8C,o0C)
c9C.wxXCkey=1
_(oPC,o8C)
}
else{oPC.wxVkey=2
}
aJC.wxXCkey=1
tKC.wxXCkey=1
eLC.wxXCkey=1
bMC.wxXCkey=1
oNC.wxXCkey=1
xOC.wxXCkey=1
oPC.wxXCkey=1
}
var hEC=_v()
_(fCC,hEC)
if(_oz(z,39,e,s,gg)){hEC.wxVkey=1
}
var oFC=_v()
_(fCC,oFC)
if(_oz(z,40,e,s,gg)){oFC.wxVkey=1
var tCD=_v()
_(oFC,tCD)
var eDD=_oz(z,42,e,s,gg)
var bED=_gd(x[0],eDD,e_,d_)
if(bED){
var oFD=_1z(z,41,e,s,gg) || {}
var cur_globalf=gg.f
tCD.wxXCkey=3
bED(oFD,oFD,tCD,gg)
gg.f=cur_globalf
}
else _w(eDD,x[0],1,13371)
}
var cGC=_v()
_(fCC,cGC)
if(_oz(z,43,e,s,gg)){cGC.wxVkey=1
var xGD=_v()
_(cGC,xGD)
var oHD=_oz(z,45,e,s,gg)
var fID=_gd(x[0],oHD,e_,d_)
if(fID){
var cJD=_1z(z,44,e,s,gg) || {}
var cur_globalf=gg.f
xGD.wxXCkey=3
fID(cJD,cJD,xGD,gg)
gg.f=cur_globalf
}
else _w(oHD,x[0],1,13515)
}
var oHC=_v()
_(fCC,oHC)
if(_oz(z,46,e,s,gg)){oHC.wxVkey=1
var hKD=_v()
_(oHC,hKD)
var oLD=_oz(z,48,e,s,gg)
var cMD=_gd(x[0],oLD,e_,d_)
if(cMD){
var oND=_1z(z,47,e,s,gg) || {}
var cur_globalf=gg.f
hKD.wxXCkey=3
cMD(oND,oND,hKD,gg)
gg.f=cur_globalf
}
else _w(oLD,x[0],1,13697)
}
var lIC=_v()
_(fCC,lIC)
if(_oz(z,49,e,s,gg)){lIC.wxVkey=1
var lOD=_mz(z,'exception',['bindrefresh',50,'type',1,'visible',2],[],e,s,gg)
_(lIC,lOD)
}
cDC.wxXCkey=1
hEC.wxXCkey=1
oFC.wxXCkey=1
cGC.wxXCkey=1
oHC.wxXCkey=1
lIC.wxXCkey=1
lIC.wxXCkey=3
_(r,fCC)
var oBC=_v()
_(r,oBC)
if(_oz(z,53,e,s,gg)){oBC.wxVkey=1
var aPD=_v()
_(oBC,aPD)
var tQD=_oz(z,55,e,s,gg)
var eRD=_gd(x[0],tQD,e_,d_)
if(eRD){
var bSD=_1z(z,54,e,s,gg) || {}
var cur_globalf=gg.f
aPD.wxXCkey=3
eRD(bSD,bSD,aPD,gg)
gg.f=cur_globalf
}
else _w(tQD,x[0],1,13946)
}
_ic(x[3],e_,x[0],e,s,r,gg);
oBC.wxXCkey=1
o0B.pop()
o0B.pop()
xAC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/slide.wxml'] = [$gwx49_XC_4, './pages/ticketStub/slide.wxml'];else __wxAppCode__['pages/ticketStub/slide.wxml'] = $gwx49_XC_4( './pages/ticketStub/slide.wxml' );
	;__wxRoute = "pages/ticketStub/slide";__wxRouteBegin = true;__wxAppCurrentFile__="pages/ticketStub/slide.js";define("pages/ticketStub/slide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}function e(t){if(Array.isArray(t)){for(var e=0,i=Array(t.length);e<t.length;e++)i[e]=t[e];return i}return Array.from(t)}function i(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,i){return function a(r,n){try{var o=e[r](n),s=o.value}catch(t){return void i(t)}if(!o.done)return Promise.resolve(s).then((function(t){a("next",t)}),(function(t){a("throw",t)}));t(s)}("next")}))}}var a,r=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var i=[],a=!0,r=!1,n=void 0;try{for(var o,s=t[Symbol.iterator]();!(a=(o=s.next()).done)&&(i.push(o.value),!e||i.length!==e);a=!0);}catch(t){r=!0,n=t}finally{try{!a&&s.return&&s.return()}finally{if(r)throw n}}return i}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},n=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t},o=require("./_api"),s=require("./_util.js"),u=require("../../scripts/utils"),c=(a=u)&&a.__esModule?a:{default:a},d=require("./_constants"),h=getApp(),m={activityKey:"0EgaLNhPFBB3WEP9kJUPuX31PQ9XESmp",activityId:"6529857E588287C2BF546966CBA6A77E",stopWhenError:1},g=2*h.$systemInfo.windowHeight-558,l=g>884?884:g,b=235*l/442,p=b/470;h.MoviePage({val_cid:"c_movie_31edg65a",data:{cardWidth:b,cardHeight:l,ratio:p,showError:!1,claimedMode:!0,guestImageUrl:"",guestVideoLoadedMeta:!1,stubList:[],current:0,initRenderSwiper:!0,showFirstGuide:!1,firstLoadImage:!1,showNextGuide:!1,isRarityStub:!1,offset:0,total:0,hasMore:!1,isShowMutedBtn:!1,isMuted:!1,guestShowAudio:!0,guestStubBgAudio:"",guestAudioBgImage:"",isShowCustomModal:!1,isShowNickCustomModal:!1,isShowLabelCustomModal:!1,showCustomGuide:!1,userNickname:"",companionNickname:"",isShowStubTip:!1,BUTTON_ICON:d.BUTTON_ICON,isShowBlindBoxModal:!1,hideShowBlindBoxModal:!1,blindBoxSelectedId:"",isShowBlindBoxRule:!1,blindBoxAnimation:!1,randomNumber1to3:null},onLoad:function(t){var e=this;this.options=t,this.options.movieId=Number(t.movieId||0),this.options.current=Number(t.current||0),h.checkLogin({success:function(){e.nickName=c.default.safeGet(h,"$user.wxUserInfo.userInfo.nickName","").replace(/\s/g,""),(0,o.getUserInfo)().then((function(t){var i=t.data;t.success&&i&&i.nickName&&(e.nickName=i.nickName.replace(/\s/g,""))})).catch((function(){})),e.initData();var t=h.get("stub_has_show_first_guide"),i=h.get("stub_has_show_next_guide"),a=h.get("stub_has_show_custom_guide"),r=h.get("stub_has_show_first_tip");e.setData({showFirstGuide:!t,showNextGuide:!i,showCustomGuide:!a,isShowStubTip:!r})}})},onShow:function(){var t=this.data,e=t.stubList,i=t.current;this.innerAudioContext&&e[i]&&e[i].showAudio&&this.innerAudioContext.play()},onHide:function(){this.innerAudioContext&&this.innerAudioContext.pause()},onUnload:function(){this.innerAudioContext&&this.innerAudioContext.destroy()},initData:function(){var t=this;return i(regeneratorRuntime.mark((function e(){var i,a,r,s,u,c,d,m,g,l,b,p,f,w,x,S,v,k,B,y,I,T,L,A,N,M,_,D,C,U,R,E,P,G,O,H,j,q,F;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=t.options,a=i.stubListType,r=i.orderId,s=i.movieId,u=i.current,c=i.imageUrl,d=i.videoUrl,m=i.from,g=i.movieName,l=i.ticketNumber,e.prev=1,!a&&!r){e.next=48;break}if(t.current=u,"list"!==m||!h.stubData){e.next=13;break}if(b="1"!==a,p=h.stubData,f=p.stubList,w=p.total,x=!1,S=!1,f.forEach((function(t){t.showAudio=!(2!==t.stubBgType||!t.stubBgAudio||!t.audioBgImage),t.isGifUrl=!!t.stubBgImage&&t.stubBgImage.includes(".gif")})),b){if(v=f[t.current],(k=w-f.length)>0)for(t.hasLoadMore=!0,B=0;B<k;B++)f.push({});S=1===v.stubBgType&&1===v.audioType||2===v.stubBgType,x=S||v.specialShow||!(!v.rarityStubImage||!v.rarityStubLogo)}return t.setData(n({showError:!1,claimedMode:b,current:t.current,isRarityStub:x,isShowMutedBtn:S},h.stubData),(function(){h.stubData=null,t.setData({initRenderSwiper:!1}),t.playAudio(),b||t.viewReport()})),e.abrupt("return");case 13:if("1"!==a&&!r){e.next=26;break}return e.next=16,(0,o.getUnclaimedStubList)();case 16:if(y=e.sent,I=y.data,y.success){e.next=22;break}return t.setData({showError:!0}),e.abrupt("return");case 22:if(!(I&&I.length>0)){e.next=26;break}for(T=0;T<I.length;T++)L=I[T],s&&L.movieId===s&&(t.current=T);return t.setData({showError:!1,claimedMode:!1,stubList:I,current:t.current,isShowMutedBtn:!1},(function(){t.setData({initRenderSwiper:!1}),t.viewReport()})),e.abrupt("return");case 26:return A={offset:0,limit:10*Math.ceil(t.current/10)+10},r?A.topOrderId=r:s&&(A.topMovieId=s),l&&(A.ticketNumber=l),e.next=31,(0,o.stubListV2Api)(A);case 31:if(N=e.sent,M=N.data,N.success){e.next=37;break}return t.setData({showError:!0}),e.abrupt("return");case 37:if(D=(_=M||{}).imageList,C=_.paging,!(D&&D.length>0)){e.next=48;break}if((U=D).forEach((function(t){t.showAudio=!(2!==t.stubBgType||!t.stubBgAudio||!t.audioBgImage),t.isGifUrl=!!t.stubBgImage&&t.stubBgImage.includes(".gif")})),R=U[t.current],E=1===R.stubBgType&&1===R.audioType||2===R.stubBgType,P=E||R.specialShow||!(!R.rarityStubImage||!R.rarityStubLogo),(G=C.total-D.length)>0)for(t.hasLoadMore=!0,O=0;O<G;O++)U.push({});return t.setData({showError:!1,claimedMode:!0,stubList:U,current:t.current,isRarityStub:P,offset:A.limit,total:C.total,hasMore:C.hasMore,isShowMutedBtn:E},(function(){t.setData({initRenderSwiper:!1}),t.playAudio()})),e.abrupt("return");case 48:if(!c){e.next=56;break}return g&&wx.setNavigationBarTitle({title:"《"+g+"》数字纪念票根"}),H=!!("1"===t.options.audioType||t.options.stubBgAudio&&t.options.audioBgImage),j="true"===t.options.isSpecialStub,q="true"===t.options.isRarityStub,F=t.options.gifUrl&&t.options.gifUrl.includes(".gif")?t.options.gifUrl:"",t.setData({showError:!1,claimedMode:!0,guestImageUrl:c,gifUrl:F,videoUrl:d,isRarityStub:j||q,isSpecialStub:j,isShowMutedBtn:H,isMuted:!H,guestShowAudio:!0,guestStubBgAudio:t.options.stubBgAudio,guestAudioBgImage:t.options.audioBgImage},(function(){t.setData({initRenderSwiper:!1}),t.playAudio()})),e.abrupt("return");case 56:t.setData({showError:!0}),e.next=62;break;case 59:e.prev=59,e.t0=e.catch(1),t.setData({showError:!0});case 62:case"end":return e.stop()}}),e,t,[[1,59]])})))()},getSubList:function(){var t=this;return i(regeneratorRuntime.mark((function e(){var i,a,r,s,u,c,d,h,m,g,l,b,p,f,w;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,i=t.data.offset,a=t.options,r=a.orderId,s=a.movieId,u=a.ticketNumber,c={offset:i,limit:10},r?c.topOrderId=r:s&&(c.topMovieId=s),u&&(c.ticketNumber=u),e.next=8,(0,o.stubListV2Api)(c);case 8:if(d=e.sent,h=d.success,m=d.data,h){e.next=14;break}return t.hasLoadMore=!0,e.abrupt("return");case 14:if(l=(g=m||{}).imageList,b=g.paging,l&&l.length>0){for(p={},f=0;f<l.length;f++)w="stubList["+(i+f)+"]",l[f].showAudio=!(2!==l[f].stubBgType||!l[f].stubBgAudio||!l[f].audioBgImage),p[w]=l[f];t.setData(n({},p,{offset:i+10,hasMore:b.hasMore}),(function(){t.hasLoadMore=!0}))}else t.hasLoadMore=!0;e.next=21;break;case 18:e.prev=18,e.t0=e.catch(0),t.hasLoadMore=!0;case 21:case"end":return e.stop()}}),e,t,[[0,18]])})))()},noop:function(){},firstOpenCard:function(t){var e=this.data.stubList;h.set("stub_has_show_first_guide",!0),this.setData({showFirstGuide:!1}),e.length>1?this.setData({showNextGuide:!0}):(h.set("stub_has_show_next_guide",!0),this.setData({showNextGuide:!1})),this.openCard(t)},openCard:function(a){var s=this;return i(regeneratorRuntime.mark((function i(){var u,c,d,m,g,l,b,p,f,w,x,S,v,k,B,y;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(u=s.data,c=u.stubList,d=u.current,m=a.currentTarget.dataset.index,g=c[m],d===m){i.next=5;break}return i.abrupt("return");case 5:if(!g){i.next=28;break}if(l=g.activityId,b=g.orderId,p=g.seat,f=g.hasTicketPreselection,!l||!f){i.next=26;break}if(!s.data.isShowBlindBoxModal){i.next=10;break}return i.abrupt("return");case 10:if(!g.blindBoxData){i.next=14;break}return s.setData({isShowBlindBoxModal:!0,hideShowBlindBoxModal:!1,blindBoxSelectedId:"",isShowBlindBoxRule:!1,blindBoxAnimation:!1,randomNumber1to3:null}),s.stats("view","b_movie_xqd77nlq_mv"),i.abrupt("return");case 14:return wx.showLoading({title:"加载中...",mask:!0}),i.next=17,Promise.all([(0,o.tangApi)(l),(0,o.getActivityGroupInfo)({seat:p,orderId:b,activityId:l})]).catch((function(){wx.hideLoading(),wx.showToast({icon:"none",title:"操作失败，稍后重试~"})}));case 17:w=i.sent,x=r(w,2),S=x[0],v=x[1],k=h.getPropSafely("custom.ticketStubTemplate.blindBoxConfig",S,""),wx.hideLoading(),k&&v&&v.success?(B="stubList["+d+"].blindBoxData",0===(y=Object.keys(v.data.wordToStyleIdListMap||{})).length?(wx.showLoading({title:"正在生成图片...",mask:!0}),s.generateStubImage(g)):(s.setData(t({isShowBlindBoxModal:!0,hideShowBlindBoxModal:!1,blindBoxSelectedId:"",isShowBlindBoxRule:!1,blindBoxAnimation:!1,randomNumber1to3:null},B,n({},k,{wordToStyleIdList:[].concat(e(y),["随机抽取，掉落惊喜"]),activityGroupInfo:v.data}))),s.stats("view","b_movie_xqd77nlq_mv"))):wx.showToast({icon:"none",title:"操作失败，稍后重试~"}),i.next=28;break;case 26:wx.showLoading({title:"正在生成图片...",mask:!0}),s.generateStubImage(g);case 28:case"end":return i.stop()}}),i,s)})))()},generateStubImage:function(e){var a=this;return i(regeneratorRuntime.mark((function i(){var r,u,c,d,g,l,b,p,f,w,x,S,v,k,B,y,I,T,L,A;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return i.prev=0,r=a.data,u=r.current,c=r.stubList,d=r.blindBoxSelectedId,g="stubList["+u+"].imageUrl",l="stubList["+u+"].newSharedUrl",p=(b=e).seat,f=b.orderId,w=b.activityId,x=b.blindBoxData,S={seat:p,orderId:f,activityId:w},v=void 0,x&&"随机抽取，掉落惊喜"!==d&&(S.groupId=x.activityGroupInfo.groupId,S.styleIdList=x.activityGroupInfo.wordToStyleIdListMap[d]),i.next=10,(0,o.getTicketStubStyle)(S);case 10:return k=i.sent,B=k.success,y=k.data,B&&e||(wx.hideLoading(),wx.showToast({icon:"none",title:"票根生成失败，稍后重试~"})),(e=Object.assign(y,e)).showAudio=!(2!==e.stubBgType||!e.stubBgAudio||!e.audioBgImage),e.isGifUrl=!!e.stubBgImage&&e.stubBgImage.includes(".gif"),e.showTicketSerialNum&&e.serialNumBgImage&&(e.stubNumber=e.activityNumber||e.number),y.specialActivity||(1===e.stubBgType&&1===e.audioType||2===e.stubBgType)&&(e.rarityStubImage="https://obj.pipi.cn/tangram/299e50c1f6b604bfb414cc7f92206117.png",e.rarityStubLogo="https://p0.pipi.cn/rock/prod/common/image/ec5b40b52de214e39acb8a1aed4592f8.png?imageMogr2/thumbnail/2500x2500%3E"),v=(0,s.getStubDrawData)(n({},e,{userName:a.nickName})),c[u]=e,i.next=23,h.generateImage(n({},m,{drawData:v}));case 23:I=i.sent,Array.isArray(I)&&(I=I[0]?I[0].url:""),I?(T=1===e.stubBgType&&1===e.audioType||2===e.stubBgType,2===e.ticketStubImageType?a.setData((t(L={stubList:c,temImageUrl:I},l,""),t(L,"isShowMutedBtn",T),L)):(a.stats("b_movie_9rwehbgn_mc",{type:e.hasTicketPreselection?1:0}),a.setData((t(A={stubList:c},g,I),t(A,"isShowMutedBtn",T),A))),(0,o.saveImageApi)({ticketNumber:e.ticketNumber,imageUrl:I,stubNum:e.stubNumber||0,ticketStubImageType:e.ticketStubImageType}).then((function(){})).catch(a.reportError)):(wx.hideLoading(),wx.showToast({icon:"none",title:"票根生成失败，稍后重试~"})),i.next=32;break;case 28:i.prev=28,i.t0=i.catch(0),wx.hideLoading(),wx.showToast({icon:"none",title:"票根生成失败，稍后重试~"});case 32:case"end":return i.stop()}}),i,a,[[0,28]])})))()},imgOnLoad:function(e){var i=this,a=this.data,r=a.claimedMode,n=a.stubList,o=a.showNextGuide;if(!r){var s=e.target.dataset.index,u=n[s];if(u){var c,d="stubList["+s+"].imageHasLoad",h="stubList["+s+"].hasOpenEnd",m=1===u.stubBgType&&1===u.audioType||2===u.stubBgType,g=m||u.specialShow||!(!u.rarityStubImage||!u.rarityStubLogo);this.setData((t(c={},d,!0),t(c,"isShowMutedBtn",m),t(c,"isRarityStub",g),c),(function(){i.playAudio()})),setTimeout((function(){i.setData(t({},h,!0))}),1e3)}o&&!this.timeoutTimer&&(this.timeoutTimer=setTimeout((function(){i.setData({firstLoadImage:!0})}),1e3)),wx.hideLoading()}},imgOnError:function(){this.data.claimedMode||wx.hideLoading()},swiperChange:function(t){var e=this,i=this.data,a=i.stubList,r=i.showNextGuide,n=i.total,o=i.hasMore,s=i.claimedMode,u=t.detail.current,c=a[u];r&&(h.set("stub_has_show_next_guide",!0),this.setData({showNextGuide:!1}));var d=1===c.stubBgType&&1===c.audioType||2===c.stubBgType,m=d||c.specialShow||!!(c.rarityStubImage&&c.rarityStubLogo&&c.imageUrl);if(this.setData({current:u,isShowMutedBtn:d,isRarityStub:m},(function(){e.playAudio()})),o&&u+1<n&&this.hasLoadMore){var g=a[u+5];g&&g.imageUrl||(this.hasLoadMore=!1,this.getSubList())}s||c.imageUrl||this.viewReport()},downloadPromise:function(t){return new Promise((function(e,i){wx.downloadFile({url:t.replace(/^(http:\/\/)/g,"https://"),success:function(t){e(t)},fail:function(){i("downloadFail")}})}))},toDownloadStub:function(){var t=this;return i(regeneratorRuntime.mark((function e(){var i,a,r,n,o,s;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=t.data,a=i.current,r=i.stubList,(n=r[a]||{}).imageUrl){e.next=5;break}return t.toast("领取后可下载！"),e.abrupt("return");case 5:return wx.showLoading({title:"正在下载图片...",mask:!0}),e.next=9,t.downloadPromise(n.imageUrl);case 9:if(o=e.sent,s=h.getPropSafely("tempFilePath",o,"")){e.next=13;break}return e.abrupt("return");case 13:wx.authorize({scope:"scope.writePhotosAlbum",success:function(){h.saveImageToPhotosAlbum({filePath:s,reportParams:{},success:function(){t.toast("已保存到你的相册，快去分享吧！"),wx.hideLoading()},fail:function(){wx.hideLoading()}})},fail:function(){wx.showModal({content:"检测到您未打开微信图片保存授权，开启授权即可保存图片",confirmText:"去开启",confirmColor:"#2FB922",success:function(t){t.confirm&&wx.openSetting({success:function(t){t.authSetting["scope.writePhotosAlbum"]?wx.showToast({title:"获取权限成功，请再次点击保存到相册",icon:"none"}):wx.showToast({title:"获取权限失败，无法保存到相册",icon:"none"})}})}}),wx.hideLoading()}});case 14:case"end":return e.stop()}}),e,t)})))()},toShareStub:function(){var t=this;return i(regeneratorRuntime.mark((function e(){var i,a,r,n,s,u,c,d,m;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=t.data,a=i.current,r=i.stubList,!(n=r[a])||!n.imageUrl){e.next=20;break}return t.setTag("movie",{c_movie_31edg65a:{bid:"b_movie_op83q5oi_mc",movie_id:n.movieId}}),t.stats("b_movie_op83q5oi_mc",{movie_id:n.movieId}),h.stubShareData=n,e.next=8,(0,o.getTicketStubStatus)({ticketNumber:n.ticketNumber});case 8:if(s=e.sent,u=s.data,c=s.success,d=s.error,m=void 0===d?{}:d,u&&c){e.next=17;break}return wx.showToast({icon:"none",title:m.message||"票根状态有误",duration:2e3}),setTimeout((function(){return h.goto("/pages/ticketStub/list",!0)}),2e3),e.abrupt("return");case 17:h.goto("/pages/ticketStub/share"),e.next=21;break;case 20:wx.showToast({icon:"none",title:"领取后可分享票根"});case 21:case"end":return e.stop()}}),e,t)})))()},hideStubTipHandle:function(){h.set("stub_has_show_first_tip",!0,{expires:864e4}),this.setData({isShowStubTip:!1})},toPrintStubHandle:function(){var e=this;return i(regeneratorRuntime.mark((function i(){var a,r,u,c,g,l,b,p,f,w,x,S,v,k,B,y,I,T,L,A,N,M,_,D,C,U,R,E,P,G,O,H,j,q,F,V;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(a=h.getApiEnv(),r=e.data,u=r.current,c=r.stubList,g=c[u]||{},b=(l=g).seat,p=l.orderId,f=l.activityId,w=l.ticketPrint,x=l.imageUrl){i.next=6;break}return i.abrupt("return");case 6:if(w){i.next=9;break}return wx.showToast({title:"不支持打印，可选择其他纪念票进行打印",icon:"none"}),i.abrupt("return");case 9:return e.setTag("movie",t({},e.val_cid,{bid:"b_movie_62nufcj2_mc"})),i.next=12,(0,o.getTicketStubStatus)({ticketNumber:g.ticketNumber});case 12:if(S=i.sent,v=S.data,k=S.success,B=S.error,y=void 0===B?{}:B,v&&k){i.next=21;break}return wx.showToast({icon:"none",title:y.message||"票根状态有误",duration:2e3}),setTimeout((function(){return h.goto("/pages/ticketStub/list",!0)}),2e3),i.abrupt("return");case 21:return i.next=23,(0,o.getTicketStubStyle)({seat:b,orderId:p,activityId:f});case 23:if(I=i.sent,T=I.success,L=I.data,T&&g){i.next=28;break}return i.abrupt("return");case 28:if(g=Object.assign(g,L),N=(A=g).ticketNumber,M=A.imageUrl,_=A.printImageUrl,D=A.redrawn,C=A.ticketStubImageType,U=M||x,!D){i.next=61;break}return i.prev=32,void 0,g.showAudio=!(2!==g.stubBgType||!g.stubBgAudio||!g.audioBgImage),g.isGifUrl=!!g.stubBgImage&&g.stubBgImage.includes(".gif"),g.showTicketSerialNum&&g.serialNumBgImage&&(g.stubNumber=g.activityNumber||g.number),L.specialActivity||(1===g.stubBgType&&1===g.audioType||2===g.stubBgType)&&(g.rarityStubImage="https://obj.pipi.cn/tangram/299e50c1f6b604bfb414cc7f92206117.png",g.rarityStubLogo="https://p0.pipi.cn/rock/prod/common/image/ec5b40b52de214e39acb8a1aed4592f8.png?imageMogr2/thumbnail/2500x2500%3E"),R=(0,s.getStubDrawData)(n({},g,{userName:e.nickName,ticketStubImageType:1})),c[u]=g,i.next=42,h.generateImage(n({},m,{drawData:R}));case 42:if(E=i.sent,Array.isArray(E)&&(E=E[0]?E[0].url:""),c[u].redrawn=!1,c[u].imageUrl=2!==C?E:M,!E){i.next=53;break}U=E,G=c[u].redrawn,O=c[u].imageUrl,e.setData((t(P={stubList:c},G,!1),t(P,O,2!==C?U:M),P)),i.next=55;break;case 53:return wx.showToast({icon:"none",title:"生成打印图片失败，稍后重试~"}),i.abrupt("return");case 55:i.next=61;break;case 57:return i.prev=57,i.t0=i.catch(32),wx.showToast({icon:"none",title:"生成打印图片失败，稍后重试~"}),i.abrupt("return");case 61:if(!_){i.next=64;break}return h.goto("https://"+d.I_HOST[a]+"/asgard/_ticketstub/print?ticketNumber="+N+"&ticketImageUrl="+U+"&_noShare=true"),i.abrupt("return");case 64:return wx.showLoading({title:"正在生成打印图片...",mask:!0}),i.prev=65,H="",(1===g.stubBgType&&1===g.audioType||2===g.stubBgType||g.rarityStubImage&&g.rarityStubLogo)&&(H="https://p0.pipi.cn/tangram/prod/e861c6b5acde3d6104e557441306c28e.png?imageMogr2/thumbnail/2500x2500%253E"),j=(0,s.getPrintStubDrawData)({imageUrl:U,rarityStubImage:H,stubBgColor:g.stubBgColor}),i.next=71,h.generateImage(n({},m,{drawData:j}));case 71:q=i.sent,Array.isArray(q)&&(q=q[0]?q[0].url:""),q?(F={},V="stubList["+u+"].printImageUrl",c[u].printImageUrl=q,e.setData(t({stubList:c},V,q)),2!==C&&(F.imageUrl=U),(0,o.saveImageApi)(n({ticketNumber:N,printImageUrl:q,stubNum:g.stubNumber||0},F)).then((function(t){wx.hideLoading(),t&&t.success&&t.data?h.goto("https://"+d.I_HOST[a]+"/asgard/_ticketstub/print?ticketNumber="+N+"&ticketImageUrl="+U+"&_noShare=true"):wx.showToast({icon:"none",title:"生成打印图片失败，稍后重试~"})})).catch((function(t){wx.hideLoading(),wx.showToast({icon:"none",title:"生成打印图片失败，稍后重试~"}),e.reportError(t)}))):(wx.hideLoading(),wx.showToast({icon:"none",title:"生成打印图片失败，稍后重试~"})),i.next=80;break;case 76:i.prev=76,i.t1=i.catch(65),wx.hideLoading(),wx.showToast({icon:"none",title:"生成打印图片失败，稍后重试~"});case 80:case"end":return i.stop()}}),i,e,[[32,57],[65,76]])})))()},toHandselHandle:function(){var t=this;return i(regeneratorRuntime.mark((function e(){var i,a,r,n,s,u,c,m,g,l,b,p,f,w;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=h.getApiEnv(),a=t.data,r=a.current,n=a.stubList,s=n[r]||{},u=s.giftInfo,c=void 0===u?{}:u,m=s.imageUrl,g=s.ticketNumber,m){e.next=6;break}return e.abrupt("return");case 6:if(c&&c.isAllowGift){e.next=9;break}return wx.showToast({title:"好友赠送的纪念票不支持转赠哦～",icon:"none"}),e.abrupt("return");case 9:return e.next=11,(0,o.getTicketStubStatus)({ticketNumber:g});case 11:if(l=e.sent,b=l.data,p=l.success,f=l.error,w=void 0===f?{}:f,b&&p){e.next=20;break}return wx.showToast({icon:"none",title:w.message||"票根状态有误",duration:2e3}),setTimeout((function(){return h.goto("/pages/ticketStub/list",!0)}),2e3),e.abrupt("return");case 20:h.goto("https://"+d.I_HOST[i]+"/asgard/_ticketstub/handsel-detail?ticketNumber="+g);case 21:case"end":return e.stop()}}),e,t)})))()},toStubList:function(){h.goto("/pages/ticketStub/list")},videoLoadedMeta:function(e){var i=this.data.stubList,a=e.target.dataset.index;if(i[a]){var r="stubList["+a+"].videoLoadedMeta";this.setData(t({},r,!0))}},guestVideoLoadedMeta:function(){this.setData({guestVideoLoadedMeta:!0})},controlMuted:function(){var t=this,e=!this.data.isMuted;this.setData({isMuted:e},(function(){t.innerAudioContext&&(t.innerAudioContext.volume=e?0:1)}))},playAudio:function(){var e=this,i=this.data,a=i.claimedMode,r=i.current,n=i.stubList,o=i.isMuted,s=i.guestStubBgAudio,u=i.guestAudioBgImage,c=n[r],d=!(!s||!u);if(this.audioTimer&&clearTimeout(this.audioTimer),this.innerAudioContext&&this.innerAudioContext.destroy(),d||c&&(a||!a&&c.imageHasLoad)&&c.imageUrl&&2===c.stubBgType&&c.stubBgAudio&&c.audioBgImage){var h=d?"guestShowAudio":"stubList["+r+"].showAudio";this.innerAudioContext=wx.createInnerAudioContext(),wx.setInnerAudioOption({obeyMuteSwitch:!1}),this.innerAudioContext.src=d?s:c.stubBgAudio,this.innerAudioContext.volume=o?0:1,this.innerAudioContext.onEnded((function(){e.setData(t({},h,!1))})),this.audioTimer=setTimeout((function(){e.innerAudioContext&&e.innerAudioContext.play()}),200),this.setData(t({},h,!0))}},handleAudioPlay:function(){var e=this.data,i=e.current,a=e.stubList,r=e.guestStubBgAudio,n=e.guestAudioBgImage,o=!(!r||!n);if(a[i]||o){var s=o?"guestShowAudio":"stubList["+i+"].showAudio";this.setData(t({},s,!0))}this.innerAudioContext&&this.innerAudioContext.play()},handleCustom:function(){this.closeCustomGuide(),this.setData({isShowCustomModal:!0})},temImgOnLoad:function(){var e;wx.hideLoading(),wx.showToast({icon:"none",title:"票根定制成功",duration:2e3});var i=this.data,a=i.current,r=i.temImageUrl,n="stubList["+a+"].imageUrl",o="stubList["+a+"].ticketStubImageType";this.setData((t(e={},n,r),t(e,o,2),t(e,"temImageUrl",null),e))},temImgOnError:function(){wx.hideLoading(),wx.showToast({icon:"none",title:"票根定制失败",duration:2e3})},closeCustomGuide:function(){this.setData({showCustomGuide:!1}),h.set("stub_has_show_custom_guide",!0)},closeCustomModal:function(){this.setData({isShowCustomModal:!1})},showNickCustomModal:function(){this.setData({isShowCustomModal:!1,isShowNickCustomModal:!0,userNickname:this.nickName})},backToCustomModal:function(){this.setData({userNickname:"",companionNickname:"",isShowCustomModal:!0,isShowNickCustomModal:!1})},confirmNickBtn:function(){var e=this;return i(regeneratorRuntime.mark((function i(){var a,r,s,u,c,d,h,m,g,l,b,p;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(a=e.data,r=a.stubList,s=a.current,u=a.userNickname,c=a.companionNickname,d=void 0===c?"":c,u){i.next=4;break}return wx.showToast({icon:"none",title:"请输入观影人昵称"}),i.abrupt("return");case 4:if(!(u.length>8||d.length>8)){i.next=7;break}return wx.showToast({icon:"none",title:"最多输入8个字哦～"}),i.abrupt("return");case 7:return h={userNickname:u,companionNickname:d,activityId:r[s].activityId},i.next=10,(0,o.reviewNickName)(h);case 10:if(m=i.sent,g=m.success,l=m.data,!g||!l){i.next=24;break}if(e.setData({isShowNickCustomModal:!1,userNickname:"",companionNickname:""}),!(b=r[s])){i.next=22;break}return wx.showLoading({title:"正在定制图片...",mask:!0}),i.next=20,e.generateStubImage(n({},b,{firstUserName:"@"+u,secondtUserName:d?"@"+d:"",ticketStubImageType:2}));case 20:p="stubList["+s+"].printImageUrl",e.setData(t({},p,""));case 22:i.next=25;break;case 24:wx.showToast({icon:"none",title:"昵称不符合规定，请重新编辑"});case 25:case"end":return i.stop()}}),i,e)})))()},showLabelCustomModal:function(){this.setData({isShowCustomModal:!1,isShowLabelCustomModal:!0})},showCustomLabel:function(){var e=this;return i(regeneratorRuntime.mark((function i(){var a,r,o,s,u;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(a=e.data,r=a.stubList,o=a.current,e.setData({isShowLabelCustomModal:!1}),!(s=r[o])){i.next=9;break}return wx.showLoading({title:"正在定制图片...",mask:!0}),i.next=7,e.generateStubImage(n({},s,{addTag:!0,ticketStubImageType:2}));case 7:u="stubList["+o+"].printImageUrl",e.setData(t({},u,""));case 9:case"end":return i.stop()}}),i,e)})))()},hideCustomLabel:function(){this.setData({isShowLabelCustomModal:!1})},userNicknameChange:function(t){var e=t.detail.value,i=void 0===e?"":e;this.setData({userNickname:i.replace(/\s/g,"")})},companionNicknameChange:function(t){var e=t.detail.value,i=void 0===e?"":e;this.setData({companionNickname:i.replace(/\s/g,"")})},companionNicknameFocus:function(){this.data.userNickname||this.setData({userNickname:this.nickName})},closeBlindBoxModal:function(){var t=this;this.setData({hideShowBlindBoxModal:!0},(function(){setTimeout((function(){t.setData({isShowBlindBoxModal:!1,blindBoxSelectedId:"",isShowBlindBoxRule:!1,blindBoxAnimation:!1,randomNumber1to3:null})}),500)}))},handleSelectBlindBox:function(t){var e=this,i=t.currentTarget.dataset.blind_box_id;this.data.blindBoxSelectedId===i||this.data.blindBoxAnimation||this.setData({blindBoxSelectedId:i,blindBoxAnimation:!0,randomNumber1to3:this.getRandomNumber1to3()},(function(){setTimeout((function(){e.setData({blindBoxAnimation:!1})}),950)}))},selectOpenCard:function(){var t=this,e=this.data,i=e.stubList,a=e.current,r=e.blindBoxSelectedId,n=i[a];r&&n&&this.setData({hideShowBlindBoxModal:!0},(function(){setTimeout((function(){wx.showLoading({title:"正在生成图片...",mask:!0}),t.setData({isShowBlindBoxModal:!1}),t.generateStubImage(n)}),550)}))},switchBlindBoxRule:function(){this.setData({isShowBlindBoxRule:!this.data.isShowBlindBoxRule})},getRandomNumber1to3:function(){return Math.floor(3*Math.random())+1}})}();
},{isPage:true,isComponent:true,currentFile:'pages/ticketStub/slide.js'});require("pages/ticketStub/slide.js");