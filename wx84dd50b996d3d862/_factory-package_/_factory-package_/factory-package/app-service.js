var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['factory-package/components/app-inquiry-factory/index.json'] = {"component":true,"usingComponents":{"app-inquiry-safe":"/factory-package/components/app-inquiry-safe/index","select-city":"/factory-package/components/select-city/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/components/app-inquiry-safe/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/components/article-author/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/components/follow-pop/index.json'] = {"component":true,"usingComponents":{"select-city":"/factory-package/components/select-city/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/components/list-card/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/components/list-load-more/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/components/main-push-series-card/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/components/operate-area/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/components/outlets-card/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/components/popup-bottom/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/components/popup-overlay/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/components/select-city/index.json'] = {"component":true,"usingComponents":{"pop-up":"../popup-bottom/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/components/select-dealers/index.json'] = {"component":true,"usingComponents":{"listNodata":"/component/common/list-nodata/index","pop-up":"../popup-bottom/index","outlets-card":"/factory-package/components/outlets-card/index","app-load-more":"/factory-package/components/list-load-more/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/components/select-series/index.json'] = {"component":true,"usingComponents":{"app-nodata":"/component/common/list-nodata/index","app-tab-list":"/factory-package/components/tab-list/index","series-card":"/factory-package/components/main-push-series-card/index","pop-up":"../popup-bottom/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/components/tab-list/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/activity/content-collect/components/activity-explain/index.json'] = {"component":true,"usingComponents":{"pop-up":"/factory-package/components/popup-bottom/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/activity/content-collect/components/block-prize/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/activity/content-collect/components/block-timerline/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/activity/content-collect/index.json'] = {"usingComponents":{"activity-explain":"./components/activity-explain/index","block-timerline":"./components/block-timerline/index","block-prize":"./components/block-prize/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/article-detail/index.json'] = {"usingComponents":{"page-nodata":"/component/common/list-nodata/index","article-author":"/factory-package/components/article-author/index","list-card":"/factory-package/components/list-card/index","operate-area":"/factory-package/components/operate-area/index","app-inquiry-factory":"/factory-package/components/app-inquiry-factory/index","follow-pop":"/factory-package/components/follow-pop/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/brandfans/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/brandhome/components/advert-area/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/brandhome/components/ar-car-area/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/brandhome/components/author-bar/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/brandhome/components/beans-card-box/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/brandhome/components/brand-mes-area/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/brandhome/components/feed-top-list/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/brandhome/components/footer-operate/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/brandhome/components/hot-topic-area/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/brandhome/index.json'] = {"usingComponents":{"app-nodata":"/component/common/list-nodata/index","app-load-more":"/factory-package/components/list-load-more/index","app-tab-list":"/factory-package/components/tab-list/index","list-card":"/factory-package/components/list-card/index","hot-topic-area":"./components/hot-topic-area/index","ar-car-area":"./components/ar-car-area/index","author-bar":"./components/author-bar/index","brand-mes-area":"./components/brand-mes-area/index","beans-card-box":"./components/beans-card-box/index","advert-area":"./components/advert-area/index","footer-operate":"./components/footer-operate/index","feed-top-list":"./components/feed-top-list/index","follow-pop":"../../components/follow-pop/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/brandspace/components/block-brands/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/brandspace/components/block-equity/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/brandspace/components/block-lives/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/brandspace/components/block-topic/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/brandspace/components/hot-topic-area/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/brandspace/components/space-block/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/brandspace/index.json'] = {"usingComponents":{"app-nodata":"/component/common/list-nodata/index","app-load-more":"/factory-package/components/list-load-more/index","list-card":"/factory-package/components/list-card/index","hot-topic-area":"./components/hot-topic-area/index","space-block":"./components/space-block/index","block-brands":"./components/block-brands/index","block-equity":"./components/block-equity/index","block-lives":"./components/block-lives/index","block-topic":"./components/block-topic/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/equity-center/components/coupon/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/equity-center/components/receive-coupon/index.json'] = {"component":true,"usingComponents":{"popup-overlay":"/factory-package/components/popup-overlay/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/equity-center/index.json'] = {"usingComponents":{"app-nodata":"/component/common/list-nodata/index","receive-coupon":"./components/receive-coupon/index","coupon":"./components/coupon/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/garagedetail/index.json'] = {"usingComponents":{"app-nodata":"/component/common/list-nodata/index","page-loading":"/component/common/page-loading/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/garageindex/index.json'] = {"usingComponents":{"page-loading":"/component/common/page-loading/index","app-nodata":"/component/common/list-nodata/index","app-tab-list":"/factory-package/components/tab-list/index","series-card":"/factory-package/components/main-push-series-card/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/hottopic/components/topic-list-card/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/hottopic/index.json'] = {"usingComponents":{"app-load-more":"/factory-package/components/list-load-more/index","app-nodata":"/component/common/list-nodata/index","topic-list-card":"./components/topic-list-card/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/select-brand/index.json'] = {"usingComponents":{"pageLoading":"/component/common/page-loading/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/servicenet/index.json'] = {"usingComponents":{"app-load-more":"/factory-package/components/list-load-more/index","outlets-card":"/factory-package/components/outlets-card/index","select-city":"/factory-package/components/select-city/index","page-loading":"/component/common/page-loading/index","listNodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/test-drive/index.json'] = {"usingComponents":{"app-inquiry-safe":"/factory-package/components/app-inquiry-safe/index","select-city":"/factory-package/components/select-city/index","select-series":"/factory-package/components/select-series/index","select-dealers":"/factory-package/components/select-dealers/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/topic/index.json'] = {"usingComponents":{"app-load-more":"/factory-package/components/list-load-more/index","app-nodata":"/component/common/list-nodata/index","list-card":"../../components/list-card/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['factory-package/pages/video-detail/index.json'] = {"usingComponents":{"page-nodata":"/component/common/list-nodata/index","article-author":"/factory-package/components/article-author/index","list-card":"/factory-package/components/list-card/index","operate-area":"/factory-package/components/operate-area/index","app-inquiry-factory":"/factory-package/components/app-inquiry-factory/index","follow-pop":"/factory-package/components/follow-pop/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./factory-package/pages/article-detail/index.wxml"]=["./factory-package/wxParse/wxParse.wxml",];__WXML_DEP__["./factory-package/pages/garagedetail/index.wxml"]=["./factory-package/wxParse/wxParse.wxml",];__WXML_DEP__["./factory-package/pages/video-detail/index.wxml"]=["./factory-package/wxParse/wxParse.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12 || [];
function gz$gwx12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_1)return __WXML_GLOBAL__.ops_cached.$gwx12_1
__WXML_GLOBAL__.ops_cached.$gwx12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wxParseVideo'])
Z([3,'wxParseImg'])
Z([3,'WxEmojiView'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'node']],[1,'text']],[[6],[[7],[3,'item']],[3,'userSelect']]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'node']],[1,'text']],[[2,'!'],[[6],[[7],[3,'item']],[3,'userSelect']]]])
Z([3,'WxParseBr'])
Z([3,'wxParse'])
Z([[7],[3,'wxParseData']])
Z([3,'index'])
Z([[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'moduleList',[[7],[3,'moduleList']]]],[[8],'videoInfo',[[7],[3,'videoInfo']]]])
Z([3,'wxParse0'])
Z([3,'customEmoji'])
Z([3,'customLink'])
Z([3,'customInsertVideo'])
Z([3,'customVideoBox'])
Z([a,[3,'insertVideo-'],[[6],[[7],[3,'item']],[3,'videoid']]])
Z([[2,'!'],[[6],[[6],[[7],[3,'videoInfo']],[[6],[[7],[3,'item']],[3,'videoid']]],[3,'play']]])
Z([[6],[[6],[[7],[3,'videoInfo']],[[6],[[7],[3,'item']],[3,'videoid']]],[3,'play']])
Z([3,'customVote'])
Z([3,'customVoteBox'])
Z([3,'customVote__subtitle'])
Z([[2,'=='],[[6],[[7],[3,'voteData']],[3,'status']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'voteData']],[3,'status']],[1,2]])
Z([[6],[[7],[3,'voteData']],[3,'options']])
Z(z[8])
Z([3,'customVoteOptionClick'])
Z([a,[3,'customVote__optionbox '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'voteData']],[3,'isvoted']],[[6],[[7],[3,'item']],[3,'checked']]],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'optionid']])
Z([[6],[[7],[3,'voteData']],[3,'voteid']])
Z([3,'customVote__option'])
Z([[6],[[7],[3,'item']],[3,'imgurl']])
Z([[2,'!'],[[6],[[7],[3,'voteData']],[3,'isvoted']]])
Z([[6],[[7],[3,'voteData']],[3,'isvoted']])
Z(z[31])
Z([3,'customPk'])
Z(z[19])
Z([[2,'!'],[[6],[[7],[3,'voteData']],[3,'ispked']]])
Z(z[23])
Z(z[8])
Z([3,'customVote__pkbox__item'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'optionid']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'optionid']],[1,1]])
Z([[6],[[7],[3,'voteData']],[3,'ispked']])
Z(z[42])
Z(z[23])
Z(z[8])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[10])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'node']],[1,'element']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'button']])
Z([3,'item'])
Z([[6],[[7],[3,'item']],[3,'nodes']])
Z(z[8])
Z([[8],'item',[[7],[3,'item']]])
Z([3,'wxParse1'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'li']])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[56])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'video']])
Z(z[55])
Z(z[0])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'img']])
Z(z[55])
Z(z[1])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'a']])
Z([3,'wxParseTagATap'])
Z([a,[3,'wxParse-inline '],[[6],[[7],[3,'item']],[3,'classStr']],[3,' wxParse-'],[[6],[[7],[3,'item']],[3,'tag']]])
Z([[6],[[6],[[7],[3,'item']],[3,'attr']],[3,'href']])
Z([[6],[[7],[3,'item']],[3,'styleStr']])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[56])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'table']])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[56])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'br']])
Z(z[5])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'hr']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'emoji']])
Z(z[55])
Z(z[11])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'series-link']])
Z(z[55])
Z(z[12])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'insert-video']])
Z([[9],[[8],'item',[[7],[3,'item']]],[[8],'videoInfo',[[7],[3,'videoInfo']]]])
Z(z[13])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'vote-box']])
Z([[8],'voteData',[[6],[[7],[3,'moduleList']],[[6],[[7],[3,'item']],[3,'id']]]])
Z(z[18])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'pk-box']])
Z(z[98])
Z(z[34])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'table-rowspan']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'link-a']])
Z(z[70])
Z([a,z[71][1],z[71][2],z[71][3],z[71][4]])
Z(z[72])
Z(z[73])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[56])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'tag']],[1,'p']],[[6],[[7],[3,'item']],[3,'paraid']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'nodes']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'nodes']],[3,'length']],[1,0]]])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[95])
Z(z[56])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tagType']],[1,'block']])
Z(z[115])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[95])
Z(z[56])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[56])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'node']],[1,'text']])
Z(z[55])
Z(z[2])
Z(z[56])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z([3,'wxParse2'])
Z(z[57])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[143])
Z(z[63])
Z(z[55])
Z(z[0])
Z(z[66])
Z(z[55])
Z(z[1])
Z(z[69])
Z(z[70])
Z([a,z[71][1],z[71][2],z[71][3],z[71][4]])
Z(z[72])
Z(z[73])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[143])
Z(z[85])
Z(z[5])
Z(z[87])
Z(z[88])
Z(z[55])
Z(z[11])
Z(z[91])
Z(z[55])
Z(z[12])
Z(z[94])
Z(z[95])
Z(z[13])
Z(z[104])
Z(z[70])
Z([a,z[71][1],z[71][2],z[71][3],z[71][4]])
Z(z[72])
Z(z[73])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[143])
Z(z[114])
Z(z[115])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[95])
Z(z[143])
Z(z[121])
Z(z[115])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[95])
Z(z[143])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[143])
Z(z[133])
Z(z[55])
Z(z[2])
Z(z[143])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z([3,'wxParse3'])
Z(z[57])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[217])
Z(z[63])
Z(z[55])
Z(z[0])
Z(z[66])
Z(z[55])
Z(z[1])
Z(z[69])
Z(z[70])
Z([a,z[71][1],z[71][2],z[71][3],z[71][4]])
Z(z[72])
Z(z[73])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[217])
Z(z[85])
Z(z[5])
Z(z[87])
Z(z[88])
Z(z[55])
Z(z[11])
Z(z[91])
Z(z[55])
Z(z[12])
Z(z[94])
Z(z[95])
Z(z[13])
Z(z[104])
Z(z[70])
Z([a,z[71][1],z[71][2],z[71][3],z[71][4]])
Z(z[72])
Z(z[73])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[217])
Z(z[114])
Z(z[115])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[95])
Z(z[217])
Z(z[121])
Z(z[115])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[217])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[217])
Z(z[133])
Z(z[55])
Z(z[2])
Z(z[217])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z([3,'wxParse4'])
Z(z[57])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[291])
Z(z[63])
Z(z[55])
Z(z[0])
Z(z[66])
Z(z[55])
Z(z[1])
Z(z[69])
Z(z[70])
Z([a,z[71][1],z[71][2],z[71][3],z[71][4]])
Z(z[72])
Z(z[73])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[291])
Z(z[85])
Z(z[5])
Z(z[87])
Z(z[88])
Z(z[55])
Z(z[11])
Z(z[91])
Z(z[55])
Z(z[12])
Z(z[121])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[291])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[291])
Z(z[133])
Z(z[55])
Z(z[2])
Z(z[291])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z([3,'wxParse5'])
Z(z[57])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[344])
Z(z[63])
Z(z[55])
Z(z[0])
Z(z[66])
Z(z[55])
Z(z[1])
Z(z[69])
Z(z[70])
Z([a,z[71][1],z[71][2],z[71][3],z[71][4]])
Z(z[72])
Z(z[73])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[344])
Z(z[85])
Z(z[5])
Z(z[87])
Z(z[88])
Z(z[55])
Z(z[11])
Z(z[91])
Z(z[55])
Z(z[12])
Z(z[121])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[344])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[344])
Z(z[133])
Z(z[55])
Z(z[2])
Z(z[344])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z([3,'wxParse6'])
Z(z[57])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[397])
Z(z[63])
Z(z[55])
Z(z[0])
Z(z[66])
Z(z[55])
Z(z[1])
Z(z[69])
Z(z[70])
Z([a,z[71][1],z[71][2],z[71][3],z[71][4]])
Z(z[72])
Z(z[73])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[397])
Z(z[85])
Z(z[5])
Z(z[87])
Z(z[88])
Z(z[55])
Z(z[11])
Z(z[91])
Z(z[55])
Z(z[12])
Z(z[121])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[397])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[397])
Z(z[133])
Z(z[55])
Z(z[2])
Z(z[397])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z([3,'wxParse7'])
Z(z[57])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[450])
Z(z[63])
Z(z[55])
Z(z[0])
Z(z[66])
Z(z[55])
Z(z[1])
Z(z[69])
Z(z[70])
Z([a,z[71][1],z[71][2],z[71][3],z[71][4]])
Z(z[72])
Z(z[73])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[450])
Z(z[85])
Z(z[5])
Z(z[87])
Z(z[88])
Z(z[55])
Z(z[11])
Z(z[91])
Z(z[55])
Z(z[12])
Z(z[121])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[450])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[450])
Z(z[133])
Z(z[55])
Z(z[2])
Z(z[450])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z([3,'wxParse8'])
Z(z[57])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[503])
Z(z[63])
Z(z[55])
Z(z[0])
Z(z[66])
Z(z[55])
Z(z[1])
Z(z[69])
Z(z[70])
Z([a,z[71][1],z[71][2],z[71][3],z[71][4]])
Z(z[72])
Z(z[73])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[503])
Z(z[85])
Z(z[5])
Z(z[121])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[503])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[503])
Z(z[133])
Z(z[55])
Z(z[2])
Z(z[503])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z([3,'wxParse9'])
Z(z[57])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[549])
Z(z[63])
Z(z[55])
Z(z[0])
Z(z[66])
Z(z[55])
Z(z[1])
Z(z[69])
Z(z[70])
Z([a,z[71][1],z[71][2],z[71][3],z[71][4]])
Z(z[72])
Z(z[73])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[549])
Z(z[85])
Z(z[5])
Z(z[121])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[549])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[549])
Z(z[133])
Z(z[55])
Z(z[2])
Z(z[549])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z([3,'wxParse10'])
Z(z[57])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[595])
Z(z[63])
Z(z[55])
Z(z[0])
Z(z[66])
Z(z[55])
Z(z[1])
Z(z[69])
Z(z[70])
Z([a,z[71][1],z[71][2],z[71][3],z[71][4]])
Z(z[72])
Z(z[73])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[595])
Z(z[85])
Z(z[5])
Z(z[121])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[595])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[595])
Z(z[133])
Z(z[55])
Z(z[2])
Z(z[595])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z([3,'wxParse11'])
Z(z[57])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[641])
Z(z[63])
Z(z[55])
Z(z[0])
Z(z[66])
Z(z[55])
Z(z[1])
Z(z[69])
Z(z[70])
Z([a,z[71][1],z[71][2],z[71][3],z[71][4]])
Z(z[72])
Z(z[73])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[641])
Z(z[85])
Z(z[5])
Z(z[121])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[641])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[641])
Z(z[133])
Z(z[55])
Z(z[2])
Z(z[641])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z([3,'wxParse12'])
Z(z[57])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[687])
Z(z[63])
Z(z[55])
Z(z[0])
Z(z[66])
Z(z[55])
Z(z[1])
Z(z[69])
Z(z[70])
Z([a,z[71][1],z[71][2],z[71][3],z[71][4]])
Z(z[72])
Z(z[73])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[687])
Z(z[85])
Z(z[5])
Z(z[121])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[687])
Z(z[52])
Z(z[53])
Z(z[8])
Z(z[55])
Z(z[687])
Z(z[133])
Z(z[55])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx12_1);return __WXML_GLOBAL__.ops_cached.$gwx12_1
}
__WXML_GLOBAL__.ops_set.$gwx12=z;
__WXML_GLOBAL__.ops_init.$gwx12=true;
var nv_require=function(){var nnm={"p_./factory-package/pages/activity/content-collect/wxml.wxs":np_0,"p_./factory-package/utils/util.wxs":np_1,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./factory-package/components/list-card/index.wxml']={};
f_['./factory-package/components/list-card/index.wxml']['util'] =f_['./factory-package/utils/util.wxs'] || nv_require("p_./factory-package/utils/util.wxs");
f_['./factory-package/components/list-card/index.wxml']['util']();

f_['./factory-package/components/operate-area/index.wxml']={};
f_['./factory-package/components/operate-area/index.wxml']['util'] =f_['./factory-package/utils/util.wxs'] || nv_require("p_./factory-package/utils/util.wxs");
f_['./factory-package/components/operate-area/index.wxml']['util']();

f_['./factory-package/pages/activity/content-collect/components/block-timerline/index.wxml']={};
f_['./factory-package/pages/activity/content-collect/components/block-timerline/index.wxml']['wxml'] =f_['./factory-package/pages/activity/content-collect/wxml.wxs'] || nv_require("p_./factory-package/pages/activity/content-collect/wxml.wxs");
f_['./factory-package/pages/activity/content-collect/components/block-timerline/index.wxml']['wxml']();

f_['./factory-package/pages/activity/content-collect/index.wxml']={};
f_['./factory-package/pages/activity/content-collect/index.wxml']['wxml'] =f_['./factory-package/pages/activity/content-collect/wxml.wxs'] || nv_require("p_./factory-package/pages/activity/content-collect/wxml.wxs");
f_['./factory-package/pages/activity/content-collect/index.wxml']['wxml']();

f_['./factory-package/pages/activity/content-collect/wxml.wxs'] = nv_require("p_./factory-package/pages/activity/content-collect/wxml.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_setPageBackground(nv_configs){if (!nv_configs){return('')};return('background-color:' + nv_configs.nv_baseBgColor + ';')};function nv_setShareButtonStyle(nv_configs){if (!nv_configs){return('')};return('background-color:' + nv_configs.nv_shareObj.nv_shareBtnColor + '; color:' + nv_configs.nv_shareObj.nv_shareBtnTextColor + ';')};function nv_setRuleButtonStyle(nv_configs){if (!nv_configs){return('')};return('background-color:' + nv_configs.nv_rulesObj.nv_rulesBtnColor + '; color:' + nv_configs.nv_rulesObj.nv_rulesBtnTextColor + ';')};function nv_handleBlockStyle(nv_configs){if (!nv_configs){return('')};return('padding-top:' + nv_configs.nv_movePx + 'rpx;')};function nv_handleBlockBackground(nv_bgimage){if (!nv_bgimage){return('')};return('background-image: url(' + nv_bgimage + ');')};function nv_handleTimeLineBackground(nv_styles){return('background-color: ' + nv_styles.nv_timeScheduleUnderwayBorColor + ';')};function nv_handleTimeLineProgress(nv_configs,nv_styles){var nv_width = '0';if (nv_configs.nv_activitySpeedIndex == 1){nv_width = '10%'};if (nv_configs.nv_activitySpeedIndex == 2){nv_width = '50%'};if (nv_configs.nv_activitySpeedIndex == 3){nv_width = '100%'};return('width: ' + nv_width + '; background-color: ' + nv_styles.nv_timeScheduleDoneBorColor + ';')};function nv_handleTimeLineSpeedBorder(nv_configs,nv_styles,nv_index){if (nv_index * 1 < nv_configs.nv_activitySpeedIndex * 1){return('border-color: ' + nv_styles.nv_timeScheduleDoneBorColor + ';')};return('border-color: ' + nv_styles.nv_timeScheduleUnderwayBorColor + ';')};nv_module.nv_exports = ({nv_setPageBackground:nv_setPageBackground,nv_setRuleButtonStyle:nv_setRuleButtonStyle,nv_setShareButtonStyle:nv_setShareButtonStyle,nv_handleBlockStyle:nv_handleBlockStyle,nv_handleBlockBackground:nv_handleBlockBackground,nv_handleTimeLineProgress:nv_handleTimeLineProgress,nv_handleTimeLineBackground:nv_handleTimeLineBackground,nv_handleTimeLineSpeedBorder:nv_handleTimeLineSpeedBorder,});return nv_module.nv_exports;}

f_['./factory-package/pages/article-detail/index.wxml']={};
f_['./factory-package/pages/article-detail/index.wxml']['util'] =f_['./factory-package/utils/util.wxs'] || nv_require("p_./factory-package/utils/util.wxs");
f_['./factory-package/pages/article-detail/index.wxml']['util']();

f_['./factory-package/pages/brandhome/components/advert-area/index.wxml']={};
f_['./factory-package/pages/brandhome/components/advert-area/index.wxml']['util'] =f_['./factory-package/utils/util.wxs'] || nv_require("p_./factory-package/utils/util.wxs");
f_['./factory-package/pages/brandhome/components/advert-area/index.wxml']['util']();

f_['./factory-package/pages/brandhome/components/author-bar/index.wxml']={};
f_['./factory-package/pages/brandhome/components/author-bar/index.wxml']['util'] =f_['./factory-package/utils/util.wxs'] || nv_require("p_./factory-package/utils/util.wxs");
f_['./factory-package/pages/brandhome/components/author-bar/index.wxml']['util']();

f_['./factory-package/pages/brandhome/components/beans-card-box/index.wxml']={};
f_['./factory-package/pages/brandhome/components/beans-card-box/index.wxml']['util'] =f_['./factory-package/utils/util.wxs'] || nv_require("p_./factory-package/utils/util.wxs");
f_['./factory-package/pages/brandhome/components/beans-card-box/index.wxml']['util']();

f_['./factory-package/pages/brandhome/components/footer-operate/index.wxml']={};
f_['./factory-package/pages/brandhome/components/footer-operate/index.wxml']['util'] =f_['./factory-package/utils/util.wxs'] || nv_require("p_./factory-package/utils/util.wxs");
f_['./factory-package/pages/brandhome/components/footer-operate/index.wxml']['util']();

f_['./factory-package/pages/brandhome/components/hot-topic-area/index.wxml']={};
f_['./factory-package/pages/brandhome/components/hot-topic-area/index.wxml']['util'] =f_['./factory-package/utils/util.wxs'] || nv_require("p_./factory-package/utils/util.wxs");
f_['./factory-package/pages/brandhome/components/hot-topic-area/index.wxml']['util']();

f_['./factory-package/pages/brandspace/components/block-brands/index.wxml']={};
f_['./factory-package/pages/brandspace/components/block-brands/index.wxml']['util'] =f_['./factory-package/utils/util.wxs'] || nv_require("p_./factory-package/utils/util.wxs");
f_['./factory-package/pages/brandspace/components/block-brands/index.wxml']['util']();

f_['./factory-package/pages/brandspace/components/block-lives/index.wxml']={};
f_['./factory-package/pages/brandspace/components/block-lives/index.wxml']['util'] =f_['./factory-package/utils/util.wxs'] || nv_require("p_./factory-package/utils/util.wxs");
f_['./factory-package/pages/brandspace/components/block-lives/index.wxml']['util']();

f_['./factory-package/pages/brandspace/components/hot-topic-area/index.wxml']={};
f_['./factory-package/pages/brandspace/components/hot-topic-area/index.wxml']['util'] =f_['./factory-package/utils/util.wxs'] || nv_require("p_./factory-package/utils/util.wxs");
f_['./factory-package/pages/brandspace/components/hot-topic-area/index.wxml']['util']();

f_['./factory-package/pages/brandspace/index.wxml']={};
f_['./factory-package/pages/brandspace/index.wxml']['util'] =f_['./factory-package/utils/util.wxs'] || nv_require("p_./factory-package/utils/util.wxs");
f_['./factory-package/pages/brandspace/index.wxml']['util']();

f_['./factory-package/pages/hottopic/components/topic-list-card/index.wxml']={};
f_['./factory-package/pages/hottopic/components/topic-list-card/index.wxml']['util'] =f_['./factory-package/utils/util.wxs'] || nv_require("p_./factory-package/utils/util.wxs");
f_['./factory-package/pages/hottopic/components/topic-list-card/index.wxml']['util']();

f_['./factory-package/pages/hottopic/index.wxml']={};
f_['./factory-package/pages/hottopic/index.wxml']['util'] =f_['./factory-package/utils/util.wxs'] || nv_require("p_./factory-package/utils/util.wxs");
f_['./factory-package/pages/hottopic/index.wxml']['util']();

f_['./factory-package/pages/topic/index.wxml']={};
f_['./factory-package/pages/topic/index.wxml']['util'] =f_['./factory-package/utils/util.wxs'] || nv_require("p_./factory-package/utils/util.wxs");
f_['./factory-package/pages/topic/index.wxml']['util']();

f_['./factory-package/pages/video-detail/index.wxml']={};
f_['./factory-package/pages/video-detail/index.wxml']['util'] =f_['./factory-package/utils/util.wxs'] || nv_require("p_./factory-package/utils/util.wxs");
f_['./factory-package/pages/video-detail/index.wxml']['util']();

f_['./factory-package/utils/util.wxs'] = nv_require("p_./factory-package/utils/util.wxs");
function np_1(){var nv_module={nv_exports:{}};function nv_textColor(nv_configs){var nv_result = '';if (nv_configs && nv_configs.nv_textColor == '0'){nv_result = 'color: #111E36;'};if (nv_configs && nv_configs.nv_textColor == '1'){nv_result = 'color: #ffffff;'};return(nv_result)};function nv_buttonBackground(nv_configs){var nv_result = 'background: linear-gradient(270deg, #206cfe 0%, #4c88ff 100%);';if (nv_configs && nv_configs.nv_type === 1){nv_result = 'background: ' + nv_configs.nv_content + ';'};if (nv_configs && nv_configs.nv_type === 2){nv_result = 'background: url(' + nv_configs.nv_content + '); background-size: 100% 100%;'};return(nv_result)};function nv_buttonAddIconSrc(nv_configs){var nv_result = '';if (nv_configs && nv_configs.nv_textColor == '0'){nv_result = '/factory-package/static/svg/icon_add1.svg'};if (nv_configs && nv_configs.nv_textColor == '1'){nv_result = '/factory-package/static/svg/icon_add0.svg'};return(nv_result)};function nv_viewCountFormat(nv_viewcount){if (nv_viewcount < 10000){nv_viewcount = nv_viewcount} else {nv_viewcount = (nv_viewcount / 10000).nv_toFixed(1) + "w"};return(nv_viewcount)};function nv_handleCardImageClass(nv_num){if (!nv_num){return('')};return('card__images' + (nv_num >= 3 ? 3:nv_num))};function nv_handleVideoDuration(nv_duration){nv_result = nv_parseInt(nv_duration);var nv_h = Math.nv_floor(nv_result / 3600);nv_h = nv_h < 10 ? '0' + nv_h:nv_h;var nv_m = Math.nv_floor((nv_result / 60 % 60));nv_m = nv_m < 10 ? '0' + nv_m:nv_m;var nv_s = Math.nv_floor((nv_result % 60));nv_s = nv_s < 10 ? '0' + nv_s:nv_s;if (nv_h == 0){return(nv_m + ':' + nv_s)};return(nv_h + ':' + nv_m + ':' + nv_s)};function nv_handleBottomClassName(nv_item){if (nv_item.nv_type == 1){return('btnBlue')};return('')};function nv_handleSpaceBrandButtonStyle(nv_config){if (nv_config && (nv_config.nv_followButtonColor || nv_config.nv_followFontColor)){var nv_result = '';if (nv_config.nv_followButtonColor){nv_result = 'background: ' + nv_config.nv_followButtonColor + ';'};if (nv_config.nv_followFontColor){nv_result = nv_result + 'color: ' + nv_config.nv_followFontColor + ';'};return(nv_result)};return('')};function nv_handleSpaceHeaderStyle(nv_config){if (nv_config && nv_config.nv_defaultHeaderImage){return('background: url(' + nv_config.nv_defaultHeaderImage + '); background-size: 100% 100%;')};return('')};function nv_handleSpaceStyle(nv_config){if (nv_config && nv_config.nv_backgroundColor){return('background: linear-gradient(' + nv_config.nv_backgroundColor + ',#FFFFFF 100%' + ');')};return('')};nv_module.nv_exports = ({nv_handleSpaceBrandButtonStyle:nv_handleSpaceBrandButtonStyle,nv_handleSpaceHeaderStyle:nv_handleSpaceHeaderStyle,nv_handleBottomClassName:nv_handleBottomClassName,nv_handleCardImageClass:nv_handleCardImageClass,nv_handleVideoDuration:nv_handleVideoDuration,nv_buttonBackground:nv_buttonBackground,nv_handleSpaceStyle:nv_handleSpaceStyle,nv_buttonAddIconSrc:nv_buttonAddIconSrc,nv_viewCountFormat:nv_viewCountFormat,nv_textColor:nv_textColor,});return nv_module.nv_exports;}

var x=['./factory-package/wxParse/wxParse.wxml'];d_[x[0]]={}
d_[x[0]]["wxParseVideo"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':wxParseVideo'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["wxParseImg"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':wxParseImg'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["WxEmojiView"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':WxEmojiView'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,3,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,4,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["WxParseBr"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':WxParseBr'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["wxParse"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':wxParse'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,10,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,9,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],9,90)
return cF
}
oB.wxXCkey=2
_2z(z,7,xC,e,s,gg,oB,'item','index','index')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["customEmoji"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':customEmoji'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["customLink"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':customLink'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["customInsertVideo"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':customInsertVideo'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',14,'id',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,16,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,17,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["customVote"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':customVote'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',19,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',20,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,21,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,22,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,oD)
var hG=_v()
_(oB,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_mz(z,'view',['bindtap',25,'class',1,'data-optionid',2,'data-voteid',3],[],oJ,cI,gg)
var bO=_n('view')
_rz(z,bO,'class',29,oJ,cI,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,30,oJ,cI,gg)){oP.wxVkey=1
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,31,oJ,cI,gg)){xQ.wxVkey=1
}
oP.wxXCkey=1
xQ.wxXCkey=1
_(tM,bO)
var eN=_v()
_(tM,eN)
if(_oz(z,32,oJ,cI,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
_(lK,tM)
return lK
}
hG.wxXCkey=2
_2z(z,23,oH,e,s,gg,hG,'item','index','index')
var xC=_v()
_(oB,xC)
if(_oz(z,33,e,s,gg)){xC.wxVkey=1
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
d_[x[0]]["customPk"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':customPk'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',35,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,36,e,s,gg)){xC.wxVkey=1
var cF=_v()
_(xC,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_n('view')
_rz(z,aL,'class',39,cI,oH,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,40,cI,oH,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,41,cI,oH,gg)){eN.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
_(oJ,aL)
return oJ
}
cF.wxXCkey=2
_2z(z,37,hG,e,s,gg,cF,'item','index','index')
}
var oD=_v()
_(oB,oD)
if(_oz(z,42,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,43,e,s,gg)){fE.wxVkey=1
var bO=_v()
_(fE,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_n('view')
_rz(z,hU,'class',46,oR,xQ,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,47,oR,xQ,gg)){oV.wxVkey=1
}
var cW=_v()
_(hU,cW)
if(_oz(z,48,oR,xQ,gg)){cW.wxVkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
_(fS,hU)
return fS
}
bO.wxXCkey=2
_2z(z,44,oP,e,s,gg,bO,'item','index','index')
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["wxParse0"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':wxParse0'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,50,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,51,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,56,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,55,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],23,227)
return oH
}
oD.wxXCkey=2
_2z(z,53,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,57,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,62,xQ,oP,gg)
var oV=_gd(x[0],hU,e_,d_)
if(oV){
var cW=_1z(z,61,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[0],23,686)
return oR
}
eN.wxXCkey=2
_2z(z,59,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,63,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,65,e,s,gg)
var aZ=_gd(x[0],lY,e_,d_)
if(aZ){
var t1=_1z(z,64,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[0],23,812)
}
else if(_oz(z,66,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,68,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,67,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],23,907)
}
else if(_oz(z,69,e,s,gg)){xC.wxVkey=5
var o6=_mz(z,'view',['bindtap',70,'class',1,'data-src',2,'style',3],[],e,s,gg)
var f7=_v()
_(o6,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_v()
_(cAB,lCB)
var aDB=_oz(z,78,o0,h9,gg)
var tEB=_gd(x[0],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,77,o0,h9,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[0],23,1214)
return cAB
}
f7.wxXCkey=2
_2z(z,75,c8,e,s,gg,f7,'item','index','index')
_(xC,o6)
}
else if(_oz(z,79,e,s,gg)){xC.wxVkey=6
var bGB=_v()
_(xC,bGB)
var oHB=function(oJB,xIB,fKB,gg){
var hMB=_v()
_(fKB,hMB)
var oNB=_oz(z,84,oJB,xIB,gg)
var cOB=_gd(x[0],oNB,e_,d_)
if(cOB){
var oPB=_1z(z,83,oJB,xIB,gg) || {}
var cur_globalf=gg.f
hMB.wxXCkey=3
cOB(oPB,oPB,hMB,gg)
gg.f=cur_globalf
}
else _w(oNB,x[0],23,1470)
return fKB
}
bGB.wxXCkey=2
_2z(z,81,oHB,e,s,gg,bGB,'item','index','index')
}
else if(_oz(z,85,e,s,gg)){xC.wxVkey=7
var lQB=_v()
_(xC,lQB)
var aRB=_oz(z,86,e,s,gg)
var tSB=_gd(x[0],aRB,e_,d_)
if(tSB){
var eTB={}
var cur_globalf=gg.f
lQB.wxXCkey=3
tSB(eTB,eTB,lQB,gg)
gg.f=cur_globalf
}
else _w(aRB,x[0],23,1577)
}
else if(_oz(z,87,e,s,gg)){xC.wxVkey=8
}
else if(_oz(z,88,e,s,gg)){xC.wxVkey=9
var bUB=_v()
_(xC,bUB)
var oVB=_oz(z,90,e,s,gg)
var xWB=_gd(x[0],oVB,e_,d_)
if(xWB){
var oXB=_1z(z,89,e,s,gg) || {}
var cur_globalf=gg.f
bUB.wxXCkey=3
xWB(oXB,oXB,bUB,gg)
gg.f=cur_globalf
}
else _w(oVB,x[0],23,1754)
}
else if(_oz(z,91,e,s,gg)){xC.wxVkey=10
var fYB=_v()
_(xC,fYB)
var cZB=_oz(z,93,e,s,gg)
var h1B=_gd(x[0],cZB,e_,d_)
if(h1B){
var o2B=_1z(z,92,e,s,gg) || {}
var cur_globalf=gg.f
fYB.wxXCkey=3
h1B(o2B,o2B,fYB,gg)
gg.f=cur_globalf
}
else _w(cZB,x[0],23,1866)
}
else if(_oz(z,94,e,s,gg)){xC.wxVkey=11
var c3B=_v()
_(xC,c3B)
var o4B=_oz(z,96,e,s,gg)
var l5B=_gd(x[0],o4B,e_,d_)
if(l5B){
var a6B=_1z(z,95,e,s,gg) || {}
var cur_globalf=gg.f
c3B.wxXCkey=3
l5B(a6B,a6B,c3B,gg)
gg.f=cur_globalf
}
else _w(o4B,x[0],23,1978)
}
else if(_oz(z,97,e,s,gg)){xC.wxVkey=12
var t7B=_v()
_(xC,t7B)
var e8B=_oz(z,99,e,s,gg)
var b9B=_gd(x[0],e8B,e_,d_)
if(b9B){
var o0B=_1z(z,98,e,s,gg) || {}
var cur_globalf=gg.f
t7B.wxXCkey=3
b9B(o0B,o0B,t7B,gg)
gg.f=cur_globalf
}
else _w(e8B,x[0],23,2104)
}
else if(_oz(z,100,e,s,gg)){xC.wxVkey=13
var xAC=_v()
_(xC,xAC)
var oBC=_oz(z,102,e,s,gg)
var fCC=_gd(x[0],oBC,e_,d_)
if(fCC){
var cDC=_1z(z,101,e,s,gg) || {}
var cur_globalf=gg.f
xAC.wxXCkey=3
fCC(cDC,cDC,xAC,gg)
gg.f=cur_globalf
}
else _w(oBC,x[0],23,2237)
}
else if(_oz(z,103,e,s,gg)){xC.wxVkey=14
}
else if(_oz(z,104,e,s,gg)){xC.wxVkey=15
var hEC=_mz(z,'view',['bindtap',105,'class',1,'data-src',2,'style',3],[],e,s,gg)
var oFC=_v()
_(hEC,oFC)
var cGC=function(lIC,oHC,aJC,gg){
var eLC=_v()
_(aJC,eLC)
var bMC=_oz(z,113,lIC,oHC,gg)
var oNC=_gd(x[0],bMC,e_,d_)
if(oNC){
var xOC=_1z(z,112,lIC,oHC,gg) || {}
var cur_globalf=gg.f
eLC.wxXCkey=3
oNC(xOC,xOC,eLC,gg)
gg.f=cur_globalf
}
else _w(bMC,x[0],23,2688)
return aJC
}
oFC.wxXCkey=2
_2z(z,110,cGC,e,s,gg,oFC,'item','index','index')
_(xC,hEC)
}
else if(_oz(z,114,e,s,gg)){xC.wxVkey=16
var oPC=_v()
_(xC,oPC)
if(_oz(z,115,e,s,gg)){oPC.wxVkey=1
var fQC=_v()
_(oPC,fQC)
var cRC=function(oTC,hSC,cUC,gg){
var lWC=_v()
_(cUC,lWC)
var aXC=_oz(z,120,oTC,hSC,gg)
var tYC=_gd(x[0],aXC,e_,d_)
if(tYC){
var eZC=_1z(z,119,oTC,hSC,gg) || {}
var cur_globalf=gg.f
lWC.wxXCkey=3
tYC(eZC,eZC,lWC,gg)
gg.f=cur_globalf
}
else _w(aXC,x[0],23,3036)
return cUC
}
fQC.wxXCkey=2
_2z(z,117,cRC,e,s,gg,fQC,'item','index','index')
}
oPC.wxXCkey=1
}
else if(_oz(z,121,e,s,gg)){xC.wxVkey=17
var b1C=_v()
_(xC,b1C)
if(_oz(z,122,e,s,gg)){b1C.wxVkey=1
var o2C=_v()
_(b1C,o2C)
var x3C=function(f5C,o4C,c6C,gg){
var o8C=_v()
_(c6C,o8C)
var c9C=_oz(z,127,f5C,o4C,gg)
var o0C=_gd(x[0],c9C,e_,d_)
if(o0C){
var lAD=_1z(z,126,f5C,o4C,gg) || {}
var cur_globalf=gg.f
o8C.wxXCkey=3
o0C(lAD,lAD,o8C,gg)
gg.f=cur_globalf
}
else _w(c9C,x[0],23,3355)
return c6C
}
o2C.wxXCkey=2
_2z(z,124,x3C,e,s,gg,o2C,'item','index','index')
}
b1C.wxXCkey=1
}
else{xC.wxVkey=18
var aBD=_v()
_(xC,aBD)
var tCD=function(bED,eDD,oFD,gg){
var oHD=_v()
_(oFD,oHD)
var fID=_oz(z,132,bED,eDD,gg)
var cJD=_gd(x[0],fID,e_,d_)
if(cJD){
var hKD=_1z(z,131,bED,eDD,gg) || {}
var cur_globalf=gg.f
oHD.wxXCkey=3
cJD(hKD,hKD,oHD,gg)
gg.f=cur_globalf
}
else _w(fID,x[0],23,3613)
return oFD
}
aBD.wxXCkey=2
_2z(z,129,tCD,e,s,gg,aBD,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,133,e,s,gg)){oB.wxVkey=2
var oLD=_v()
_(oB,oLD)
var cMD=_oz(z,135,e,s,gg)
var oND=_gd(x[0],cMD,e_,d_)
if(oND){
var lOD=_1z(z,134,e,s,gg) || {}
var cur_globalf=gg.f
oLD.wxXCkey=3
oND(lOD,lOD,oLD,gg)
gg.f=cur_globalf
}
else _w(cMD,x[0],23,3723)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["wxParse1"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':wxParse1'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,137,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,138,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,143,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,142,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],25,227)
return oH
}
oD.wxXCkey=2
_2z(z,140,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,144,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,149,xQ,oP,gg)
var oV=_gd(x[0],hU,e_,d_)
if(oV){
var cW=_1z(z,148,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[0],25,686)
return oR
}
eN.wxXCkey=2
_2z(z,146,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,150,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,152,e,s,gg)
var aZ=_gd(x[0],lY,e_,d_)
if(aZ){
var t1=_1z(z,151,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[0],25,812)
}
else if(_oz(z,153,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,155,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,154,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],25,907)
}
else if(_oz(z,156,e,s,gg)){xC.wxVkey=5
var o6=_mz(z,'view',['bindtap',157,'class',1,'data-src',2,'style',3],[],e,s,gg)
var f7=_v()
_(o6,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_v()
_(cAB,lCB)
var aDB=_oz(z,165,o0,h9,gg)
var tEB=_gd(x[0],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,164,o0,h9,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[0],25,1214)
return cAB
}
f7.wxXCkey=2
_2z(z,162,c8,e,s,gg,f7,'item','index','index')
_(xC,o6)
}
else if(_oz(z,166,e,s,gg)){xC.wxVkey=6
var bGB=_v()
_(xC,bGB)
var oHB=_oz(z,167,e,s,gg)
var xIB=_gd(x[0],oHB,e_,d_)
if(xIB){
var oJB={}
var cur_globalf=gg.f
bGB.wxXCkey=3
xIB(oJB,oJB,bGB,gg)
gg.f=cur_globalf
}
else _w(oHB,x[0],25,1321)
}
else if(_oz(z,168,e,s,gg)){xC.wxVkey=7
}
else if(_oz(z,169,e,s,gg)){xC.wxVkey=8
var fKB=_v()
_(xC,fKB)
var cLB=_oz(z,171,e,s,gg)
var hMB=_gd(x[0],cLB,e_,d_)
if(hMB){
var oNB=_1z(z,170,e,s,gg) || {}
var cur_globalf=gg.f
fKB.wxXCkey=3
hMB(oNB,oNB,fKB,gg)
gg.f=cur_globalf
}
else _w(cLB,x[0],25,1498)
}
else if(_oz(z,172,e,s,gg)){xC.wxVkey=9
var cOB=_v()
_(xC,cOB)
var oPB=_oz(z,174,e,s,gg)
var lQB=_gd(x[0],oPB,e_,d_)
if(lQB){
var aRB=_1z(z,173,e,s,gg) || {}
var cur_globalf=gg.f
cOB.wxXCkey=3
lQB(aRB,aRB,cOB,gg)
gg.f=cur_globalf
}
else _w(oPB,x[0],25,1610)
}
else if(_oz(z,175,e,s,gg)){xC.wxVkey=10
var tSB=_v()
_(xC,tSB)
var eTB=_oz(z,177,e,s,gg)
var bUB=_gd(x[0],eTB,e_,d_)
if(bUB){
var oVB=_1z(z,176,e,s,gg) || {}
var cur_globalf=gg.f
tSB.wxXCkey=3
bUB(oVB,oVB,tSB,gg)
gg.f=cur_globalf
}
else _w(eTB,x[0],25,1722)
}
else if(_oz(z,178,e,s,gg)){xC.wxVkey=11
var xWB=_mz(z,'view',['bindtap',179,'class',1,'data-src',2,'style',3],[],e,s,gg)
var oXB=_v()
_(xWB,oXB)
var fYB=function(h1B,cZB,o2B,gg){
var o4B=_v()
_(o2B,o4B)
var l5B=_oz(z,187,h1B,cZB,gg)
var a6B=_gd(x[0],l5B,e_,d_)
if(a6B){
var t7B=_1z(z,186,h1B,cZB,gg) || {}
var cur_globalf=gg.f
o4B.wxXCkey=3
a6B(t7B,t7B,o4B,gg)
gg.f=cur_globalf
}
else _w(l5B,x[0],25,2062)
return o2B
}
oXB.wxXCkey=2
_2z(z,184,fYB,e,s,gg,oXB,'item','index','index')
_(xC,xWB)
}
else if(_oz(z,188,e,s,gg)){xC.wxVkey=12
var e8B=_v()
_(xC,e8B)
if(_oz(z,189,e,s,gg)){e8B.wxVkey=1
var b9B=_v()
_(e8B,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=_v()
_(fCC,hEC)
var oFC=_oz(z,194,oBC,xAC,gg)
var cGC=_gd(x[0],oFC,e_,d_)
if(cGC){
var oHC=_1z(z,193,oBC,xAC,gg) || {}
var cur_globalf=gg.f
hEC.wxXCkey=3
cGC(oHC,oHC,hEC,gg)
gg.f=cur_globalf
}
else _w(oFC,x[0],25,2410)
return fCC
}
b9B.wxXCkey=2
_2z(z,191,o0B,e,s,gg,b9B,'item','index','index')
}
e8B.wxXCkey=1
}
else if(_oz(z,195,e,s,gg)){xC.wxVkey=13
var lIC=_v()
_(xC,lIC)
if(_oz(z,196,e,s,gg)){lIC.wxVkey=1
var aJC=_v()
_(lIC,aJC)
var tKC=function(bMC,eLC,oNC,gg){
var oPC=_v()
_(oNC,oPC)
var fQC=_oz(z,201,bMC,eLC,gg)
var cRC=_gd(x[0],fQC,e_,d_)
if(cRC){
var hSC=_1z(z,200,bMC,eLC,gg) || {}
var cur_globalf=gg.f
oPC.wxXCkey=3
cRC(hSC,hSC,oPC,gg)
gg.f=cur_globalf
}
else _w(fQC,x[0],25,2729)
return oNC
}
aJC.wxXCkey=2
_2z(z,198,tKC,e,s,gg,aJC,'item','index','index')
}
lIC.wxXCkey=1
}
else{xC.wxVkey=14
var oTC=_v()
_(xC,oTC)
var cUC=function(lWC,oVC,aXC,gg){
var eZC=_v()
_(aXC,eZC)
var b1C=_oz(z,206,lWC,oVC,gg)
var o2C=_gd(x[0],b1C,e_,d_)
if(o2C){
var x3C=_1z(z,205,lWC,oVC,gg) || {}
var cur_globalf=gg.f
eZC.wxXCkey=3
o2C(x3C,x3C,eZC,gg)
gg.f=cur_globalf
}
else _w(b1C,x[0],25,2987)
return aXC
}
oTC.wxXCkey=2
_2z(z,203,cUC,e,s,gg,oTC,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,207,e,s,gg)){oB.wxVkey=2
var o4C=_v()
_(oB,o4C)
var f5C=_oz(z,209,e,s,gg)
var c6C=_gd(x[0],f5C,e_,d_)
if(c6C){
var h7C=_1z(z,208,e,s,gg) || {}
var cur_globalf=gg.f
o4C.wxXCkey=3
c6C(h7C,h7C,o4C,gg)
gg.f=cur_globalf
}
else _w(f5C,x[0],25,3097)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["wxParse2"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':wxParse2'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,211,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,212,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,217,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,216,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],27,227)
return oH
}
oD.wxXCkey=2
_2z(z,214,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,218,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,223,xQ,oP,gg)
var oV=_gd(x[0],hU,e_,d_)
if(oV){
var cW=_1z(z,222,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[0],27,686)
return oR
}
eN.wxXCkey=2
_2z(z,220,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,224,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,226,e,s,gg)
var aZ=_gd(x[0],lY,e_,d_)
if(aZ){
var t1=_1z(z,225,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[0],27,812)
}
else if(_oz(z,227,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,229,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,228,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],27,907)
}
else if(_oz(z,230,e,s,gg)){xC.wxVkey=5
var o6=_mz(z,'view',['bindtap',231,'class',1,'data-src',2,'style',3],[],e,s,gg)
var f7=_v()
_(o6,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_v()
_(cAB,lCB)
var aDB=_oz(z,239,o0,h9,gg)
var tEB=_gd(x[0],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,238,o0,h9,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[0],27,1214)
return cAB
}
f7.wxXCkey=2
_2z(z,236,c8,e,s,gg,f7,'item','index','index')
_(xC,o6)
}
else if(_oz(z,240,e,s,gg)){xC.wxVkey=6
var bGB=_v()
_(xC,bGB)
var oHB=_oz(z,241,e,s,gg)
var xIB=_gd(x[0],oHB,e_,d_)
if(xIB){
var oJB={}
var cur_globalf=gg.f
bGB.wxXCkey=3
xIB(oJB,oJB,bGB,gg)
gg.f=cur_globalf
}
else _w(oHB,x[0],27,1321)
}
else if(_oz(z,242,e,s,gg)){xC.wxVkey=7
}
else if(_oz(z,243,e,s,gg)){xC.wxVkey=8
var fKB=_v()
_(xC,fKB)
var cLB=_oz(z,245,e,s,gg)
var hMB=_gd(x[0],cLB,e_,d_)
if(hMB){
var oNB=_1z(z,244,e,s,gg) || {}
var cur_globalf=gg.f
fKB.wxXCkey=3
hMB(oNB,oNB,fKB,gg)
gg.f=cur_globalf
}
else _w(cLB,x[0],27,1498)
}
else if(_oz(z,246,e,s,gg)){xC.wxVkey=9
var cOB=_v()
_(xC,cOB)
var oPB=_oz(z,248,e,s,gg)
var lQB=_gd(x[0],oPB,e_,d_)
if(lQB){
var aRB=_1z(z,247,e,s,gg) || {}
var cur_globalf=gg.f
cOB.wxXCkey=3
lQB(aRB,aRB,cOB,gg)
gg.f=cur_globalf
}
else _w(oPB,x[0],27,1610)
}
else if(_oz(z,249,e,s,gg)){xC.wxVkey=10
var tSB=_v()
_(xC,tSB)
var eTB=_oz(z,251,e,s,gg)
var bUB=_gd(x[0],eTB,e_,d_)
if(bUB){
var oVB=_1z(z,250,e,s,gg) || {}
var cur_globalf=gg.f
tSB.wxXCkey=3
bUB(oVB,oVB,tSB,gg)
gg.f=cur_globalf
}
else _w(eTB,x[0],27,1722)
}
else if(_oz(z,252,e,s,gg)){xC.wxVkey=11
var xWB=_mz(z,'view',['bindtap',253,'class',1,'data-src',2,'style',3],[],e,s,gg)
var oXB=_v()
_(xWB,oXB)
var fYB=function(h1B,cZB,o2B,gg){
var o4B=_v()
_(o2B,o4B)
var l5B=_oz(z,261,h1B,cZB,gg)
var a6B=_gd(x[0],l5B,e_,d_)
if(a6B){
var t7B=_1z(z,260,h1B,cZB,gg) || {}
var cur_globalf=gg.f
o4B.wxXCkey=3
a6B(t7B,t7B,o4B,gg)
gg.f=cur_globalf
}
else _w(l5B,x[0],27,2062)
return o2B
}
oXB.wxXCkey=2
_2z(z,258,fYB,e,s,gg,oXB,'item','index','index')
_(xC,xWB)
}
else if(_oz(z,262,e,s,gg)){xC.wxVkey=12
var e8B=_v()
_(xC,e8B)
if(_oz(z,263,e,s,gg)){e8B.wxVkey=1
var b9B=_v()
_(e8B,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=_v()
_(fCC,hEC)
var oFC=_oz(z,268,oBC,xAC,gg)
var cGC=_gd(x[0],oFC,e_,d_)
if(cGC){
var oHC=_1z(z,267,oBC,xAC,gg) || {}
var cur_globalf=gg.f
hEC.wxXCkey=3
cGC(oHC,oHC,hEC,gg)
gg.f=cur_globalf
}
else _w(oFC,x[0],27,2410)
return fCC
}
b9B.wxXCkey=2
_2z(z,265,o0B,e,s,gg,b9B,'item','index','index')
}
e8B.wxXCkey=1
}
else if(_oz(z,269,e,s,gg)){xC.wxVkey=13
var lIC=_v()
_(xC,lIC)
if(_oz(z,270,e,s,gg)){lIC.wxVkey=1
var aJC=_v()
_(lIC,aJC)
var tKC=function(bMC,eLC,oNC,gg){
var oPC=_v()
_(oNC,oPC)
var fQC=_oz(z,275,bMC,eLC,gg)
var cRC=_gd(x[0],fQC,e_,d_)
if(cRC){
var hSC=_1z(z,274,bMC,eLC,gg) || {}
var cur_globalf=gg.f
oPC.wxXCkey=3
cRC(hSC,hSC,oPC,gg)
gg.f=cur_globalf
}
else _w(fQC,x[0],27,2729)
return oNC
}
aJC.wxXCkey=2
_2z(z,272,tKC,e,s,gg,aJC,'item','index','index')
}
lIC.wxXCkey=1
}
else{xC.wxVkey=14
var oTC=_v()
_(xC,oTC)
var cUC=function(lWC,oVC,aXC,gg){
var eZC=_v()
_(aXC,eZC)
var b1C=_oz(z,280,lWC,oVC,gg)
var o2C=_gd(x[0],b1C,e_,d_)
if(o2C){
var x3C=_1z(z,279,lWC,oVC,gg) || {}
var cur_globalf=gg.f
eZC.wxXCkey=3
o2C(x3C,x3C,eZC,gg)
gg.f=cur_globalf
}
else _w(b1C,x[0],27,2976)
return aXC
}
oTC.wxXCkey=2
_2z(z,277,cUC,e,s,gg,oTC,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,281,e,s,gg)){oB.wxVkey=2
var o4C=_v()
_(oB,o4C)
var f5C=_oz(z,283,e,s,gg)
var c6C=_gd(x[0],f5C,e_,d_)
if(c6C){
var h7C=_1z(z,282,e,s,gg) || {}
var cur_globalf=gg.f
o4C.wxXCkey=3
c6C(h7C,h7C,o4C,gg)
gg.f=cur_globalf
}
else _w(f5C,x[0],27,3086)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["wxParse3"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':wxParse3'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,285,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,286,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,291,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,290,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],29,227)
return oH
}
oD.wxXCkey=2
_2z(z,288,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,292,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,297,xQ,oP,gg)
var oV=_gd(x[0],hU,e_,d_)
if(oV){
var cW=_1z(z,296,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[0],29,686)
return oR
}
eN.wxXCkey=2
_2z(z,294,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,298,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,300,e,s,gg)
var aZ=_gd(x[0],lY,e_,d_)
if(aZ){
var t1=_1z(z,299,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[0],29,812)
}
else if(_oz(z,301,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,303,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,302,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],29,907)
}
else if(_oz(z,304,e,s,gg)){xC.wxVkey=5
var o6=_mz(z,'view',['bindtap',305,'class',1,'data-src',2,'style',3],[],e,s,gg)
var f7=_v()
_(o6,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_v()
_(cAB,lCB)
var aDB=_oz(z,313,o0,h9,gg)
var tEB=_gd(x[0],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,312,o0,h9,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[0],29,1214)
return cAB
}
f7.wxXCkey=2
_2z(z,310,c8,e,s,gg,f7,'item','index','index')
_(xC,o6)
}
else if(_oz(z,314,e,s,gg)){xC.wxVkey=6
var bGB=_v()
_(xC,bGB)
var oHB=_oz(z,315,e,s,gg)
var xIB=_gd(x[0],oHB,e_,d_)
if(xIB){
var oJB={}
var cur_globalf=gg.f
bGB.wxXCkey=3
xIB(oJB,oJB,bGB,gg)
gg.f=cur_globalf
}
else _w(oHB,x[0],29,1321)
}
else if(_oz(z,316,e,s,gg)){xC.wxVkey=7
}
else if(_oz(z,317,e,s,gg)){xC.wxVkey=8
var fKB=_v()
_(xC,fKB)
var cLB=_oz(z,319,e,s,gg)
var hMB=_gd(x[0],cLB,e_,d_)
if(hMB){
var oNB=_1z(z,318,e,s,gg) || {}
var cur_globalf=gg.f
fKB.wxXCkey=3
hMB(oNB,oNB,fKB,gg)
gg.f=cur_globalf
}
else _w(cLB,x[0],29,1498)
}
else if(_oz(z,320,e,s,gg)){xC.wxVkey=9
var cOB=_v()
_(xC,cOB)
var oPB=_oz(z,322,e,s,gg)
var lQB=_gd(x[0],oPB,e_,d_)
if(lQB){
var aRB=_1z(z,321,e,s,gg) || {}
var cur_globalf=gg.f
cOB.wxXCkey=3
lQB(aRB,aRB,cOB,gg)
gg.f=cur_globalf
}
else _w(oPB,x[0],29,1610)
}
else if(_oz(z,323,e,s,gg)){xC.wxVkey=10
var tSB=_v()
_(xC,tSB)
var eTB=function(oVB,bUB,xWB,gg){
var fYB=_v()
_(xWB,fYB)
var cZB=_oz(z,328,oVB,bUB,gg)
var h1B=_gd(x[0],cZB,e_,d_)
if(h1B){
var o2B=_1z(z,327,oVB,bUB,gg) || {}
var cur_globalf=gg.f
fYB.wxXCkey=3
h1B(o2B,o2B,fYB,gg)
gg.f=cur_globalf
}
else _w(cZB,x[0],29,1865)
return xWB
}
tSB.wxXCkey=2
_2z(z,325,eTB,e,s,gg,tSB,'item','index','index')
}
else{xC.wxVkey=11
var c3B=_v()
_(xC,c3B)
var o4B=function(a6B,l5B,t7B,gg){
var b9B=_v()
_(t7B,b9B)
var o0B=_oz(z,333,a6B,l5B,gg)
var xAC=_gd(x[0],o0B,e_,d_)
if(xAC){
var oBC=_1z(z,332,a6B,l5B,gg) || {}
var cur_globalf=gg.f
b9B.wxXCkey=3
xAC(oBC,oBC,b9B,gg)
gg.f=cur_globalf
}
else _w(o0B,x[0],29,2112)
return t7B
}
c3B.wxXCkey=2
_2z(z,330,o4B,e,s,gg,c3B,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,334,e,s,gg)){oB.wxVkey=2
var fCC=_v()
_(oB,fCC)
var cDC=_oz(z,336,e,s,gg)
var hEC=_gd(x[0],cDC,e_,d_)
if(hEC){
var oFC=_1z(z,335,e,s,gg) || {}
var cur_globalf=gg.f
fCC.wxXCkey=3
hEC(oFC,oFC,fCC,gg)
gg.f=cur_globalf
}
else _w(cDC,x[0],29,2222)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["wxParse4"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':wxParse4'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,338,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,339,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,344,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,343,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],31,227)
return oH
}
oD.wxXCkey=2
_2z(z,341,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,345,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,350,xQ,oP,gg)
var oV=_gd(x[0],hU,e_,d_)
if(oV){
var cW=_1z(z,349,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[0],31,686)
return oR
}
eN.wxXCkey=2
_2z(z,347,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,351,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,353,e,s,gg)
var aZ=_gd(x[0],lY,e_,d_)
if(aZ){
var t1=_1z(z,352,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[0],31,812)
}
else if(_oz(z,354,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,356,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,355,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],31,907)
}
else if(_oz(z,357,e,s,gg)){xC.wxVkey=5
var o6=_mz(z,'view',['bindtap',358,'class',1,'data-src',2,'style',3],[],e,s,gg)
var f7=_v()
_(o6,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_v()
_(cAB,lCB)
var aDB=_oz(z,366,o0,h9,gg)
var tEB=_gd(x[0],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,365,o0,h9,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[0],31,1214)
return cAB
}
f7.wxXCkey=2
_2z(z,363,c8,e,s,gg,f7,'item','index','index')
_(xC,o6)
}
else if(_oz(z,367,e,s,gg)){xC.wxVkey=6
var bGB=_v()
_(xC,bGB)
var oHB=_oz(z,368,e,s,gg)
var xIB=_gd(x[0],oHB,e_,d_)
if(xIB){
var oJB={}
var cur_globalf=gg.f
bGB.wxXCkey=3
xIB(oJB,oJB,bGB,gg)
gg.f=cur_globalf
}
else _w(oHB,x[0],31,1321)
}
else if(_oz(z,369,e,s,gg)){xC.wxVkey=7
}
else if(_oz(z,370,e,s,gg)){xC.wxVkey=8
var fKB=_v()
_(xC,fKB)
var cLB=_oz(z,372,e,s,gg)
var hMB=_gd(x[0],cLB,e_,d_)
if(hMB){
var oNB=_1z(z,371,e,s,gg) || {}
var cur_globalf=gg.f
fKB.wxXCkey=3
hMB(oNB,oNB,fKB,gg)
gg.f=cur_globalf
}
else _w(cLB,x[0],31,1498)
}
else if(_oz(z,373,e,s,gg)){xC.wxVkey=9
var cOB=_v()
_(xC,cOB)
var oPB=_oz(z,375,e,s,gg)
var lQB=_gd(x[0],oPB,e_,d_)
if(lQB){
var aRB=_1z(z,374,e,s,gg) || {}
var cur_globalf=gg.f
cOB.wxXCkey=3
lQB(aRB,aRB,cOB,gg)
gg.f=cur_globalf
}
else _w(oPB,x[0],31,1610)
}
else if(_oz(z,376,e,s,gg)){xC.wxVkey=10
var tSB=_v()
_(xC,tSB)
var eTB=function(oVB,bUB,xWB,gg){
var fYB=_v()
_(xWB,fYB)
var cZB=_oz(z,381,oVB,bUB,gg)
var h1B=_gd(x[0],cZB,e_,d_)
if(h1B){
var o2B=_1z(z,380,oVB,bUB,gg) || {}
var cur_globalf=gg.f
fYB.wxXCkey=3
h1B(o2B,o2B,fYB,gg)
gg.f=cur_globalf
}
else _w(cZB,x[0],31,1865)
return xWB
}
tSB.wxXCkey=2
_2z(z,378,eTB,e,s,gg,tSB,'item','index','index')
}
else{xC.wxVkey=11
var c3B=_v()
_(xC,c3B)
var o4B=function(a6B,l5B,t7B,gg){
var b9B=_v()
_(t7B,b9B)
var o0B=_oz(z,386,a6B,l5B,gg)
var xAC=_gd(x[0],o0B,e_,d_)
if(xAC){
var oBC=_1z(z,385,a6B,l5B,gg) || {}
var cur_globalf=gg.f
b9B.wxXCkey=3
xAC(oBC,oBC,b9B,gg)
gg.f=cur_globalf
}
else _w(o0B,x[0],31,2112)
return t7B
}
c3B.wxXCkey=2
_2z(z,383,o4B,e,s,gg,c3B,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,387,e,s,gg)){oB.wxVkey=2
var fCC=_v()
_(oB,fCC)
var cDC=_oz(z,389,e,s,gg)
var hEC=_gd(x[0],cDC,e_,d_)
if(hEC){
var oFC=_1z(z,388,e,s,gg) || {}
var cur_globalf=gg.f
fCC.wxXCkey=3
hEC(oFC,oFC,fCC,gg)
gg.f=cur_globalf
}
else _w(cDC,x[0],31,2222)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["wxParse5"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':wxParse5'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,391,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,392,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,397,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,396,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],33,227)
return oH
}
oD.wxXCkey=2
_2z(z,394,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,398,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,403,xQ,oP,gg)
var oV=_gd(x[0],hU,e_,d_)
if(oV){
var cW=_1z(z,402,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[0],33,686)
return oR
}
eN.wxXCkey=2
_2z(z,400,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,404,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,406,e,s,gg)
var aZ=_gd(x[0],lY,e_,d_)
if(aZ){
var t1=_1z(z,405,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[0],33,812)
}
else if(_oz(z,407,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,409,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,408,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],33,907)
}
else if(_oz(z,410,e,s,gg)){xC.wxVkey=5
var o6=_mz(z,'view',['bindtap',411,'class',1,'data-src',2,'style',3],[],e,s,gg)
var f7=_v()
_(o6,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_v()
_(cAB,lCB)
var aDB=_oz(z,419,o0,h9,gg)
var tEB=_gd(x[0],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,418,o0,h9,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[0],33,1214)
return cAB
}
f7.wxXCkey=2
_2z(z,416,c8,e,s,gg,f7,'item','index','index')
_(xC,o6)
}
else if(_oz(z,420,e,s,gg)){xC.wxVkey=6
var bGB=_v()
_(xC,bGB)
var oHB=_oz(z,421,e,s,gg)
var xIB=_gd(x[0],oHB,e_,d_)
if(xIB){
var oJB={}
var cur_globalf=gg.f
bGB.wxXCkey=3
xIB(oJB,oJB,bGB,gg)
gg.f=cur_globalf
}
else _w(oHB,x[0],33,1321)
}
else if(_oz(z,422,e,s,gg)){xC.wxVkey=7
}
else if(_oz(z,423,e,s,gg)){xC.wxVkey=8
var fKB=_v()
_(xC,fKB)
var cLB=_oz(z,425,e,s,gg)
var hMB=_gd(x[0],cLB,e_,d_)
if(hMB){
var oNB=_1z(z,424,e,s,gg) || {}
var cur_globalf=gg.f
fKB.wxXCkey=3
hMB(oNB,oNB,fKB,gg)
gg.f=cur_globalf
}
else _w(cLB,x[0],33,1498)
}
else if(_oz(z,426,e,s,gg)){xC.wxVkey=9
var cOB=_v()
_(xC,cOB)
var oPB=_oz(z,428,e,s,gg)
var lQB=_gd(x[0],oPB,e_,d_)
if(lQB){
var aRB=_1z(z,427,e,s,gg) || {}
var cur_globalf=gg.f
cOB.wxXCkey=3
lQB(aRB,aRB,cOB,gg)
gg.f=cur_globalf
}
else _w(oPB,x[0],33,1610)
}
else if(_oz(z,429,e,s,gg)){xC.wxVkey=10
var tSB=_v()
_(xC,tSB)
var eTB=function(oVB,bUB,xWB,gg){
var fYB=_v()
_(xWB,fYB)
var cZB=_oz(z,434,oVB,bUB,gg)
var h1B=_gd(x[0],cZB,e_,d_)
if(h1B){
var o2B=_1z(z,433,oVB,bUB,gg) || {}
var cur_globalf=gg.f
fYB.wxXCkey=3
h1B(o2B,o2B,fYB,gg)
gg.f=cur_globalf
}
else _w(cZB,x[0],33,1865)
return xWB
}
tSB.wxXCkey=2
_2z(z,431,eTB,e,s,gg,tSB,'item','index','index')
}
else{xC.wxVkey=11
var c3B=_v()
_(xC,c3B)
var o4B=function(a6B,l5B,t7B,gg){
var b9B=_v()
_(t7B,b9B)
var o0B=_oz(z,439,a6B,l5B,gg)
var xAC=_gd(x[0],o0B,e_,d_)
if(xAC){
var oBC=_1z(z,438,a6B,l5B,gg) || {}
var cur_globalf=gg.f
b9B.wxXCkey=3
xAC(oBC,oBC,b9B,gg)
gg.f=cur_globalf
}
else _w(o0B,x[0],33,2112)
return t7B
}
c3B.wxXCkey=2
_2z(z,436,o4B,e,s,gg,c3B,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,440,e,s,gg)){oB.wxVkey=2
var fCC=_v()
_(oB,fCC)
var cDC=_oz(z,442,e,s,gg)
var hEC=_gd(x[0],cDC,e_,d_)
if(hEC){
var oFC=_1z(z,441,e,s,gg) || {}
var cur_globalf=gg.f
fCC.wxXCkey=3
hEC(oFC,oFC,fCC,gg)
gg.f=cur_globalf
}
else _w(cDC,x[0],33,2222)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["wxParse6"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':wxParse6'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,444,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,445,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,450,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,449,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],35,227)
return oH
}
oD.wxXCkey=2
_2z(z,447,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,451,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,456,xQ,oP,gg)
var oV=_gd(x[0],hU,e_,d_)
if(oV){
var cW=_1z(z,455,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[0],35,686)
return oR
}
eN.wxXCkey=2
_2z(z,453,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,457,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,459,e,s,gg)
var aZ=_gd(x[0],lY,e_,d_)
if(aZ){
var t1=_1z(z,458,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[0],35,812)
}
else if(_oz(z,460,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,462,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,461,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],35,907)
}
else if(_oz(z,463,e,s,gg)){xC.wxVkey=5
var o6=_mz(z,'view',['bindtap',464,'class',1,'data-src',2,'style',3],[],e,s,gg)
var f7=_v()
_(o6,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_v()
_(cAB,lCB)
var aDB=_oz(z,472,o0,h9,gg)
var tEB=_gd(x[0],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,471,o0,h9,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[0],35,1214)
return cAB
}
f7.wxXCkey=2
_2z(z,469,c8,e,s,gg,f7,'item','index','index')
_(xC,o6)
}
else if(_oz(z,473,e,s,gg)){xC.wxVkey=6
var bGB=_v()
_(xC,bGB)
var oHB=_oz(z,474,e,s,gg)
var xIB=_gd(x[0],oHB,e_,d_)
if(xIB){
var oJB={}
var cur_globalf=gg.f
bGB.wxXCkey=3
xIB(oJB,oJB,bGB,gg)
gg.f=cur_globalf
}
else _w(oHB,x[0],35,1321)
}
else if(_oz(z,475,e,s,gg)){xC.wxVkey=7
}
else if(_oz(z,476,e,s,gg)){xC.wxVkey=8
var fKB=_v()
_(xC,fKB)
var cLB=_oz(z,478,e,s,gg)
var hMB=_gd(x[0],cLB,e_,d_)
if(hMB){
var oNB=_1z(z,477,e,s,gg) || {}
var cur_globalf=gg.f
fKB.wxXCkey=3
hMB(oNB,oNB,fKB,gg)
gg.f=cur_globalf
}
else _w(cLB,x[0],35,1498)
}
else if(_oz(z,479,e,s,gg)){xC.wxVkey=9
var cOB=_v()
_(xC,cOB)
var oPB=_oz(z,481,e,s,gg)
var lQB=_gd(x[0],oPB,e_,d_)
if(lQB){
var aRB=_1z(z,480,e,s,gg) || {}
var cur_globalf=gg.f
cOB.wxXCkey=3
lQB(aRB,aRB,cOB,gg)
gg.f=cur_globalf
}
else _w(oPB,x[0],35,1610)
}
else if(_oz(z,482,e,s,gg)){xC.wxVkey=10
var tSB=_v()
_(xC,tSB)
var eTB=function(oVB,bUB,xWB,gg){
var fYB=_v()
_(xWB,fYB)
var cZB=_oz(z,487,oVB,bUB,gg)
var h1B=_gd(x[0],cZB,e_,d_)
if(h1B){
var o2B=_1z(z,486,oVB,bUB,gg) || {}
var cur_globalf=gg.f
fYB.wxXCkey=3
h1B(o2B,o2B,fYB,gg)
gg.f=cur_globalf
}
else _w(cZB,x[0],35,1865)
return xWB
}
tSB.wxXCkey=2
_2z(z,484,eTB,e,s,gg,tSB,'item','index','index')
}
else{xC.wxVkey=11
var c3B=_v()
_(xC,c3B)
var o4B=function(a6B,l5B,t7B,gg){
var b9B=_v()
_(t7B,b9B)
var o0B=_oz(z,492,a6B,l5B,gg)
var xAC=_gd(x[0],o0B,e_,d_)
if(xAC){
var oBC=_1z(z,491,a6B,l5B,gg) || {}
var cur_globalf=gg.f
b9B.wxXCkey=3
xAC(oBC,oBC,b9B,gg)
gg.f=cur_globalf
}
else _w(o0B,x[0],35,2112)
return t7B
}
c3B.wxXCkey=2
_2z(z,489,o4B,e,s,gg,c3B,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,493,e,s,gg)){oB.wxVkey=2
var fCC=_v()
_(oB,fCC)
var cDC=_oz(z,495,e,s,gg)
var hEC=_gd(x[0],cDC,e_,d_)
if(hEC){
var oFC=_1z(z,494,e,s,gg) || {}
var cur_globalf=gg.f
fCC.wxXCkey=3
hEC(oFC,oFC,fCC,gg)
gg.f=cur_globalf
}
else _w(cDC,x[0],35,2222)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["wxParse7"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':wxParse7'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,497,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,498,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,503,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,502,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],38,227)
return oH
}
oD.wxXCkey=2
_2z(z,500,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,504,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,509,xQ,oP,gg)
var oV=_gd(x[0],hU,e_,d_)
if(oV){
var cW=_1z(z,508,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[0],38,686)
return oR
}
eN.wxXCkey=2
_2z(z,506,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,510,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,512,e,s,gg)
var aZ=_gd(x[0],lY,e_,d_)
if(aZ){
var t1=_1z(z,511,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[0],38,812)
}
else if(_oz(z,513,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,515,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,514,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],38,907)
}
else if(_oz(z,516,e,s,gg)){xC.wxVkey=5
var o6=_mz(z,'view',['bindtap',517,'class',1,'data-src',2,'style',3],[],e,s,gg)
var f7=_v()
_(o6,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_v()
_(cAB,lCB)
var aDB=_oz(z,525,o0,h9,gg)
var tEB=_gd(x[0],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,524,o0,h9,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[0],38,1214)
return cAB
}
f7.wxXCkey=2
_2z(z,522,c8,e,s,gg,f7,'item','index','index')
_(xC,o6)
}
else if(_oz(z,526,e,s,gg)){xC.wxVkey=6
var bGB=_v()
_(xC,bGB)
var oHB=_oz(z,527,e,s,gg)
var xIB=_gd(x[0],oHB,e_,d_)
if(xIB){
var oJB={}
var cur_globalf=gg.f
bGB.wxXCkey=3
xIB(oJB,oJB,bGB,gg)
gg.f=cur_globalf
}
else _w(oHB,x[0],38,1321)
}
else if(_oz(z,528,e,s,gg)){xC.wxVkey=7
var fKB=_v()
_(xC,fKB)
var cLB=function(oNB,hMB,cOB,gg){
var lQB=_v()
_(cOB,lQB)
var aRB=_oz(z,533,oNB,hMB,gg)
var tSB=_gd(x[0],aRB,e_,d_)
if(tSB){
var eTB=_1z(z,532,oNB,hMB,gg) || {}
var cur_globalf=gg.f
lQB.wxXCkey=3
tSB(eTB,eTB,lQB,gg)
gg.f=cur_globalf
}
else _w(aRB,x[0],38,1559)
return cOB
}
fKB.wxXCkey=2
_2z(z,530,cLB,e,s,gg,fKB,'item','index','index')
}
else{xC.wxVkey=8
var bUB=_v()
_(xC,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_v()
_(fYB,h1B)
var o2B=_oz(z,538,oXB,xWB,gg)
var c3B=_gd(x[0],o2B,e_,d_)
if(c3B){
var o4B=_1z(z,537,oXB,xWB,gg) || {}
var cur_globalf=gg.f
h1B.wxXCkey=3
c3B(o4B,o4B,h1B,gg)
gg.f=cur_globalf
}
else _w(o2B,x[0],38,1806)
return fYB
}
bUB.wxXCkey=2
_2z(z,535,oVB,e,s,gg,bUB,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,539,e,s,gg)){oB.wxVkey=2
var l5B=_v()
_(oB,l5B)
var a6B=_oz(z,541,e,s,gg)
var t7B=_gd(x[0],a6B,e_,d_)
if(t7B){
var e8B=_1z(z,540,e,s,gg) || {}
var cur_globalf=gg.f
l5B.wxXCkey=3
t7B(e8B,e8B,l5B,gg)
gg.f=cur_globalf
}
else _w(a6B,x[0],38,1916)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["wxParse8"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':wxParse8'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,543,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,544,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,549,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,548,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],40,227)
return oH
}
oD.wxXCkey=2
_2z(z,546,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,550,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,555,xQ,oP,gg)
var oV=_gd(x[0],hU,e_,d_)
if(oV){
var cW=_1z(z,554,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[0],40,686)
return oR
}
eN.wxXCkey=2
_2z(z,552,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,556,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,558,e,s,gg)
var aZ=_gd(x[0],lY,e_,d_)
if(aZ){
var t1=_1z(z,557,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[0],40,812)
}
else if(_oz(z,559,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,561,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,560,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],40,907)
}
else if(_oz(z,562,e,s,gg)){xC.wxVkey=5
var o6=_mz(z,'view',['bindtap',563,'class',1,'data-src',2,'style',3],[],e,s,gg)
var f7=_v()
_(o6,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_v()
_(cAB,lCB)
var aDB=_oz(z,571,o0,h9,gg)
var tEB=_gd(x[0],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,570,o0,h9,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[0],40,1214)
return cAB
}
f7.wxXCkey=2
_2z(z,568,c8,e,s,gg,f7,'item','index','index')
_(xC,o6)
}
else if(_oz(z,572,e,s,gg)){xC.wxVkey=6
var bGB=_v()
_(xC,bGB)
var oHB=_oz(z,573,e,s,gg)
var xIB=_gd(x[0],oHB,e_,d_)
if(xIB){
var oJB={}
var cur_globalf=gg.f
bGB.wxXCkey=3
xIB(oJB,oJB,bGB,gg)
gg.f=cur_globalf
}
else _w(oHB,x[0],40,1321)
}
else if(_oz(z,574,e,s,gg)){xC.wxVkey=7
var fKB=_v()
_(xC,fKB)
var cLB=function(oNB,hMB,cOB,gg){
var lQB=_v()
_(cOB,lQB)
var aRB=_oz(z,579,oNB,hMB,gg)
var tSB=_gd(x[0],aRB,e_,d_)
if(tSB){
var eTB=_1z(z,578,oNB,hMB,gg) || {}
var cur_globalf=gg.f
lQB.wxXCkey=3
tSB(eTB,eTB,lQB,gg)
gg.f=cur_globalf
}
else _w(aRB,x[0],40,1559)
return cOB
}
fKB.wxXCkey=2
_2z(z,576,cLB,e,s,gg,fKB,'item','index','index')
}
else{xC.wxVkey=8
var bUB=_v()
_(xC,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_v()
_(fYB,h1B)
var o2B=_oz(z,584,oXB,xWB,gg)
var c3B=_gd(x[0],o2B,e_,d_)
if(c3B){
var o4B=_1z(z,583,oXB,xWB,gg) || {}
var cur_globalf=gg.f
h1B.wxXCkey=3
c3B(o4B,o4B,h1B,gg)
gg.f=cur_globalf
}
else _w(o2B,x[0],40,1806)
return fYB
}
bUB.wxXCkey=2
_2z(z,581,oVB,e,s,gg,bUB,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,585,e,s,gg)){oB.wxVkey=2
var l5B=_v()
_(oB,l5B)
var a6B=_oz(z,587,e,s,gg)
var t7B=_gd(x[0],a6B,e_,d_)
if(t7B){
var e8B=_1z(z,586,e,s,gg) || {}
var cur_globalf=gg.f
l5B.wxXCkey=3
t7B(e8B,e8B,l5B,gg)
gg.f=cur_globalf
}
else _w(a6B,x[0],40,1916)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["wxParse9"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':wxParse9'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,589,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,590,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,595,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,594,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],42,227)
return oH
}
oD.wxXCkey=2
_2z(z,592,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,596,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,601,xQ,oP,gg)
var oV=_gd(x[0],hU,e_,d_)
if(oV){
var cW=_1z(z,600,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[0],42,687)
return oR
}
eN.wxXCkey=2
_2z(z,598,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,602,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,604,e,s,gg)
var aZ=_gd(x[0],lY,e_,d_)
if(aZ){
var t1=_1z(z,603,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[0],42,814)
}
else if(_oz(z,605,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,607,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,606,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],42,909)
}
else if(_oz(z,608,e,s,gg)){xC.wxVkey=5
var o6=_mz(z,'view',['bindtap',609,'class',1,'data-src',2,'style',3],[],e,s,gg)
var f7=_v()
_(o6,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_v()
_(cAB,lCB)
var aDB=_oz(z,617,o0,h9,gg)
var tEB=_gd(x[0],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,616,o0,h9,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[0],42,1216)
return cAB
}
f7.wxXCkey=2
_2z(z,614,c8,e,s,gg,f7,'item','index','index')
_(xC,o6)
}
else if(_oz(z,618,e,s,gg)){xC.wxVkey=6
var bGB=_v()
_(xC,bGB)
var oHB=_oz(z,619,e,s,gg)
var xIB=_gd(x[0],oHB,e_,d_)
if(xIB){
var oJB={}
var cur_globalf=gg.f
bGB.wxXCkey=3
xIB(oJB,oJB,bGB,gg)
gg.f=cur_globalf
}
else _w(oHB,x[0],42,1324)
}
else if(_oz(z,620,e,s,gg)){xC.wxVkey=7
var fKB=_v()
_(xC,fKB)
var cLB=function(oNB,hMB,cOB,gg){
var lQB=_v()
_(cOB,lQB)
var aRB=_oz(z,625,oNB,hMB,gg)
var tSB=_gd(x[0],aRB,e_,d_)
if(tSB){
var eTB=_1z(z,624,oNB,hMB,gg) || {}
var cur_globalf=gg.f
lQB.wxXCkey=3
tSB(eTB,eTB,lQB,gg)
gg.f=cur_globalf
}
else _w(aRB,x[0],42,1562)
return cOB
}
fKB.wxXCkey=2
_2z(z,622,cLB,e,s,gg,fKB,'item','index','index')
}
else{xC.wxVkey=8
var bUB=_v()
_(xC,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_v()
_(fYB,h1B)
var o2B=_oz(z,630,oXB,xWB,gg)
var c3B=_gd(x[0],o2B,e_,d_)
if(c3B){
var o4B=_1z(z,629,oXB,xWB,gg) || {}
var cur_globalf=gg.f
h1B.wxXCkey=3
c3B(o4B,o4B,h1B,gg)
gg.f=cur_globalf
}
else _w(o2B,x[0],42,1810)
return fYB
}
bUB.wxXCkey=2
_2z(z,627,oVB,e,s,gg,bUB,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,631,e,s,gg)){oB.wxVkey=2
var l5B=_v()
_(oB,l5B)
var a6B=_oz(z,633,e,s,gg)
var t7B=_gd(x[0],a6B,e_,d_)
if(t7B){
var e8B=_1z(z,632,e,s,gg) || {}
var cur_globalf=gg.f
l5B.wxXCkey=3
t7B(e8B,e8B,l5B,gg)
gg.f=cur_globalf
}
else _w(a6B,x[0],42,1921)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["wxParse10"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':wxParse10'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,635,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,636,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,641,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,640,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],44,228)
return oH
}
oD.wxXCkey=2
_2z(z,638,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,642,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,647,xQ,oP,gg)
var oV=_gd(x[0],hU,e_,d_)
if(oV){
var cW=_1z(z,646,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[0],44,688)
return oR
}
eN.wxXCkey=2
_2z(z,644,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,648,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,650,e,s,gg)
var aZ=_gd(x[0],lY,e_,d_)
if(aZ){
var t1=_1z(z,649,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[0],44,815)
}
else if(_oz(z,651,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,653,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,652,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],44,910)
}
else if(_oz(z,654,e,s,gg)){xC.wxVkey=5
var o6=_mz(z,'view',['bindtap',655,'class',1,'data-src',2,'style',3],[],e,s,gg)
var f7=_v()
_(o6,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_v()
_(cAB,lCB)
var aDB=_oz(z,663,o0,h9,gg)
var tEB=_gd(x[0],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,662,o0,h9,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[0],44,1217)
return cAB
}
f7.wxXCkey=2
_2z(z,660,c8,e,s,gg,f7,'item','index','index')
_(xC,o6)
}
else if(_oz(z,664,e,s,gg)){xC.wxVkey=6
var bGB=_v()
_(xC,bGB)
var oHB=_oz(z,665,e,s,gg)
var xIB=_gd(x[0],oHB,e_,d_)
if(xIB){
var oJB={}
var cur_globalf=gg.f
bGB.wxXCkey=3
xIB(oJB,oJB,bGB,gg)
gg.f=cur_globalf
}
else _w(oHB,x[0],44,1325)
}
else if(_oz(z,666,e,s,gg)){xC.wxVkey=7
var fKB=_v()
_(xC,fKB)
var cLB=function(oNB,hMB,cOB,gg){
var lQB=_v()
_(cOB,lQB)
var aRB=_oz(z,671,oNB,hMB,gg)
var tSB=_gd(x[0],aRB,e_,d_)
if(tSB){
var eTB=_1z(z,670,oNB,hMB,gg) || {}
var cur_globalf=gg.f
lQB.wxXCkey=3
tSB(eTB,eTB,lQB,gg)
gg.f=cur_globalf
}
else _w(aRB,x[0],44,1563)
return cOB
}
fKB.wxXCkey=2
_2z(z,668,cLB,e,s,gg,fKB,'item','index','index')
}
else{xC.wxVkey=8
var bUB=_v()
_(xC,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_v()
_(fYB,h1B)
var o2B=_oz(z,676,oXB,xWB,gg)
var c3B=_gd(x[0],o2B,e_,d_)
if(c3B){
var o4B=_1z(z,675,oXB,xWB,gg) || {}
var cur_globalf=gg.f
h1B.wxXCkey=3
c3B(o4B,o4B,h1B,gg)
gg.f=cur_globalf
}
else _w(o2B,x[0],44,1811)
return fYB
}
bUB.wxXCkey=2
_2z(z,673,oVB,e,s,gg,bUB,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,677,e,s,gg)){oB.wxVkey=2
var l5B=_v()
_(oB,l5B)
var a6B=_oz(z,679,e,s,gg)
var t7B=_gd(x[0],a6B,e_,d_)
if(t7B){
var e8B=_1z(z,678,e,s,gg) || {}
var cur_globalf=gg.f
l5B.wxXCkey=3
t7B(e8B,e8B,l5B,gg)
gg.f=cur_globalf
}
else _w(a6B,x[0],44,1922)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["wxParse11"]=function(e,s,r,gg){
var z=gz$gwx12_1()
var b=x[0]+':wxParse11'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,681,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,682,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,687,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,686,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],46,228)
return oH
}
oD.wxXCkey=2
_2z(z,684,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,688,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,693,xQ,oP,gg)
var oV=_gd(x[0],hU,e_,d_)
if(oV){
var cW=_1z(z,692,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[0],46,688)
return oR
}
eN.wxXCkey=2
_2z(z,690,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,694,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,696,e,s,gg)
var aZ=_gd(x[0],lY,e_,d_)
if(aZ){
var t1=_1z(z,695,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[0],46,815)
}
else if(_oz(z,697,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,699,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,698,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],46,910)
}
else if(_oz(z,700,e,s,gg)){xC.wxVkey=5
var o6=_mz(z,'view',['bindtap',701,'class',1,'data-src',2,'style',3],[],e,s,gg)
var f7=_v()
_(o6,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_v()
_(cAB,lCB)
var aDB=_oz(z,709,o0,h9,gg)
var tEB=_gd(x[0],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,708,o0,h9,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[0],46,1217)
return cAB
}
f7.wxXCkey=2
_2z(z,706,c8,e,s,gg,f7,'item','index','index')
_(xC,o6)
}
else if(_oz(z,710,e,s,gg)){xC.wxVkey=6
var bGB=_v()
_(xC,bGB)
var oHB=_oz(z,711,e,s,gg)
var xIB=_gd(x[0],oHB,e_,d_)
if(xIB){
var oJB={}
var cur_globalf=gg.f
bGB.wxXCkey=3
xIB(oJB,oJB,bGB,gg)
gg.f=cur_globalf
}
else _w(oHB,x[0],46,1325)
}
else if(_oz(z,712,e,s,gg)){xC.wxVkey=7
var fKB=_v()
_(xC,fKB)
var cLB=function(oNB,hMB,cOB,gg){
var lQB=_v()
_(cOB,lQB)
var aRB=_oz(z,717,oNB,hMB,gg)
var tSB=_gd(x[0],aRB,e_,d_)
if(tSB){
var eTB=_1z(z,716,oNB,hMB,gg) || {}
var cur_globalf=gg.f
lQB.wxXCkey=3
tSB(eTB,eTB,lQB,gg)
gg.f=cur_globalf
}
else _w(aRB,x[0],46,1563)
return cOB
}
fKB.wxXCkey=2
_2z(z,714,cLB,e,s,gg,fKB,'item','index','index')
}
else{xC.wxVkey=8
var bUB=_v()
_(xC,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_v()
_(fYB,h1B)
var o2B=_oz(z,722,oXB,xWB,gg)
var c3B=_gd(x[0],o2B,e_,d_)
if(c3B){
var o4B=_1z(z,721,oXB,xWB,gg) || {}
var cur_globalf=gg.f
h1B.wxXCkey=3
c3B(o4B,o4B,h1B,gg)
gg.f=cur_globalf
}
else _w(o2B,x[0],46,1811)
return fYB
}
bUB.wxXCkey=2
_2z(z,719,oVB,e,s,gg,bUB,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,723,e,s,gg)){oB.wxVkey=2
var l5B=_v()
_(oB,l5B)
var a6B=_oz(z,725,e,s,gg)
var t7B=_gd(x[0],a6B,e_,d_)
if(t7B){
var e8B=_1z(z,724,e,s,gg) || {}
var cur_globalf=gg.f
l5B.wxXCkey=3
t7B(e8B,e8B,l5B,gg)
gg.f=cur_globalf
}
else _w(a6B,x[0],46,1922)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx12_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/wxParse/wxParse.wxml'] = [$gwx12, './factory-package/wxParse/wxParse.wxml'];else __wxAppCode__['factory-package/wxParse/wxParse.wxml'] = $gwx12( './factory-package/wxParse/wxParse.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/helper/contentLike.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/objectSpread2"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),a=s(require("../../utils/debounce")),n=s(require("../../service/user")),u=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=i(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var u in e)if("default"!==u&&Object.prototype.hasOwnProperty.call(e,u)){var s=n?Object.getOwnPropertyDescriptor(e,u):null;s&&(s.get||s.set)?Object.defineProperty(a,u,s):a[u]=e[u]}a.default=e,r&&r.set(e,a);return a}(require("../utils/api"));function i(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(i=function(e){return e?r:t})(e)}function s(e){return e&&e.__esModule?e:{default:e}}module.exports=Behavior({data:{},methods:{likeClick:(0,a.default)(function(){var a=r(e().mark((function r(a){var i,s,o,c,l,p,f,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=this.data,s=i.memberInfo.brandUserId,o=i.objectid,c=i.realtimeData,l=n.default.getUser()){e.next=6;break}return getApp().AH_STAT.Event.stat("evt","click","auto_login_enter_click",{source:4}),n.default.appLogin({callFrom:"detail",statArgv:{source:4}}),e.abrupt("return");case 6:return e.prev=6,e.next=9,u.setOpenContentLike({factoryUserId:s,contentId:o,authorization:l?l.session:"",operation:c.likeStatus?0:1});case 9:p=e.sent,f=c.likeCount,d=c.likeStatus,p.result&&c.likeStatus&&(f-=1,d=!1),p.result&&!c.likeStatus&&(f+=1,d=!0),f=f<0?0:f,this.setData({realtimeData:t(t({},c),{},{likeCount:f,likeStatus:d})}),e.next=20;break;case 17:e.prev=17,e.t0=e.catch(6),console.error(e.t0);case 20:case"end":return e.stop()}}),r,this,[[6,17]])})));return function(e){return a.apply(this,arguments)}}(),300),handleLikeDataReturn:function(){var t=this;return r(e().mark((function r(){var a,i,s,o,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=n.default.getUser()){e.next=4;break}return console.warn("未登录 - 无法获取点赞状态、评论ID"),e.abrupt("return");case 4:return i=t.data.objectid,e.prev=5,e.next=8,u.getOpenContentLikeStatus({ids:"".concat(i),authorization:a?a.session:""});case 8:s=e.sent,o=s.result[0].state,c=1===o,t.setData({"realtimeData.likeStatus":c}),e.next=16;break;case 14:e.prev=14,e.t0=e.catch(5);case 16:case"end":return e.stop()}}),r,null,[[5,14]])})))()}}});
},{isPage:false,isComponent:false,currentFile:'factory-package/helper/contentLike.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/helper/contentRecommend.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var e,t=require("../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../@babel/runtime/helpers/toConsumableArray"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),a=(e=require("../../utils/debounce"))&&e.__esModule?e:{default:e},i=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var n=c(t);if(n&&n.has(e))return n.get(e);var r={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var o=a?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(r,i,o):r[i]=e[i]}r.default=e,n&&n.set(e,r);return r}(require("../utils/api")),o=require("../utils/handleListItem");function c(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,n=new WeakMap;return(c=function(e){return e?n:t})(e)}module.exports=Behavior({data:{recommend:{list:[],pageIndex:1,sameSeriesOffset:0,unSameSeriesOffset:0,pageEnd:!1}},methods:{detailRecommendClick:(0,a.default)((function(e){var t=e.currentTarget.dataset.index,n=e.detail.jumpUrl,r=this.data,a=r.objectid,i=r.contentType;if(n){var o="";1===i&&(o="auto_houtaiwenzhang_recommend_click"),7===i&&(o="auto_zy_houtaishiping_recommend_click"),[2,4].includes(i)&&(o="auto_3gcwenzhang_recommend_click"),[3,5].includes(i)&&(o="auto_3gcshiping_recommend_click"),getApp().AH_STAT.Event.stat("evt","click",o,{position:t,objectid:a}),wx.navigateTo({url:n,fail:function(e){"navigateTo:fail webview count limit exceed"===e.errMsg&&wx.redirectTo({url:n})}})}}),300),recommendMoreTap:(0,a.default)((function(){this.getRecommendList()}),300),getRecommendList:function(){var e=this;return r(t().mark((function r(){var a,c,s,u,d,m,l,f,p,g,h,_,b,v,w;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.data,c=a.objectid,s=a.contentType,u=a.objectid,d=a.recommend,m=d.list,l=d.pageIndex,f=d.sameSeriesOffset,p=d.unSameSeriesOffset,!d.pageEnd){t.next=4;break}return console.log("正在加载中 或者 已加载完毕"),t.abrupt("return");case 4:return t.prev=4,g={contentId:u,pageIndex:l,sameSeriesOffset:f,unSameSeriesOffset:p},t.next=8,i.getOpenContentDetailRecommendList(g);case 8:if(h=t.sent,_=h.result,(b=(_||[]).map((function(e){return(0,o.handleBackgroundItem)(e)}))).length){t.next=14;break}return e.setData({"recommend.pageEnd":!0}),t.abrupt("return");case 14:v=_.length<5,e.setData({"recommend.pageEnd":v,"recommend.list":[].concat(n(m),n(b)),"recommend.pageIndex":v?l:l+1,"recommend.sameSeriesOffset":_[b.length-1].sameSeriesOffset,"recommend.unSameSeriesOffset":_[b.length-1].unSameSeriesOffset}),1===l&&b.length>0&&(w="",1===s&&(w="auto_houtaiwenzhang_recommend_show"),7===s&&(w="auto_zy_houtaishiping_recommend_show"),[2,4].includes(s)&&(w="auto_3gcwenzhang_recommend_show"),[3,5].includes(s)&&(w="auto_3gcshiping_recommend_show"),getApp().AH_STAT.Event.stat("evt","show",w,{objectid:c})),t.next=23;break;case 19:t.prev=19,t.t0=t.catch(4),console.log(t.t0),e.setData({"recommend.pageEnd":!0});case 23:case"end":return t.stop()}}),r,null,[[4,19]])})))()}}});
},{isPage:false,isComponent:false,currentFile:'factory-package/helper/contentRecommend.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/helper/inquiry.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/objectSpread2"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../@babel/runtime/helpers/defineProperty"),n=h(require("../../service/location.js")),i=h(require("../../utils/cache/cacheutil")),s=h(require("../../utils/debounce")),c=h(require("../../utils/util")),o=h(require("../../service/user")),u=h(require("../../requests/request")),d=h(require("../utils/util")),l=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=p(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var s=n?Object.getOwnPropertyDescriptor(e,i):null;s&&(s.get||s.set)?Object.defineProperty(a,i,s):a[i]=e[i]}a.default=e,r&&r.set(e,a);return a}(require("../utils/api")),f=require("../../utils/verify");function p(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(p=function(e){return e?r:t})(e)}function h(e){return e&&e.__esModule?e:{default:e}}module.exports=Behavior({data:{brandId:0,factoryId:0,seriesId:0,keyExt1:0,linkId:"",carInfo:null,cityInfo:null,dealerInfo:null,dealerIds:"",keyCarImgUrl:"",isReadPolicyChecked:!1,isShowPhone:!1,isCodeBoxShow:!1,submitName:"",submitPhone:"",hiddenPhone:"",submitCode:"",codeTimeCount:60},methods:{getPageData:function(e){var t=this,r=e.keyExt1,a=e.brandId,n=e.factoryId,i=e.factoryUserId,s=e.seriesId,c=e.linkId;!c&&console.error("这个场景没传 linkid/eid 请检查"),getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_page_show",{brandid:a||0,factoryid:n||0,seriesid:s||0,linkid:c}),this.setData({linkId:c,keyExt1:r||0,seriesId:s||0,brandId:a||0,factoryId:n||0,factoryUserId:i||0},(function(){t.getBaseData()}))},phoneFocusClick:function(e){this.data.isShowPhone||this.setData({isShowPhone:!0})},phoneBlurClick:function(e){11===e.detail.value.length&&this.data.isShowPhone&&this.setData({isShowPhone:!1})},manualHideKeyboard:function(){wx.hideKeyboard()},cinSubmitInfo:function(e){var t=e.currentTarget.dataset.value,r=e.detail.value,n=r.trim();this.setData(a({},t,n)),"submitPhone"===t&&((0,f.clearCountDown)(this),this.setData({hiddenPhone:d.default.hideMobile(r.trim())}))},clearSubmitInfo:function(e){var t=e.currentTarget.dataset.value;this.setData(a({},t,"")),"submitPhone"===t&&(this.setData({isShowPhone:!0,hiddenPhone:""}),(0,f.clearCountDown)(this))},getCodeClick:(0,s.default)((function(){var e=this.data.submitPhone,t=c.default.regExpPhone(e);t?wx.showToast({title:t,icon:"none",duration:2e3}):(0,f.smsSendCodeV2)(this,{keyName:"codeTimeCount",mobile:e},!1)}),300),selectSeriesClick:(0,s.default)((function(){this.manualHideKeyboard();var e=getCurrentPages();e[e.length-1].selectComponent("#factorySelSeries").showLayer()}),300),selSeriesSuccessClick:function(e){var t=this,r=getCurrentPages(),a=e.detail.seriesId;this.setData({seriesId:a,keyCarImgUrl:"",dealerInfo:null},(function(){r[r.length-1].selectComponent("#factorySelSeries").hideLayer(),t.getSeries()}))},selectCityClick:(0,s.default)((function(){this.manualHideKeyboard(),this.selectComponent("#factorySelCity").showLayer()}),300),selCitySuccessClick:function(e){var t=this,r=e.detail,a=r.homeCityId,n=r.cityName,i=r.latGaode,s=r.longGaode,c=this.data.cityInfo;if(c&&c.cityId===parseInt(a))return this.selectComponent("#factorySelCity").hideLayer(),!1;this.setData({cityInfo:{cityId:parseInt(a),cityName:n,latitude:i,longitude:s},keyCarImgUrl:"",dealerInfo:null},(function(){t.selectComponent("#factorySelCity").hideLayer(),t.getReleaseId()}))},selectDealerClick:(0,s.default)((function(){this.manualHideKeyboard();var e=this.data.cityInfo;e&&e.cityId?this.selectComponent("#factorySelDealer").showLayer():wx.showToast({title:"请选择城市",icon:"none",duration:2e3})}),300),selDealerSuccessClick:function(e){var t=this,r=e.detail,a=r.dealerId,n=r.dealerSource,i=r.mainDealerSimpleName,s=r.dealerInfoBaseOut,c=s.dealerName,o=s.address;this.setData({keyCarImgUrl:n?a:"",dealerInfo:{dealerId:a,dealerName:i||c,dealerAddress:o}},(function(){t.selectComponent("#factorySelDealer").hideLayer()}))},statementCheckClick:(0,s.default)((function(){this.setData({isReadPolicyChecked:!this.data.isReadPolicyChecked})}),300),toXinxiClick:(0,s.default)((function(){wx.navigateTo({url:"/view/series/inquiry/protection-statement"})}),300),toYinsiClick:(0,s.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://zt.autohome.com.cn/ics/static/license/clue-protect.html?cache_ttl=600"))})}),300),submitInfoClick:(0,s.default)((function(){var e=this.data,t=e.linkId,r=e.carInfo,a=e.cityInfo,n=e.dealerInfo,i=e.dealerIds,s=e.factoryId,o=e.keyCarImgUrl,u=e.isReadPolicyChecked,d=e.isCodeBoxShow,l=e.submitName,f=e.submitPhone,p=e.submitCode;getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{brandid:r?r.brandId:0,factoryid:s,seriesid:r?r.seriesId:0,specid:r?r.specId:0,linkid:t});var h="",y=c.default.regExpName(l),I=c.default.regExpPhone(f);if(!u&&(h="请勾选《汽车之家隐私政策-询价功能》"),i||o||!n&&(h="选择预约网点"),!a&&(h="选择预约城市"),d&&!p&&(h="请输入验证码"),I&&(h=I),y&&(h=y),h)return wx.showToast({icon:"none",title:h}),!1;this._submitInfo()}),300),_submitInfo:function(){var a=this;return r(e().mark((function r(){var n,i,s,d,l,p,h,y,I,m,k,b,g,v,x,C;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=a.data,i=n.linkId,s=n.carInfo,d=n.keyExt1,l=n.cityInfo.cityId,p=n.dealerIds,h=n.dealerInfo,y=n.keyCarImgUrl,I=n.isCodeBoxShow,m=n.submitName,k=n.submitPhone,b=n.submitCode,!I){e.next=13;break}return e.prev=2,e.next=5,(0,f.smsValidateCodeV2)(k,b);case 5:if(e.sent){e.next=9;break}return wx.showToast({title:"验证码不正确",icon:"none"}),e.abrupt("return");case 9:e.next=13;break;case 11:e.prev=11,e.t0=e.catch(2);case 13:return(g=p)||y||(g=h?h.dealerId:""),v=o.default.getUser(),x={keyext:getApp().inquiryKeyExt7(),dealerId:g,keyPurposeBrandId:s.brandId,seriesid:s.seriesId,specid:s.specId||0,cityid:l,phoneNum:c.default.encode64(k.toString()),userName:m,linkid:i,keyExt4:getApp().inquiryKeyExt4(),appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,openid:getApp().globalData.openid,userid:v?v.userid:0},y&&(x.keyCarImgUrl=y),getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{linkid:x.linkid,seriesid:x.seriesid}),e.prev=19,e.next=22,u.default.selinquiryBySpecId({data:d?t(t({},x),{},{keyReleaseId:d,keyExt1:d}):x});case 22:(C=e.sent).result.indexOf("pushId")>0&&console.log("线索上报成功了"),a.inquirySuccess(C),e.next=29;break;case 27:e.prev=27,e.t1=e.catch(19);case 29:case"end":return e.stop()}}),r,null,[[2,11],[19,27]])})))()},inquirySuccess:function(){wx.showToast({title:"预约成功"})},getBaseData:function(){var t=this;return r(e().mark((function r(){var a,i,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=t.data,i=a.brandId,!a.seriesId){e.next=6;break}return e.next=4,t.getSeries();case 4:e.next=9;break;case 6:if(!i){e.next=9;break}return e.next=9,t.getSeriesByBrandUser();case 9:return e.prev=9,e.next=12,n.default.getArea();case 12:s=e.sent,t.setData({cityInfo:{cityId:s.cityid,cityName:s.cityname}}),e.next=18;break;case 16:e.prev=16,e.t0=e.catch(9);case 18:return e.next=20,t.getInquiryConfigs();case 20:case"end":return e.stop()}}),r,null,[[9,16]])})))()},getInquiryConfigs:function(){var t=this;return r(e().mark((function a(){var n,s,c,u;return e().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return n="",s="",c="",a.prev=1,a.next=4,i.default.get("cachekey.InquName");case 4:n=a.sent,a.next=9;break;case 7:a.prev=7,a.t0=a.catch(1);case 9:return a.prev=9,a.next=12,i.default.get("cachekey.InquPhone");case 12:s=a.sent,a.next=17;break;case 15:a.prev=15,a.t1=a.catch(9);case 17:if(n){a.next=27;break}return a.prev=18,a.next=21,i.default.get(i.default.USERINFOKEY);case 21:(u=a.sent)&&u.nickname&&(n=u.nickname),a.next=27;break;case 25:a.prev=25,a.t2=a.catch(18);case 27:if(s){a.next=36;break}return a.prev=28,a.next=31,i.default.get("cachekey.userphone");case 31:s=a.sent,a.next=36;break;case 34:a.prev=34,a.t3=a.catch(28);case 36:s&&(c=d.default.hideMobile(s)),t.setData({submitName:n,submitPhone:s,hiddenPhone:c},r(e().mark((function r(){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,a=o.default.getUser(),e.next=4,l.getOpenCluePageConfig({authorization:a?a.session:"",configType:"0,1",terminal:1});case 4:e.sent.result.map((function(e){0===e.configType&&t.setData({isCodeBoxShow:e.configState<=0||1===e.configValue}),1===e.configType&&t.setData({isReadPolicyChecked:1===e.configValue})})),e.next=10;break;case 8:e.prev=8,e.t0=e.catch(0);case 10:case"end":return e.stop()}}),r,null,[[0,8]])}))));case 38:case"end":return a.stop()}}),a,null,[[1,7],[9,15],[18,25],[28,34]])})))()},getSeriesByBrandUser:function(){var a=this;return r(e().mark((function r(){var n,i,s,c,o,u,f,p,h,y,I,m;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a.data,i=n.brandId,s=n.factoryId,c=0,o=0,u=null,e.prev=3,e.next=6,l.getOpenSeriesLoveLevelTypeList({brandId:i,factoryId:s});case 6:f=e.sent,c=f.result[0].id,e.next=13;break;case 10:e.prev=10,e.t0=e.catch(3),console.error("getOpenSeriesLoveLevelTypeList",e.t0);case 13:if(c){e.next=15;break}return e.abrupt("return",!1);case 15:return e.prev=15,e.next=18,l.getOpenSeriesLoveLevelTypeDetailList({levelTypeId:c});case 18:p=e.sent,h=p.result[0],o=h.seriesId,u={brandId:i,seriesId:h.seriesId,seriesName:h.seriesName,carImage:h.seriesPic,carPrice:d.default.handlePriceSection(h.minprice,h.maxprice)},e.next=26;break;case 24:e.prev=24,e.t1=e.catch(15);case 26:if(!u||!u.seriesId){e.next=38;break}return e.prev=27,e.next=30,l.getOpenSpecDetail({seriesid:o});case 30:y=e.sent,I=y.result.specitems,m=I[0],u=t(t({},u),{},{specId:m.id,specName:m.name}),e.next=38;break;case 36:e.prev=36,e.t2=e.catch(27);case 38:if(u){e.next=41;break}return a.setData({seriesId:o,networkAwait:!1,networkFailed:!0}),e.abrupt("return");case 41:a.setData({seriesId:o,carInfo:u},(function(){a.getReleaseId()}));case 42:case"end":return e.stop()}}),r,null,[[3,10],[15,24],[27,36]])})))()},getSeries:function(){var a=this;return r(e().mark((function r(){var n,i,s,c,o,u,f;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a.data.seriesId,i=null,e.prev=2,e.next=5,l.getOpenClueSeries({seriesIds:n});case 5:s=e.sent,c=s.result[0],i={brandId:c.brandid,seriesId:c.seriesid,seriesName:c.name,carImage:c.seriespnglogo,carPrice:d.default.handlePriceSection(c.minprice,c.maxprice)},e.next=12;break;case 10:e.prev=10,e.t0=e.catch(2);case 12:if(!i||!i.seriesId){e.next=24;break}return e.prev=13,e.next=16,l.getOpenSpecDetail({seriesid:n});case 16:o=e.sent,u=o.result.specitems,f=u[0],i=t(t({},i),{},{specId:f.id,specName:f.name,carPrice:d.default.handlePriceSection(f.minprice,f.maxprice)}),e.next=24;break;case 22:e.prev=22,e.t1=e.catch(13);case 24:if(i){e.next=27;break}return a.setData({networkAwait:!1,networkFailed:!0}),e.abrupt("return");case 27:a.setData({carInfo:i},(function(){a.getReleaseId()}));case 28:case"end":return e.stop()}}),r,null,[[2,10],[13,22]])})))()},getReleaseId:function(){var t=this;return r(e().mark((function r(){var a,n,i,s,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=t.data,n=a.cityInfo,(i=a.seriesId)&&n&&n.cityId){e.next=3;break}return e.abrupt("return");case 3:return e.prev=3,e.next=6,l.getOpenClueKeyReleaseId({cityId:n.cityId,seriesId:i});case 6:s=e.sent,c=s.result.marketingTaskId,t.data.keyExt1=c,e.next=13;break;case 11:e.prev=11,e.t0=e.catch(3);case 13:case"end":return e.stop()}}),r,null,[[3,11]])})))()}}});
},{isPage:false,isComponent:false,currentFile:'factory-package/helper/inquiry.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/helper/scrollChangeNavigation.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=Behavior({data:{navBackground:"transparent",navBackgroundChange:"#FFFFFF",navBackgroundRender:"transparent",navTitleColor:"transparent",navTitleColorChange:"#111E36",navTitleColorRender:"transparent",iconTheme:"white",iconThemeChange:"black",iconThemeRender:"white"},methods:{onPageScroll:function(e){var n=this.data,a=n.navBackground,r=n.navBackgroundChange,o=n.navBackgroundRender,t=n.navTitleColor,d=n.navTitleColorChange,i=n.iconTheme,c=n.iconThemeChange;e.scrollTop>30?o===a&&this.setData({navBackgroundRender:r,navTitleColorRender:d,iconThemeRender:c}):o===r&&this.setData({navBackgroundRender:a,navTitleColorRender:t,iconThemeRender:i})}}});
},{isPage:false,isComponent:false,currentFile:'factory-package/helper/scrollChangeNavigation.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/pages/brandhome/channels/commonKoubei.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=o(t);if(r&&r.has(e))return r.get(e);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var u=a?Object.getOwnPropertyDescriptor(e,i):null;u&&(u.get||u.set)?Object.defineProperty(n,i,u):n[i]=e[i]}n.default=e,r&&r.set(e,n);return n}(require("../../../utils/api")),a=require("../../../utils/handleListItem");function o(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(o=function(e){return e?r:t})(e)}var i={data:{pageIndex:0,pageSize:10,pageEnd:!1},onTabLoad:function(e){var t=this;if(!e)return this.setData({pageIndex:0,contentList:[],pageEnd:!1},(function(){t.getListByCommonKoubei()})),!1;this.getListByCommonKoubei()},getListByCommonKoubei:function(){var o=this;return r(e().mark((function r(){var i,u,s,c,p,l,f,g,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=o.data,u=i.pageIndex,s=i.tabCurrentId,c=i.pageSize,p=i.contentList,l=i.pageEnd,e.prev=1,!l){e.next=5;break}return console.log("正在加载中 或者 已加载完毕"),e.abrupt("return");case 5:return e.next=7,n.getOpenMainPageTabDataCommonKouBeiList({factoryTabConfigId:s,lastId:u,pageSize:c});case 7:if((f=e.sent).result){e.next=10;break}throw f;case 10:g=f.result,d=(g||[]).map((function(e){return(0,a.handleCarOwnerItem)(e)})),o.setData({contentList:[].concat(t(p),t(d)),pageIndex:g.length?g[g.length-1].contentId:u,pageEnd:!g.length}),e.next=19;break;case 15:e.prev=15,e.t0=e.catch(1),console.log("车主营地-error",e.t0),o.setData({contentList:p});case 19:case"end":return e.stop()}}),r,null,[[1,15]])})))()}};module.exports=i;
},{isPage:false,isComponent:false,currentFile:'factory-package/pages/brandhome/channels/commonKoubei.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/pages/brandhome/channels/commonList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var n=o(t);if(n&&n.has(e))return n.get(e);var r={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var u=a?Object.getOwnPropertyDescriptor(e,i):null;u&&(u.get||u.set)?Object.defineProperty(r,i,u):r[i]=e[i]}r.default=e,n&&n.set(e,r);return r}(require("../../../utils/api")),a=require("../../../utils/handleListItem");function o(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,n=new WeakMap;return(o=function(e){return e?n:t})(e)}var i={data:{pageIndex:0,pageSize:10,pageEnd:!1},onTabLoad:function(e){var t=this;if(!e)return this.setData({pageIndex:0,contentList:[],pageEnd:!1},(function(){t.getCommonList()})),!1;this.getCommonList()},getCommonList:function(){var o=this;return n(e().mark((function n(){var i,u,s,c,p,l,f,g,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=o.data,u=i.pageIndex,s=i.tabCurrentId,c=i.pageSize,p=i.pageEnd,l=i.contentList,e.prev=1,!p){e.next=5;break}return console.log("正在加载中 或者 已加载完毕"),e.abrupt("return");case 5:return e.next=7,r.getOpenContentCommonList({factoryTabConfigId:s,lastId:u,pageSize:c});case 7:if((f=e.sent).result){e.next=10;break}throw f;case 10:g=f.result,d=(g||[]).map((function(e){return(0,a.handleBackgroundItem)(e)})).filter((function(e){return e})),o.setData({contentList:[].concat(t(l),t(d)),pageIndex:g.length?g[g.length-1].contentId:u,pageEnd:g.length<c}),e.next=19;break;case 15:e.prev=15,e.t0=e.catch(1),console.log("通用数据-error",e.t0),0===u&&o.setData({contentList:[],pageEnd:!0});case 19:case"end":return e.stop()}}),n,null,[[1,15]])})))()}};module.exports=i;
},{isPage:false,isComponent:false,currentFile:'factory-package/pages/brandhome/channels/commonList.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/pages/brandhome/channels/commonListTop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=a(t);if(r&&r.has(e))return r.get(e);var n={},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if("default"!==o&&Object.prototype.hasOwnProperty.call(e,o)){var u=i?Object.getOwnPropertyDescriptor(e,o):null;u&&(u.get||u.set)?Object.defineProperty(n,o,u):n[o]=e[o]}n.default=e,r&&r.set(e,n);return n}(require("../../../utils/api")),n=require("../../../utils/handleListItem");function a(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(a=function(e){return e?r:t})(e)}var i={onTabLoad:function(e){var t=this;e||this.setData({contentTopList:[]},(function(){t.getListTopData()}))},getListTopData:function(){var a=this;return t(e().mark((function t(){var i,o,u,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=a.data.tabCurrentId,e.prev=1,e.next=4,r.getOpenMainPageTabData3gcTop({factoryTabConfigId:i,pageIndex:1,pageSize:30});case 4:if((o=e.sent).result){e.next=7;break}throw o;case 7:u=o.result,c=(u||[]).map((function(e){return(0,n.handle3gcItem)(e)})),a.setData({contentTopList:c}),e.next=14;break;case 12:e.prev=12,e.t0=e.catch(1);case 14:case"end":return e.stop()}}),t,null,[[1,12]])})))()}};module.exports=i;
},{isPage:false,isComponent:false,currentFile:'factory-package/pages/brandhome/channels/commonListTop.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/pages/brandhome/channels/contentBbsList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=i(t);if(r&&r.has(e))return r.get(e);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var u in e)if("default"!==u&&Object.prototype.hasOwnProperty.call(e,u)){var o=a?Object.getOwnPropertyDescriptor(e,u):null;o&&(o.get||o.set)?Object.defineProperty(n,u,o):n[u]=e[u]}n.default=e,r&&r.set(e,n);return n}(require("../../../utils/api")),a=require("../../../utils/handleListItem");function i(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(i=function(e){return e?r:t})(e)}var u={data:{pageIndex:1,pageSize:10,pageEnd:!1},onTabLoad:function(e){var t=this;if(!e)return this.setData({pageIndex:1,contentList:[],pageEnd:!1},(function(){t.getBBSList()})),!1;this.getBBSList()},getBBSList:function(){var i=this;return r(e().mark((function r(){var u,o,s,p,c,l,f,g,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(u=i.data,o=u.pageIndex,s=u.tabCurrentId,p=u.pageSize,c=u.pageEnd,l=u.contentList,e.prev=1,!c){e.next=5;break}return console.log("正在加载中 或者 已加载完毕"),e.abrupt("return");case 5:return e.next=7,n.getOpenMainPageTabDataContentBbsList({tabId:s,pageIndex:o,pageSize:p});case 7:if((f=e.sent).result){e.next=10;break}throw f;case 10:g=f.result.list,d=(g||[]).map((function(e){return(0,a.handleBBSItem)(e)})),i.setData({contentList:[].concat(t(l),t(d)),pageIndex:g.length<p?o:o+1,pageEnd:g.length<p}),e.next=19;break;case 15:e.prev=15,e.t0=e.catch(1),console.log("内容征集-error",e.t0),1===o&&i.setData({pageEnd:!0});case 19:case"end":return e.stop()}}),r,null,[[1,15]])})))()}};module.exports=u;
},{isPage:false,isComponent:false,currentFile:'factory-package/pages/brandhome/channels/contentBbsList.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/pages/brandhome/channels/topicList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=i(t);if(r&&r.has(e))return r.get(e);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if("default"!==o&&Object.prototype.hasOwnProperty.call(e,o)){var u=a?Object.getOwnPropertyDescriptor(e,o):null;u&&(u.get||u.set)?Object.defineProperty(n,o,u):n[o]=e[o]}n.default=e,r&&r.set(e,n);return n}(require("../../../utils/api")),a=require("../../../utils/handleListItem");function i(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(i=function(e){return e?r:t})(e)}var o={data:{pageIndex:1,pageSize:10},onTabLoad:function(e){var t=this;if(!e)return this.setData({pageIndex:1,contentList:[],pageEnd:!1},(function(){t.getTopicList()})),!1;this.getTopicList()},getTopicList:function(){var i=this;return r(e().mark((function r(){var o,u,c,s,p,l,f,d,g,b,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=i.data,u=o.tabConfig,c=o.tabCurrentId,s=o.pageIndex,p=o.pageSize,l=o.pageEnd,f=o.contentList,d=u.filter((function(e){return e.id===c}))[0].topicId,e.prev=2,!l){e.next=6;break}return console.log("正在加载中 或者 已加载完毕"),e.abrupt("return");case 6:return e.next=8,n.getOpenMainPageTabDataList({topicId:parseInt(d),activityId:0,pageIndex:s,pageSize:p});case 8:if((g=e.sent).result){e.next=11;break}throw g;case 11:b=g.result.list,h=(b||[]).map((function(e){return(0,a.handleTopicItem)(e)})),i.setData({contentList:[].concat(t(f),t(h)),pageIndex:b.length?b[b.length-1].contentId:s,pageEnd:0===b.length}),e.next=19;break;case 16:e.prev=16,e.t0=e.catch(2),console.log("话题",e.t0);case 19:case"end":return e.stop()}}),r,null,[[2,16]])})))()}};module.exports=o;
},{isPage:false,isComponent:false,currentFile:'factory-package/pages/brandhome/channels/topicList.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/pages/brandhome/channels/userAllList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var n=o(t);if(n&&n.has(e))return n.get(e);var r={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var u=a?Object.getOwnPropertyDescriptor(e,i):null;u&&(u.get||u.set)?Object.defineProperty(r,i,u):r[i]=e[i]}r.default=e,n&&n.set(e,r);return r}(require("../../../utils/api")),a=require("../../../utils/handleListItem");function o(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,n=new WeakMap;return(o=function(e){return e?n:t})(e)}var i={data:{pageIndex:1,tab0Version:"",pageEnd:!1},onTabLoad:function(e){var t=this;if(!e)return this.setData({pageIndex:1,tab0Version:"",contentList:[],pageEnd:!1},(function(){t.getContentList()})),!1;this.getContentList()},getContentList:function(){var a=this;return n(e().mark((function n(){var o,i,c,s,l,d,f,p,b,g,h,I,m,v;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=a.data,i=o.brandInfo,c=i.brandId,s=i.factoryId,l=o.brandUserId,d=o.tab0Version,f=o.pageIndex,p=o.contentList,b=o.pageEnd,e.prev=1,!b){e.next=5;break}return console.log("正在加载中 或者 已加载完毕"),e.abrupt("return");case 5:return e.next=7,r.getOpenMainPageTabDataUserAllList({brandId:c,factoryId:s,brandUserId:l,reqUserId:0,userId:l,version:d,pageIndex:f});case 7:if((g=e.sent).result){e.next=10;break}throw g;case 10:h=g.result,I=h.list,m=h.version,(v=u(I)).length!==I.length&&console.error("有数据没处理全"),a.setData({contentList:[].concat(t(p),t(v)),pageIndex:I.length?f+1:f,tab0Version:m,pageEnd:0===I.length}),e.next=19;break;case 16:e.prev=16,e.t0=e.catch(1),console.error("全部",e.t0);case 19:case"end":return e.stop()}}),n,null,[[1,16]])})))()}};function u(e){return e.map((function(e){return function(e){try{if(e.content3Gc)return(0,a.handle3gcItem)(e.content3Gc);if(e.contentBackGround)return(0,a.handleBackgroundItem)(e.contentBackGround);if(e.userDynamic)return(0,a.handleDynamicItem)(e.userDynamic);if(e.contentOwnerCamp)return(0,a.handleCarOwnerItem)(e.contentOwnerCamp);if(e.contentUserTopic)return(0,a.handleTopicItem)(e.contentUserTopic);if(e.userLive)return(0,a.handleLiveItem)(e.userLive);if(e.contentOther)return(0,a.handle3gcItem)(e.contentOther)}catch(e){console.error(e)}return!1}(e)})).filter((function(e){return e}))}module.exports=i;
},{isPage:false,isComponent:false,currentFile:'factory-package/pages/brandhome/channels/userAllList.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/pages/brandhome/channels/userDynamics.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=i(t);if(r&&r.has(e))return r.get(e);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var s in e)if("default"!==s&&Object.prototype.hasOwnProperty.call(e,s)){var u=a?Object.getOwnPropertyDescriptor(e,s):null;u&&(u.get||u.set)?Object.defineProperty(n,s,u):n[s]=e[s]}n.default=e,r&&r.set(e,n);return n}(require("../../../utils/api")),a=require("../../../utils/handleListItem");function i(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(i=function(e){return e?r:t})(e)}var s={data:{pageIndex:1,pageSize:10,pageEnd:!1},onTabLoad:function(e){var t=this;if(!e)return this.setData({pageIndex:1,contentList:[],pageEnd:!1},(function(){t.getListByUserDynamics()})),!1;this.getListByUserDynamics()},getListByUserDynamics:function(){var i=this;return r(e().mark((function r(){var s,u,o,c,p,l,f,d,g,b,y;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=i.data,u=s.brandUserId,o=s.pageIndex,c=s.pageSize,p=s.contentList,l=s.pageEnd,e.prev=1,!l){e.next=5;break}return console.log("正在加载中 或者 已加载完毕"),e.abrupt("return");case 5:return e.next=7,n.getOpenMainPageTabDataUserDynamics({reqUserId:0,userId:u,pageIndex:o,pageSize:c});case 7:if((f=e.sent).result){e.next=10;break}throw f;case 10:d=f.result,g=d.list,b=d.pageCount,y=(g||[]).map((function(e){return(0,a.handleDynamicItem)(e)})),i.setData({contentList:[].concat(t(p),t(y)),pageIndex:g.length<c?o:o+1,pageEnd:!b||o===b}),e.next=19;break;case 15:e.prev=15,e.t0=e.catch(1),console.log("用户动态-error",e.t0),i.setData({contentList:p});case 19:case"end":return e.stop()}}),r,null,[[1,15]])})))()}};module.exports=s;
},{isPage:false,isComponent:false,currentFile:'factory-package/pages/brandhome/channels/userDynamics.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/pages/brandhome/channels/userLives.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=s(t);if(r&&r.has(e))return r.get(e);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var o=a?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(n,i,o):n[i]=e[i]}n.default=e,r&&r.set(e,n);return n}(require("../../../utils/api")),a=require("../../../utils/handleListItem");function s(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(s=function(e){return e?r:t})(e)}var i={data:{pageIndex:0,pageEnd:!1},onTabLoad:function(e){var t=this;if(!e)return this.setData({pageIndex:0,contentList:[],pageEnd:!1},(function(){t.getListByUserLives()})),!1;this.getListByUserLives()},getListByUserLives:function(){var s=this;return r(e().mark((function r(){var i,o,u,c,p,f,l,d,b,g,v,y,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=s.data,o=i.brandUserId,u=i.tabCurrentId,c=i.pageIndex,p=i.pageEnd,f=i.tabVersion,l=i.contentList,e.prev=1,!p){e.next=5;break}return console.log("正在加载中 或者 已加载完毕"),e.abrupt("return");case 5:return e.next=7,n.getOpenMainPageTabDataUserLives({factoryTabConfigId:u,userId:o,version:f,offset:c});case 7:if((d=e.sent).result){e.next=10;break}throw d;case 10:b=d.result,g=b.list,v=b.version,y=b.lastOffset,h=(g||[]).map((function(e){return(0,a.handleLiveItem)(e)})),s.setData({contentList:[].concat(t(l),t(h)),tabVersion:v,pageIndex:"-1"==y?c:y,pageEnd:"-1"==y}),e.next=18;break;case 15:e.prev=15,e.t0=e.catch(1),console.log("直播-error",e.t0);case 18:case"end":return e.stop()}}),r,null,[[1,15]])})))()}};module.exports=i;
},{isPage:false,isComponent:false,currentFile:'factory-package/pages/brandhome/channels/userLives.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/utils/ImageCommon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ImageCommon=void 0;var c="(\\.autoimg\\.cn/)",t="(/g\\d+/M\\d+[A-F]?/[\\dA-z]+/[\\dA-z]+/)",n="(.+\\.(jpe?g|png|gif|bmp))";exports.ImageCommon={Rule_dis:function(c,t){var n=new RegExp("".concat("(//.+)").concat("(\\.autoimg\\.cn/)").concat("(.*)").concat("(/g\\d+/M\\d+[A-F]?/[\\dA-z]+/[\\dA-z]+/)").concat("(.*autohomecar__)?").concat("(.+\\.(jpe?g|png|gif|bmp))"),"i");if(n.test(c))return c.replace(n,"$1$2$3$4".concat(t,"autohomecar__$6"))},Rule_yc:function(c,t){var n=new RegExp("".concat("(//yc[01])").concat("(\\.autoimg\\.cn/)").concat("(imgs/yc/[\\w/]+/)").concat("(.+_)?").concat("(.+\\.(jpe?g|png|gif|bmp))"),"i");if(n.test(c))return c.replace(n,"$1$2$3".concat(t,"$5"))},Rule_2sc:function(c,t){var n=/\/\/2sc2/;if(n.test(c))return this.Rule_dis(c.replace(n,"//www2"),t)},Rule_club:function(c,t){var n=new RegExp("".concat("(//)").concat("(.+)").concat("(\\.autoimg\\.cn/)").concat("(album)").concat("(/g\\d+/M\\d+[A-F]?/[\\dA-z]+/[\\dA-z]+/)").concat("(userphotos/\\d+/\\d+/\\d+/\\d+/)").concat("(ssq_|\\d*_)?").concat("(.+\\.(jpe?g|png|gif|bmp))"),"i");if(n.test(c))return c.replace(n,"$1m1$3clubdfs$5".concat(t,"autohomecar__$8"))},Rule_car:function(c,t){var n=new RegExp("".concat("(//)").concat("(car[01])").concat("(\\.m)?").concat("(\\.autoimg\\.cn/)").concat("([\\w/]+/)").concat("(.+_)?").concat("(.+\\.(jpe?g|png|gif|bmp))"),"i");if(n.test(c))return c.replace(n,"$1m0$4cardfs/$5".concat(t,"autohomecar__$7"))},Rule_you:function(c,t){var n=new RegExp("".concat("(//)").concat("(img[23])").concat("(\\.autoimg\\.cn/)").concat("(travelplat|pano)").concat("(/g\\d+/M\\d+[A-F]?/[\\dA-z]+/[\\dA-z]+/)").concat("(.+\\.(jpe?g|png|gif|bmp))"),"i");if(n.test(c))return c.replace(n,"$1m1$3$4$5".concat(t,"autohomecar__$6"))},Rule_qiniu:function(e,a){var o=/\?image(View|Mogr)2.+/,i="(//qnwww[23]".concat(c,"youchuang").concat(t).concat(n,")"),r=new RegExp("".concat(i,"(\\?imageView2.+|\\?imageMogr2.+)?"),"i");if(o.test(e)||r.test(e)){var u=a.replace(/(\d+)x(\d+)(.+q(\d+).+)?/,(function(c,t,n,e){var a=arguments.length>4&&void 0!==arguments[4]?arguments[4]:87,o="format/jpg/q/".concat(a,"/");return"?imageView2/1/interlace/1/w/".concat(t,"/h/").concat(n,"/").concat(o)}));return o.test(e)?e.replace(o,"".concat(u)):e.replace(r,"$1".concat(u))}},Universal:function(c,t){return this.Rule_2sc(c,t)||this.Rule_club(c,t)||this.Rule_car(c,t)||this.Rule_you(c,t)||this.Rule_yc(c,t)||this.Rule_qiniu(c,t)||this.Rule_dis(c,t)},ConvartImage:function(t,e){return new RegExp("//.+".concat(c,".*").concat(n),"i").test(t)?(this.Universal(t,e)||t).replace(/https?:/,"https:"):t}};
},{isPage:false,isComponent:false,currentFile:'factory-package/utils/ImageCommon.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/utils/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.setUserAttentionCancel=exports.setUserAttentionAdd=exports.setOpenContentLike=exports.setFollowPopStatus=exports.receiveCoupon=exports.getUserAttentionStates=exports.getUserAttentionState=exports.getPopRedpack=exports.getOpenSpecDetail=exports.getOpenSeriesLoveLevelTypeList=exports.getOpenSeriesLoveLevelTypeDetailList=exports.getOpenSeriesLoveInfoListByConfig=exports.getOpenSeriesDetail=exports.getOpenSeriesDealerList=exports.getOpenMainSearchHotTopicList=exports.getOpenMainPageTopicCounts=exports.getOpenMainPageTabDataUserLives=exports.getOpenMainPageTabDataUserDynamics=exports.getOpenMainPageTabDataUserAllList=exports.getOpenMainPageTabDataLiveingDetail=exports.getOpenMainPageTabDataList=exports.getOpenMainPageTabDataContentBbsList=exports.getOpenMainPageTabDataCommonKouBeiList=exports.getOpenMainPageTabData3gcTop=exports.getOpenMainPageTabConfig=exports.getOpenMainPageInfo=exports.getOpenMainPageImgList=exports.getOpenMainPageHotTopic=exports.getOpenMainPageHomePage=exports.getOpenHomeCarBrandList=exports.getOpenFactoryFansRankList=exports.getOpenContentLikeStatus=exports.getOpenContentDetailRecommendList=exports.getOpenContentDetail=exports.getOpenContentCommonList=exports.getOpenContentBrandHomeLive=exports.getOpenContentBrandHomeList=exports.getOpenClueSeries=exports.getOpenCluePageConfig=exports.getOpenClueKeyReleaseId=exports.getOpenCityGroupList=exports.getOpenBrandHomeRightsCoupon=exports.getOpenBrandHomeRightsBanner=exports.getOpenBrandHomeData=exports.getOpenActivityContentList=exports.getOpenActivityContentInfo=exports.getFollowPopStatus=exports.addOpenContentViewCount=void 0;var e=require("../../@babel/runtime/helpers/slicedToArray"),t=o(require("./reqMethod.js")),n=o(require("./constHost"));function o(e){return e&&e.__esModule?e:{default:e}}var a=function(){var o=Array.from(arguments),a=e(o,4),r=a[0],i=a[1],p=a[2],s=void 0===p?{}:p,g=a[3],u=void 0===g?{}:g,c={};"POST"===r.toLocaleUpperCase()&&(c["Content-Type"]="application/x-www-form-urlencoded; charset=UTF-8");var l=Object.assign({baseUrl:"".concat(n.default,"/api_service/applet/api"),_appid:"wxapp",url:i,method:r,params:s,header:c},u);return(0,t.default)(l)};exports.getOpenMainPageInfo=function(e){return a("GET","/open/mainpage/info",e)},exports.getUserAttentionStates=function(e){return a("GET","/user/attention/states",e)},exports.getUserAttentionState=function(e){return a("GET","/user/attention/state",e)},exports.setUserAttentionAdd=function(e){return a("POST","/user/attention/add?authorization=".concat(e.authorization),e)},exports.setUserAttentionCancel=function(e){return a("POST","/user/attention/cancel",e)},exports.getOpenMainPageHomePage=function(e){return a("GET","/open/mainpage/homePage",e)},exports.getOpenMainPageTabConfig=function(e){return a("GET","/open/mainpage/tabconfig",e)},exports.getOpenMainPageTabDataUserAllList=function(e){return a("GET","/open/mainpagetabdata/useralllist",e)},exports.getOpenMainPageTabDataUserLives=function(e){return a("GET","/open/mainpagetabdata/userlives",e)},exports.getOpenMainPageTabDataUserDynamics=function(e){return a("GET","/open/mainpagetabdata/userdynamics",e)},exports.getOpenMainPageTabDataCommonKouBeiList=function(e){return a("GET","/open/mainpagetabdata/common/koubei/list",e)},exports.getOpenMainPageTabDataContentBbsList=function(e){return a("GET","/open/mainpagetabdata/content/bbs/list",e)},exports.getOpenMainPageTabData3gcTop=function(e){return a("GET","/open/mainpagetabdata/factoryGcTypeConfig/pager",e)},exports.getOpenContentCommonList=function(e){return a("GET","/open/mainpagetabdata/common/list",e)},exports.getOpenMainPageTabDataList=function(e){return a("GET","/open/mainpagetabdata/list",e)},exports.getOpenHomeCarBrandList=function(e){return a("GET","/open/home/car/brand/list",e)},exports.getOpenMainPageTopicCounts=function(e){return a("GET","/open/mainpage/topics/count",e)},exports.getOpenActivityContentList=function(e){return a("GET","/open/content/bbs/pageList",e)},exports.getOpenMainPageHotTopic=function(e){return a("GET","/open/mainpage/hotTopic/get",e)},exports.getOpenMainSearchHotTopicList=function(e){return a("GET","/open/mainpage/search/hotTopicList",e,{header:{"Content-Type":"application/json"}})},exports.getOpenSeriesDealerList=function(e){return a("GET","/open/series/love/info/list/get",e)},exports.getOpenCluePageConfig=function(e){return a("GET","/open/clue/page/config",e)},exports.getOpenClueSeries=function(e){return a("GET","/open/series/love/series/price/by/seriesid",e)},exports.getOpenClueKeyReleaseId=function(e){return a("GET","/open/clue/marketingid",e)},exports.getOpenCityGroupList=function(e){return a("GET","/open/city/group/list",e)},exports.getOpenSeriesLoveInfoListByConfig=function(e){return a("GET","/open/series/love/info/list/by/config",e)},exports.getOpenMainPageImgList=function(e){return a("GET","/open/mainpage/img/list",e)},exports.getOpenSeriesLoveLevelTypeList=function(e){return a("GET","/open/series/love/level/type/list/get",e)},exports.getOpenSeriesLoveLevelTypeDetailList=function(e){return a("GET","/open/series/love/level/type/detail/list/get",e)},exports.getOpenSeriesDetail=function(e){return a("GET","/open/series/love/level/type/detail/get/by/seriesid",e)},exports.getOpenSpecDetail=function(e){return a("GET","/open/home/car/spec/list",e)},exports.getOpenContentDetail=function(e){return a("GET","/open/content/detail/".concat(e.contentId),e)},exports.getOpenMainPageTabDataLiveingDetail=function(e){return a("GET","/open/mainpagetabdata/livingdetail",e)},exports.addOpenContentViewCount=function(e){return a("POST","/open/hot/view",e,{header:{"Content-Type":"application/json"}})},exports.getOpenContentDetailRecommendList=function(e){return a("GET","/open/content/detail/recommend/list",e)},exports.getOpenContentLikeStatus=function(e){return a("GET","/user/like/content/state/batch",e)},exports.setOpenContentLike=function(e){return a("GET","/user/like/content/operation",e)},exports.getOpenBrandHomeData=function(e){return a("GET","/open/brand/home/homepage/info",e)},exports.getOpenContentBrandHomeLive=function(e){return a("GET","/open/content/brand/home/live/list",e)},exports.getOpenContentBrandHomeList=function(e){return a("GET","/open/content/brand/home/list/new",e)},exports.getOpenFactoryFansRankList=function(e){return a("POST","/open/factory/fans/rank/list?authorization=".concat(e.pcpopclub),e)},exports.getOpenActivityContentInfo=function(e){return a("GET","/open/activity/content/info",e)},exports.getOpenBrandHomeRightsBanner=function(e){return a("GET","/open/brand/home/rights/banner",e)},exports.getOpenBrandHomeRightsCoupon=function(e){return a("GET","/open/brand/home/rights/coupon",e)},exports.receiveCoupon=function(e){return a("POST","/user/brand/home/rights/coupon/receive?authorization=".concat(e.pcpopclub),e,{header:{"Content-Type":"application/json"}})},exports.getFollowPopStatus=function(e){return a("GET","/open/activity/redpacket/commonDetail",e)},exports.setFollowPopStatus=function(e){return a("POST","/user/activity/redpacket/pop?authorization=".concat(e.authorization),e)},exports.getPopRedpack=function(e){return a("POST","/user/activity/redpacket/popUpSend?authorization=".concat(e.authorization),e,{header:{"Content-Type":"application/json"}})};
},{isPage:false,isComponent:false,currentFile:'factory-package/utils/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/utils/commonAnimation.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t={};module.exports={relatedShow:function(e){if(e){var n=wx.createAnimation({duration:400,timingFunction:"ease"});t=n;var i=setTimeout((function(){clearTimeout(i),i=null}),100);return t.translateY(0).step(),t.export()}return n=wx.createAnimation({duration:400,timingFunction:"ease"}),t=n,i=setTimeout((function(){clearTimeout(i),i=null}),220),t.translateY(300).step(),t.export()}};
},{isPage:false,isComponent:false,currentFile:'factory-package/utils/commonAnimation.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/utils/constHost.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;exports.default="https://page.autohome.com.cn";
},{isPage:false,isComponent:false,currentFile:'factory-package/utils/constHost.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/utils/constLinkIds.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.FACTORY_VIDEO_POPUP_LINKID=exports.FACTORY_HOME_POPUP_LINKID=exports.FACTORY_HOME_FOOTER_LINKID=exports.FACTORY_HOME_BEAN_TEST_LINKID=exports.FACTORY_HOME_BEAN_SERVICE_LINKID=exports.FACTORY_GARAGEINDEX_LINKID=exports.FACTORY_GARAGEINDEX_DETAIL_LINKID=exports.FACTORY_DEFAULT_LINKID=exports.FACTORY_BACKGROUND_VIDEO_LINKID=exports.FACTORY_BACKGROUND_DETAIL_LINKID=exports.FACTORY_ARTICLE_POPUP_LINKID=void 0;exports.FACTORY_DEFAULT_LINKID="4|127|1837|0|205483|304519",exports.FACTORY_HOME_BEAN_TEST_LINKID="4|127|1837|0|205484|304520",exports.FACTORY_HOME_BEAN_SERVICE_LINKID="4|127|1837|0|205491|304528",exports.FACTORY_HOME_FOOTER_LINKID="4|127|1837|0|205485|304521",exports.FACTORY_GARAGEINDEX_LINKID="4|127|1837|0|205486|304522",exports.FACTORY_GARAGEINDEX_DETAIL_LINKID="4|127|1837|0|205487|304523",exports.FACTORY_BACKGROUND_DETAIL_LINKID="4|127|1837|0|205488|304524",exports.FACTORY_BACKGROUND_VIDEO_LINKID="4|127|1837|0|205489|304525",exports.FACTORY_HOME_POPUP_LINKID="4|127|1837|0|205668|304815",exports.FACTORY_ARTICLE_POPUP_LINKID="4|127|1837|0|205669|304815",exports.FACTORY_VIDEO_POPUP_LINKID="4|127|1837|0|205670|304817";
},{isPage:false,isComponent:false,currentFile:'factory-package/utils/constLinkIds.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/utils/handleApiUrlToMini.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(e){if(!e)return e;var a=e.mediaInfo,n=g(a.jumpUrl);if(!n)return!1;return t(t({},e),{},{jumpUrl:n})},exports.handleUrl2Path=exports.handleTurntablePath=exports.handleLegalH5Url=exports.getTopicPath=exports.getOriginShortPath=exports.getContentCollectPath=exports.getActivityH5MiniPath=void 0,require("../../@babel/runtime/helpers/Arrayincludes");var e,t=require("../../@babel/runtime/helpers/objectSpread2"),a=(e=require("./constHost"))&&e.__esModule?e:{default:e};var n="/detailpackage/pages/original-article/index?pageShowId=auto_factory_original_article_show&",o="/detailpackage/pages/original-video/index?pageShowId=auto_factory_original_video_show&",r="/detailpackage/pages/short-article/index?pageShowId=auto_factory_original_short_show&",c="/detailpackage/pages/post-detail/index?pageShowId=auto_factory_post_show&",i="/tool-package/pages/live-room/index?pageShowId=auto_factory_live_show&",p="/package/pages/topic/topic?pageShowId=auto_factory_topic_show&",d=[{name:"品牌私享家 - 品牌空间",webPattern:"^https?://(page|tpage|zpage).autohome.com.cn/brandspace/home$",tmaPattern:"/factory-package/pages/brandspace/index"},{name:"品牌私享家 - 权益中心",webPattern:"^https?://(page|tpage|zpage).autohome.com.cn/brandspace/equityCenter$",tmaPattern:"/factory-package/pages/equity-center/index"},{name:"品牌私享家 - 厂商主页",webPattern:"^https?://(page|tpage|zpage).autohome.com.cn/fe/m/brandhome/page/([\\d]+)$",tmaPattern:"/factory-package/pages/brandhome/index?env=$1&brandUserId=$2"},{name:"品牌私享家 - 厂商主页",webPattern:"^https?://(page|tpage|zpage).autohome.com.cn/fe/m/brandhome/page/([\\d]+)\\?([^/]+)$",tmaPattern:"/factory-package/pages/brandhome/index?env=$1&brandUserId=$2&$3"},{name:"品牌私享家 - 车系主页",webPattern:"^https?://(page|tpage|zpage).autohome.com.cn/fe/m/car/garageindex\\?brandId=([\\d]+)&factoryId=([\\d]+)$",tmaPattern:"/factory-package/pages/garageindex/index?env=$1&brandId=$2&factoryId=$3"},{name:"品牌私享家 - 车系主页",webPattern:"^https?://(page|tpage|zpage).autohome.com.cn/fe/m/car/detail\\?seriesId=([\\d]+)$",tmaPattern:"/factory-package/pages/garagedetail/index?env=$1&seriesId=$2"},{name:"品牌私享家 - 网点",webPattern:"^https?://(page|tpage|zpage).autohome.com.cn/fe/m/car/servicenet\\?([^/]+)$",tmaPattern:"/factory-package/pages/servicenet/index?env=$1&$2"},{name:"品牌私享家 - 试驾页",webPattern:"^https?://(page|tpage|zpage).autohome.com.cn/fe/m/car/testdrive\\?([^/]+)$",tmaPattern:"/factory-package/pages/test-drive/index?env=$1&$2"},{name:"品牌私享家 - 图文详情",webPattern:"^https?://(page|tpage|zpage).autohome.com.cn/fe/m/brandhome/articleDetail\\?([^/]+)$",tmaPattern:"/factory-package/pages/article-detail/index?env=$1&$2"},{name:"品牌私享家 - 视频详情",webPattern:"^https?://(page|tpage|zpage).autohome.com.cn/fe/m/brandhome/videoDetail\\?([^/]+)$",tmaPattern:"/factory-package/pages/video-detail/index?env=$1&$2"},{name:"品牌私享家 - 话题主页",webPattern:"^https?://(page|tpage|zpage).autohome.com.cn/fe/m/brandhome/topicdetail\\?([^/]+)$",tmaPattern:"/factory-package/pages/topic/index?env=$1&$2"},{name:"小程序 - 原创文章",webPattern:"^https?://m.autohome.com.cn/(channel|news|drive|advice|use|culture|tech|tuning)/([\\d]+)/([\\d]+).html$",tmaPattern:"".concat(n,"from=$1&date=$2&objectid=$3")},{name:"小程序 - 原创文章",webPattern:"^autohome://article/articledetail\\?newstype=([\\d]+)&newsid=([\\d]+)&lastupdatetime=([\\d]+)$",tmaPattern:"".concat(n,"from=$1&date=$3&objectid=$2")},{name:"小程序 - 原创视频",webPattern:"^https?://v.autohome.com.cn/v-([\\d]+).html$",tmaPattern:"".concat(o,"objectid=$1")},{name:"小程序 - 原创视频",webPattern:"^autohome://article/videodetail\\?newsid=([\\d]+)$",tmaPattern:"".concat(o,"objectid=$1")},{name:"小程序 - 原创快讯",webPattern:"^https?://m.autohome.com.cn/fastmessage/detail/([\\d]+).html$",tmaPattern:"".concat(r,"objectid=$1")},{name:"小程序 - 论坛帖子",webPattern:"^autohome://club/topicdetail\\?topicid=([\\d]+)&bbsid=([\\d]+)$",tmaPattern:"".concat(c,"objectid=$1&bbsid=$2")},{name:"小程序 - 论坛帖子",webPattern:"^autohome://club/topicdetail\\?topicid=([\\d]+)&bbsid=([\\d]+)&bbstype=([^/]+)$",tmaPattern:"".concat(c,"objectid=$1&bbsid=$2&bbstype=$3")},{name:"小程序 - 直播落地页",webPattern:"^https?://live.autohome.com.cn/live/([\\d]+)$",tmaPattern:"".concat(i,"objectid=$1")},{name:"小程序 - 直播落地页",webPattern:"^https?://live.m.autohome.com.cn/live/([\\d]+)$",tmaPattern:"".concat(i,"objectid=$1")},{name:"小程序 - 话题页",webPattern:"^https?://follow.m.autohome.com.cn/post/\\?pid=([\\d]+)&from=([^/]+)&isappinstalled=([\\d]+)$",tmaPattern:"".concat(p,"id=$1&from=$2&isappinstalled=$3")},{name:"小程序 - 口碑详情",webPattern:"^autohome://reputation/reputationdetail\\?([^/]+)$",tmaPattern:"".concat("/detailpackage/pages/koubei-detail/index?pageShowId=auto_factory_koubei_show&","$1")},{name:"小程序 - 游记",webPattern:"^autohome://travel/traveldetail\\?travelid=([\\d]+)$",tmaPattern:"".concat("/detailpackage/pages/travel-detail/index?pageShowId=auto_factory_youji_show&type=25&","objectid=$1")}],m=function(e){var a=e.split("?")[1],n=[];return a&&a.split("&").map((function(e){var t=e.split("=")[0],a=e.split("=")[1];n[t]=a})),t({linkUrl:e.split("?")[0]},n)},l=exports.handleLegalH5Url=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=["https://mf.autohome.com.cn/2454"];return!(!e||!t.includes(e))&&"/package/pages/h5/index/index?needlogin=1&url=".concat(encodeURIComponent(e))},s=(exports.getOriginShortPath=function(e){return"".concat(r,"objectid=").concat(e)},exports.getTopicPath=function(e){return"".concat(p,"id=").concat(e)},exports.handleTurntablePath=function(e){var t="".concat(a.default,"/fe/zt/roulette_activity/activity?").concat(e);return"/package/pages/h5/index/index?needlogin=1&url=".concat(encodeURIComponent(t))},exports.getActivityH5MiniPath=function(e){return!!e&&"/package/pages/h5/index/index?needlogin=1&url=".concat(encodeURIComponent(e))}),g=(exports.getContentCollectPath=function(e){return"/factory-package/pages/activity/content-collect/index?activityId=".concat(e)},exports.handleUrl2Path=function(e){if(!e)return!1;if(e=e.trim(),l(e))return l(e);if([m(e).linkUrl.indexOf("/fe/zt/roulette_activity/activity")>0,m(e).linkUrl.indexOf("/fv/activity/bigRichMan/home")>0,m(e).linkUrl.indexOf("/fv/activity/contCollect/home")>0].includes(!0))return s(e);var t="",a=new RegExp("^(http|https|autohome)://","i");return d.map((function(n){(!t||a.test(t))&&(t=e.replace(new RegExp(n.webPattern),n.tmaPattern))})),a.test(t)?(console.warn("转小程序路径失败！！！",t),!1):t});
},{isPage:false,isComponent:false,currentFile:'factory-package/utils/handleApiUrlToMini.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/utils/handleListItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.handleTopicItem=exports.handleLiveItem=exports.handleDynamicItem=exports.handleCarOwnerItem=exports.handleBackgroundItem=exports.handleBBSItem=exports.handle3gcItem=void 0,require("../../@babel/runtime/helpers/Arrayincludes");var e,t=(e=require("./util"))&&e.__esModule?e:{default:e},a=require("./ImageCommon.js"),o=require("./handleApiUrlToMini");exports.handle3gcItem=function(e){try{var r=e.author,n=e.title,i=e.type,m=e.imageList,l=e.comments,c=e.viewCount,u=e.publishTime,s=e.playTimes,d=e.jumpUrl,h=d.ios,g=d.h5,I=1===i,p=g?(0,o.handleUrl2Path)(g):h&&(0,o.handleUrl2Path)(h),v=m.map((function(e){return e=1===m.length||I?a.ImageCommon.ConvartImage(e,"686x386_c43_"):a.ImageCommon.ConvartImage(e,"226x170_c42_")}));return{isVideo:I,title:n,images:v,duration:I?s:0,bottomLeft:"".concat(r," ").concat(t.default.handlePublishTime(u)),realtimeData:{commentCount:l,viewCount:c},jumpUrl:p}}catch(t){console.error(t),console.log(e)}},exports.handleBackgroundItem=function(e){try{var r=e.title,n=e.images,i=e.author,m=e.contentType,l=e.publishDate,c=e.videoInfo,u=e.realtimeData,s=e.contentId,d=e.jumpUrl,h=[3,5,7,9].includes(m),g="/factory-package/pages/article-detail/index?objectid=".concat(s);if(h&&(g="/factory-package/pages/video-detail/index?objectid=".concat(s)),d&&d.h5.indexOf("/fastmessage/")>=0){var I=t.default.decryptLink(d.ios);g=(0,o.getOriginShortPath)(I.newsid)}var p=n.map((function(e){return e=1===n.length||h?a.ImageCommon.ConvartImage(e,"686x386_c43_"):a.ImageCommon.ConvartImage(e,"226x170_c42_")}));return{isVideo:h,objectid:s,title:r,images:p,duration:c?c.duration:0,bottomLeft:"".concat(i.userName," ").concat(t.default.handlePublishTime(l)),realtimeData:u,jumpUrl:g,_clickinfo:{objectID:s,seriesid:i.seriesId,brandUserId:e.factoryUserId,factoryID:e.factoryId,type:h?2:1}}}catch(t){console.error(t),console.log(e)}},exports.handleBBSItem=function(e){try{var r=e.images.map((function(e){return e.url})).map((function(t){return t=1===e.images.length?a.ImageCommon.ConvartImage(t,"686x386_c43_"):a.ImageCommon.ConvartImage(t,"226x170_c42_")}));return{isTopic:!0,objectid:e.topicId,author:{userImg:e.avatar,userName:e.memberName,publishTimeFormat:t.default.handlePublishTime(e.publishDate)},badgeName:e.badgeName,badgeIcon:e.badgeIcon,title:e.title,images:r,bottomLeft:e.bbsName,realtimeData:{commentCount:e.replyCount,viewCount:e.viewCount},jumpUrl:(0,o.handleUrl2Path)(e.appUrl)}}catch(t){console.error(t),console.log(e)}},exports.handleLiveItem=function(e){try{var r=e.authorName,n=e.avator,i=e.liveid,m=e.livetitle,l=e.livecover,c=e.livenickname,u=e.livestarttime,s=e.livestarttimeFmt,d=e.livevvcount,h=e.liveStatus,g=e.livepublishstatus,I=e.livepublishstatusDesc,p=e.jumpUrl,v=e.mUrl,f=e.reproduce,b=[l].map((function(e){return e=a.ImageCommon.ConvartImage(e,"686x386_c43_")}));return{isLive:!0,avator:n,livenickname:c,objectid:i,liveIsReproduce:1===f,bottomRight:"".concat(s,"准时开播"),liveStatus:g||h,liveStatusDesc:I,liveStartTime:t.default.dayjs(u).format("MM-DD HH:mm"),title:m,images:b,bottomLeft:"".concat(r||c," ").concat(t.default.handlePublishTime(u)),realtimeData:{viewCount:d},jumpUrl:(0,o.handleUrl2Path)(v||p.h5),_clickinfo:{objectID:i,type:3}}}catch(t){console.error(t),console.log(e)}},exports.handleCarOwnerItem=function(e){try{var r=e.title,n=e.images,i=e.author,m=e.extInfo,l=e.kouBeiInfo,c=e.realtimeData,u=e.videoInfo,s=e.publishDate,d=e.sourceContentId;if(u)return{isVideo:!0,title:r,objectid:d,images:n.map((function(e){return e=a.ImageCommon.ConvartImage(e,"686x386_c43_")})),duration:u.duration,bottomLeft:"车主营地 ".concat(t.default.handlePublishTime(s)),realtimeData:c,jumpUrl:(0,o.handleUrl2Path)(l.kouBeiDetailUrl)};var h="",g="";m&&(m.carOwnerInfo&&m.carOwnerInfo.seriesName&&(h="".concat(m.carOwnerInfo.seriesName,"车主")),m.carOwnerInfo&&m.carOwnerInfo.specName&&(g=m.carOwnerInfo.specName));var I=(m.coverInfos.map((function(e){return e.url}))||[]).map((function(e,t,o){return e=1===o.length?a.ImageCommon.ConvartImage(e,"686x386_c43_"):a.ImageCommon.ConvartImage(e,"226x170_c42_")}));return{author:{userImg:i.avatar,userName:i.userName,publishTimeFormat:h},isCarOwner:!0,objectid:d,title:r,extInfo:m,carOwnerSpecName:g,kouBeiInfoMedal:l?l.kouBeiMedal:"",badgeName:l?l.badgeName:"",badgeIcon:l?l.badgeIcon:"",images:I,bottomLeft:"车主营地",realtimeData:c,jumpUrl:(0,o.handleUrl2Path)(l.kouBeiDetailUrl)}}catch(t){console.error(t),console.log(e)}},exports.handleTopicItem=function(e){try{var r=e.authorImg,n=e.authorName,i=e.bizId,m=e.bizCreateTime,l=e.topicNames,c=e.title,u=e.likeCount,s=e.replyCount,d=e.multiImages,h=e.mUrl;return{isTopic:!0,objectid:i,title:c,images:(d||[]).map((function(e,t,o){return e=1===o.length?a.ImageCommon.ConvartImage(e,"686x386_c43_"):a.ImageCommon.ConvartImage(e,"226x170_c42_")})),author:{userImg:r,userName:n,publishTimeFormat:t.default.handlePublishTime(m)},bottomLeft:"".concat(l.length?l[0]:""),realtimeData:{commentCount:s,likeCount:u},jumpUrl:(0,o.handleUrl2Path)(h)}}catch(t){console.error(t),console.log(e)}},exports.handleDynamicItem=function(e){try{var r=e.userImg,n=e.userName,i=e.publishTime,m=e.cardtitle,l=e.bottomsource,c=e.commentCnt,u=e.likeCnt,s=e.imageUrlList,d=e.scheme,h=e.contentid,g=s.map((function(e){return e=1===s.length?a.ImageCommon.ConvartImage(e,"686x386_c43_"):a.ImageCommon.ConvartImage(e,"226x170_c42_")}));return{isTopic:!0,objectid:h,author:{userImg:r,userName:n,publishTimeFormat:t.default.handlePublishTime(i)},title:m,images:g,bottomLeft:l,realtimeData:{commentCount:c,likeCount:u},jumpUrl:(0,o.handleUrl2Path)(d)||(0,o.getTopicPath)(h)}}catch(t){console.error(t),console.log(e)}};
},{isPage:false,isComponent:false,currentFile:'factory-package/utils/handleListItem.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/utils/px2rpx.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=0;exports.default=function(t){return t*=1,e||(e=wx.getSystemInfoSync().windowWidth),Math.ceil(750/e*t)};
},{isPage:false,isComponent:false,currentFile:'factory-package/utils/px2rpx.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/utils/reqMethod.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e={stateDetection:!0,showPrompt:!0};exports.default=function(t){var r=t.params,o=void 0===r?{}:r,a=t.baseUrl,n=t.url;return o.t=o._timestamp||function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:60,r=parseInt((new Date).getTime()/1e3,10);return getApp().globalData.isDev?r:e?r-r%t:r}(t.cache,t.expireTime),t.url=/^http/.test(n)?n:a+n,function(e){return new Promise((function(t,r){var o=getApp().ReqRecord.setReqStart(e);wx.request({url:e.url,data:e.params,method:e.method,header:e.header,success:function(e){try{if(200!==e.statusCode)return wx.showToast({title:"网络错误",icon:"none",duration:2e3}),void r(e);var o="string"==typeof e.data?JSON.parse(e.data):e.data;return o.returncode?void r(o):void t(o)}catch(t){console.error(t),r(e)}},fail:function(e){wx.showToast({title:"请求失败",icon:"none",duration:2e3}),r(e)},complete:function(e){getApp().ReqRecord.setReqEnd(o,e)}})}))}(Object.assign({},e,t))};
},{isPage:false,isComponent:false,currentFile:'factory-package/utils/reqMethod.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/utils/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../@babel/runtime/helpers/objectSpread2"),r=(t=require("../../utils/dayjs"))&&t.__esModule?t:{default:t};function o(t){return null!=t&&"[object object]"==Object.prototype.toString.call(t).toLocaleLowerCase()&&Object.getPrototypeOf(t)==Object.prototype}function a(t){return"[object array]"===Object.prototype.toString.call(t).toLocaleLowerCase()}function n(t,e,r){for(var i in e)r&&(o(e[i])||a(e[i]))?(o(e[i])&&!o(t[i])&&(t[i]={}),a(e[i])&&!a(t[i])&&(t[i]=[]),n(t[i],e[i],r)):void 0!==e[i]&&(t[i]=e[i])}function i(t){var e,r=[].slice.call(arguments,1);return"boolean"==typeof t&&(e=t,t=r.shift()),r.forEach((function(r){n(t,r,e)})),t}module.exports=i({dayjs:r.default,extend:i,hideMobile:function(t){return t.replace(/^(\d{3})\d{4}(\d{4})$/,"$1****$2")},decryptLink:function(t){var r=t.split("?")[1],o=[];return r.split("&").map((function(t){var e=t.split("=")[0],r=t.split("=")[1];o[e]=r})),e({linkUrl:t.split("?")[0]},o)},viewCountFormat:function(t){return t=t<1e4?t:(t/1e4).toFixed(1)+"w"},setObj2UrlString:function(t){var e=[];for(var r in t){var o="".concat(r,"=").concat(t[r]);e.push(o)}return e=e.join("&")},handlePublishTime:function(t){if((0,r.default)().diff((0,r.default)(t),"minute")<1)return"刚刚";var e=(0,r.default)().diff((0,r.default)(t),"minute");if(e<60)return e+"分钟前";var o=(0,r.default)().diff((0,r.default)(t),"hour");if(o<24)return o+"小时前";var a=(0,r.default)().diff((0,r.default)(t),"day");return 1===a?"昨天":2===a?"前天":a<7?a+"天前":a<14?"1周前":a<21?"2周前":a<28?"3周前":a<35?"1个月前":(0,r.default)().year()===(0,r.default)(t).year()?(0,r.default)(t).format("MM.DD"):(0,r.default)(t).format("YYYY.MM.DD")},handlePriceSection:function(t,e){if((t*=1)===(e*=1))return(t/1e4).toFixed(2)+"万";var r="";if(t&&e){var o=(Math.floor(parseFloat(t))/1e4).toFixed(2),a=(Math.floor(parseFloat(e))/1e4).toFixed(2);r="".concat(o,"-").concat(a,"万")}return r||"暂无报价"}});
},{isPage:false,isComponent:false,currentFile:'factory-package/utils/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/wxParse/customTool.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.removeHtmlUnlawfulContent=exports.removeHTMLTag=exports.handleHtml2jsonResult=void 0,require("../../@babel/runtime/helpers/Arrayincludes");var e=["更多阅读","相关阅读","相关链接","相关文章链接","想了解更详细","想了解更多","延伸阅读","http://","https://","立刻参与","有奖调研","了解优惠详情"],t=["相关视频","更多精彩视频","立刻参与","了解优惠详情"],r=["参数配置对比"];function a(e){var t=[];return"text"==e.node?e.text:e.nodes?(e.nodes.forEach((function(e){return t.push(a(e))})),t.join("")):""}exports.removeHTMLTag=function(e){try{return e=(e=(e=e.replace(/<\/?[^>]*>/g,"")).replace(/[ | ]*\n/g,"\n")).replace(/ /gi,"")}catch(e){return""}},exports.removeHtmlUnlawfulContent=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,r=e.replace(/&nbsp;/gi," ");return 1===t&&(r=r.replace(/\[.*\]/,"")),r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=r.replace(/[\r]/g,"")).replace(/&#8226;/gi,"·")).replace(/&auml;/gi,"ä")).replace(/&#65380;/gi,"、")).replace(/&middot;/gi,"·")).replace(/((&gt;){1,2}(.+?)(&lt;){1,2}|&lt;|&gt;|&quot;|&ldquo;|&rdquo;|&mdash;)/gi,"")).replace(/<br>/gi,"")).replace(/<p><\/p>/gi,"")).replace(/<strong>/gi,"")).replace(/<\/strong>/gi,"")).replace(/<br \/>/gi,"")).replace(/<p \/>/gi,"")).replace(/<P/gi,"<p")).replace(/<\/P>/gi,"</p>")).replace(/<A/gi,"<a")).replace(/<\/a>/gi,"</a>")).replace(/<o:p><\/o:p>/gi,"")).replace(/<o:p>/gi,"")).replace(/<\/o:p>/gi,"")).replace(/<pre>/gi,"")).replace(/<\/pre>/gi,"")).replace(/https:=".*?"/gi,"")).replace(/false=".*?"/gi,"")).replace(/0=""/gi,"")).replace(/544px=""/gi,"")).replace(/<!--[\w\W\r\n]*?-->/gim,"")},exports.handleHtml2jsonResult=function(n,i,o){var s=0,l=n.imageUrls,c=n.images,d=n.nodes;return l=[],c=[],function n(d){d.forEach((function(p,g){if(p.userSelect=1===o,p.tag&&"div"===p.tag&&(p.attr&&p.attr["vote-id"]&&(p.tag="vote-box",p.id=p.attr["vote-id"]),p.attr&&p.attr["pk-id"]&&(p.tag="pk-box",p.id=p.attr["pk-id"])),p.tag&&"span"===p.tag&&(p.attr&&p.attr.videoid&&(p.tag="insert-video",p.videoid=p.attr.videoid,p.attr.cover&&(p.poster=p.attr.cover.replace("/160x90_0_autohomecar","/640x360_0_autohomecar").replace("/120x90_0_autohomecar","/640x360_0_autohomecar"))),p.nodes&&p.nodes.length&&"img"===p.nodes[0].tag&&(p.styleStr="display: block; width: 100%;"),p.nodes&&p.nodes.length&&p.nodes[0].attr&&p.nodes[0].attr.videoid&&(p.styleStr="display: block; width: 100%;")),p.tag&&"table"===p.tag&&p.nodes){var u="tbody"===p.nodes[0].tag&&p.nodes[0].nodes||p.nodes,h=!1;u.some((function(e){if(e.nodes&&e.nodes.some((function(e){if(e.attr&&(e.attr.rowspan||e.attr.ROWSPAN))return h=!0})),h)return!0})),h&&(p.isRichText=!0,p.tag="table-rowspan",p.name="table",p.attr.class="table-rowspan")}if(p.tag&&"p"===p.tag){if(f=a(p).replace(/(\n|　| )/gi,""),e.some((function(e){return f.indexOf(e)>=0&&f.indexOf(e)<=3}))||r.some((function(e){return f.indexOf(e)>=0}))){var m=g+1;d[m]&&"p"===d[m].tag&&d[m].tag}p.attr&&"center"===p.attr.align&&(p.classStr="customFlexCenter"),p.attr&&p.attr["data-paraid"]&&(p.paraid=p.attr["data-paraid"]),12===o&&(p.paraid=s||-1,s+=1)}var f;if(p.tag&&"a"===p.tag&&(function(e){var n=a(e).replace(/(\n|　| )/gi,"");return t.some((function(e){return n.indexOf(e)>=0&&n.indexOf(e)<=3}))||r.some((function(e){return n.indexOf(e)>=0}))}(p)&&p.nodes&&(p.nodes=""),p.nodes&&p.nodes.length&&"img"===p.nodes[0].tag&&(p.styleStr="display: block; width: 100%;"),[1194605,1195407,1233206].includes(i)&&(p.tag="link-a",p.styleStr="display: inline-block; color: #05f;",p.nodes&&"img"===p.nodes[0].tag&&(p.nodes[0].disPreivew=!0,p.styleStr="display: block; width: 100%;"))),p.tag&&"img"===p.tag&&(p.attr.src=p.attr["data-src"]||p.attr.src,p.attr&&0===p.attr.src.indexOf("//")&&(p.attr.src=p.attr.src.replace("//","https://")),201===o&&p.classStr&&"spic"===p.classStr?(p.tag="emoji",p.styleStr="display: inline-block; width: 34rpx; height: 34rpx; vertical-align: middle;"):(c.push(p),l.push(p.attr.src))),p.tag&&"hr"===p.tag&&p.attr&&p.attr.color&&(p.styleStr="width: 100%; height: 1rpx; background-color: ".concat(p.attr.color,";")),p.isRichText){(p.nodes||[]).forEach((function(e){e.isRichText=!0})),p.attrs=p.attr||{};try{Array.isArray(p.attrs.style)&&(p.attrs.style=p.attrs.style?p.attrs.style.join(""):"")}catch(e){}p.name=p.name?p.name:p.tag,p.name?p.type="node":(p.name="text",p.type="text"),"td"==p.name&&(p.attr.class="table-rowspan-td"),p.children=p.nodes||[],delete p.attr,delete p.nodes}p.nodes&&p.nodes.length>0&&n(p.nodes),p.isRichText&&p.children&&p.children.length>0&&n(p.children)}))}(d),{node:"article",imageUrls:l,images:c,nodes:d}};
},{isPage:false,isComponent:false,currentFile:'factory-package/wxParse/customTool.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/wxParse/html2json.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e={},t=require("./wxDiscode.js"),r=require("./htmlparser.js"),a=(o("area,base,basefont,br,col,frame,hr,img,input,link,meta,param,embed,command,keygen,source,track,wbr"),o("br,a,code,address,article,applet,aside,audio,blockquote,button,canvas,center,dd,del,dir,div,dl,dt,fieldset,figcaption,figure,footer,form,frameset,h1,h2,h3,h4,h5,h6,header,hgroup,hr,iframe,ins,isindex,li,map,menu,noframes,noscript,object,ol,output,p,pre,section,script,table,tbody,td,tfoot,th,thead,tr,ul,video")),s=o("abbr,acronym,applet,b,basefont,bdo,big,button,cite,del,dfn,em,font,i,iframe,img,input,ins,kbd,label,map,object,q,s,samp,script,select,small,span,strike,strong,sub,sup,textarea,tt,u,var"),n=o("colgroup,dd,dt,li,options,p,td,tfoot,th,thead,tr");o("checked,compact,declare,defer,disabled,ismap,multiple,nohref,noresize,noshade,nowrap,readonly,selected"),o("wxxxcode-style,script,style,view,scroll-view,block");function o(e){for(var t={},r=e.split(","),a=0;a<r.length;a++)t[r[a]]=!0;return t}function i(t){var r=[];if(0=="".length||!e)return(i={node:"text"}).text=t,s=[i];t=t.replace(/\[([^\[\]]+)\]/g,":$1:");for(var a=new RegExp("[:]"),s=t.split(a),n=0;n<s.length;n++){var o=s[n],i={};e[o]?(i.node="element",i.tag="emoji",i.text=e[o],i.baseSrc=""):(i.node="text",i.text=o),r.push(i)}return r}module.exports={html2json:function(e,o){e=function(e){return e.replace(/\r?\n+/g,"").replace(/<!--.*?-->/gi,"").replace(/\/\*.*?\*\//gi,"").replace(/[ ]+</gi,"<")}(e=function(e){return e.replace(/<\?xml.*\?>\n/,"").replace(/<.*!doctype.*\>\n/,"").replace(/<.*!DOCTYPE.*\>\n/,"")}(e)),e=t.strDiscode(e);var l=[],d={node:o,nodes:[],images:[],imageUrls:[]},c=0;return r(e,{start:function(e,r,i){var p,u={node:"element",tag:e};0===l.length?(u.index=c.toString(),c+=1):(void 0===(p=l[0]).nodes&&(p.nodes=[]),u.index=p.index+"."+p.nodes.length);if(a[e]?u.tagType="block":s[e]?u.tagType="inline":n[e]&&(u.tagType="closeSelf"),0!==r.length&&(u.attr=r.reduce((function(e,t){var r=t.name,a=t.value;return"class"==r&&(u.classStr=a),"style"==r&&(u.styleStr=a),a.match(/ /)&&(a=a.split(" ")),e[r]?Array.isArray(e[r])?e[r].push(a):e[r]=[e[r],a]:e[r]=a,e}),{})),"img"===u.tag){u.imgIndex=d.images.length;var g=u.attr.src;""==g[0]&&g.splice(0,1),g=t.urlToHttpUrl(g,"https"),u.attr.src=g,u.from=o,d.images.push(u),d.imageUrls.push(g)}if("font"===u.tag){var m=["x-small","small","medium","large","x-large","xx-large","-webkit-xxx-large"],f={color:"color",face:"font-family",size:"font-size"};for(var h in u.attr&&u.attr.style||(u.attr=u.attr||{},u.attr.style=[]),u.styleStr||(u.styleStr=""),f)if(u.attr[h]){var x="size"===h?m[u.attr[h]-1]:u.attr[h];u.attr.style.push(f[h]),u.attr.style.push(x),u.styleStr+=f[h]+": "+x+";"}}("source"===u.tag&&(d.source=u.attr.src),i)?(void 0===(p=l[0]||d).nodes&&(p.nodes=[]),p.nodes.push(u)):l.unshift(u)},end:function(e){var t=l.shift();if(t.tag!==e&&console.error("invalid state: mismatch end tag"),"video"===t.tag&&d.source&&(t.attr.src=d.source,delete d.source),0===l.length)d.nodes.push(t);else{var r=l[0];void 0===r.nodes&&(r.nodes=[]),r.nodes.push(t)}},chars:function(e){var t={node:"text",text:e,textArray:i(e)};if(0===l.length)t.index=c.toString(),c+=1,d.nodes.push(t);else{var r=l[0];void 0===r.nodes&&(r.nodes=[]),t.index=r.index+"."+r.nodes.length,r.nodes.push(t)}},comment:function(e){}}),d}};
},{isPage:false,isComponent:false,currentFile:'factory-package/wxParse/html2json.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/wxParse/htmlparser.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=/^<([-A-Za-z0-9_]+)((?:\s+[a-zA-Z_:][-a-zA-Z0-9_:.]*(?:\s*=\s*(?:(?:"[^"]*")|(?:'[^']*')|[^>\s]+))?)*)\s*(\/?)>/,t=/^<\/([-A-Za-z0-9_]+)[^>]*>/,r=/([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:(?:"((?:\\.|[^"])*)")|(?:'((?:\\.|[^'])*)')|([^>\s]+)))?/g,s=c("area,base,basefont,br,col,frame,hr,img,input,link,meta,param,embed,command,keygen,source,track,wbr"),a=c("a,address,code,article,applet,aside,audio,blockquote,button,canvas,center,dd,del,dir,div,dl,dt,fieldset,figcaption,figure,footer,form,frameset,h1,h2,h3,h4,h5,h6,header,hgroup,hr,iframe,ins,isindex,li,map,menu,noframes,noscript,object,ol,output,p,pre,section,script,table,tbody,td,tfoot,th,thead,tr,ul,video"),n=c("abbr,acronym,applet,b,basefont,bdo,big,br,button,cite,del,dfn,em,font,i,iframe,img,input,ins,kbd,label,map,object,q,s,samp,script,select,small,span,strike,strong,sub,sup,textarea,tt,u,var"),i=c("colgroup,dd,dt,li,options,p,td,tfoot,th,thead,tr"),o=c("checked,compact,declare,defer,disabled,ismap,multiple,nohref,noresize,noshade,nowrap,readonly,selected"),l=c("wxxxcode-style,script,style,view,scroll-view,block");function c(e){for(var t={},r=e.split(","),s=0;s<r.length;s++)t[r[s]]=!0;return t}module.exports=function(c,d){var f,p,u,h=[],b=c;for(h.last=function(){return this[this.length-1]};c;){if(p=!0,h.last()&&l[h.last()])c=c.replace(new RegExp("([\\s\\S]*?)</"+h.last()+"[^>]*>"),(function(e,t){return t=t.replace(/<!--([\s\S]*?)-->|<!\[CDATA\[([\s\S]*?)]]>/g,"$1$2"),d.chars&&d.chars(t),""})),v("",h.last());else if(0==c.indexOf("\x3c!--")?(f=c.indexOf("--\x3e"))>=0&&(d.comment&&d.comment(c.substring(4,f)),c=c.substring(f+3),p=!1):0==c.indexOf("</")?(u=c.match(t))&&(c=c.substring(u[0].length),u[0].replace(t,v),p=!1):0==c.indexOf("<")&&(u=c.match(e))&&(c=c.substring(u[0].length),u[0].replace(e,g),p=!1),p){f=c.indexOf("<");for(var m="";0===f;)m+="<",f=(c=c.substring(1)).indexOf("<");m+=f<0?c:c.substring(0,f),c=f<0?"":c.substring(f),d.chars&&d.chars(m)}if(c==b)throw"Parse Error: "+c;b=c}function g(e,t,l,c){if(t=t.toLowerCase(),a[t])for(;h.last()&&n[h.last()];)v("",h.last());if(i[t]&&h.last()==t&&v("",t),(c=s[t]||!!c)||h.push(t),d.start){var f=[];l.replace(r,(function(e,t){var r=arguments[2]?arguments[2]:arguments[3]?arguments[3]:arguments[4]?arguments[4]:o[t]?t:"";f.push({name:t,value:r,escaped:r.replace(/(^|[^\\])"/g,'$1\\"')})})),d.start&&d.start(t,f,c)}}function v(e,t){if(t){t=t.toLowerCase();for(r=h.length-1;r>=0&&h[r]!=t;r--);}else var r=0;if(r>=0){for(var s=h.length-1;s>=r;s--)d.end&&d.end(h[s]);h.length=r}}v()};
},{isPage:false,isComponent:false,currentFile:'factory-package/wxParse/htmlparser.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/wxParse/showdown.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/typeof");function r(e){var r={omitExtraWLInCodeBlocks:{defaultValue:!1,describe:"Omit the default extra whiteline added to code blocks",type:"boolean"},noHeaderId:{defaultValue:!1,describe:"Turn on/off generated header id",type:"boolean"},prefixHeaderId:{defaultValue:!1,describe:"Specify a prefix to generated header ids",type:"string"},headerLevelStart:{defaultValue:!1,describe:"The header blocks level start",type:"integer"},parseImgDimensions:{defaultValue:!1,describe:"Turn on/off image dimension parsing",type:"boolean"},simplifiedAutoLink:{defaultValue:!1,describe:"Turn on/off GFM autolink style",type:"boolean"},literalMidWordUnderscores:{defaultValue:!1,describe:"Parse midword underscores as literal underscores",type:"boolean"},strikethrough:{defaultValue:!1,describe:"Turn on/off strikethrough support",type:"boolean"},tables:{defaultValue:!1,describe:"Turn on/off tables support",type:"boolean"},tablesHeaderId:{defaultValue:!1,describe:"Add an id to table headers",type:"boolean"},ghCodeBlocks:{defaultValue:!0,describe:"Turn on/off GFM fenced code blocks support",type:"boolean"},tasklists:{defaultValue:!1,describe:"Turn on/off GFM tasklist support",type:"boolean"},smoothLivePreview:{defaultValue:!1,describe:"Prevents weird effects in live previews due to incomplete input",type:"boolean"},smartIndentationFix:{defaultValue:!1,description:"Tries to smartly fix identation in es6 strings",type:"boolean"}};if(!1===e)return JSON.parse(JSON.stringify(r));var t={};for(var n in r)r.hasOwnProperty(n)&&(t[n]=r[n].defaultValue);return t}var t={},n={},s={},a=r(!0),o={github:{omitExtraWLInCodeBlocks:!0,prefixHeaderId:"user-content-",simplifiedAutoLink:!0,literalMidWordUnderscores:!0,strikethrough:!0,tables:!0,tablesHeaderId:!0,ghCodeBlocks:!0,tasklists:!0},vanilla:r(!0)};function i(r,n){var s=n?"Error in "+n+" extension->":"Error in unnamed extension",a={valid:!0,error:""};t.helper.isArray(r)||(r=[r]);for(var o=0;o<r.length;++o){var i=s+" sub-extension "+o+": ",l=r[o];if("object"!==e(l))return a.valid=!1,a.error=i+"must be an object, but "+e(l)+" given",a;if(!t.helper.isString(l.type))return a.valid=!1,a.error=i+'property "type" must be a string, but '+e(l.type)+" given",a;var c=l.type=l.type.toLowerCase();if("language"===c&&(c=l.type="lang"),"html"===c&&(c=l.type="output"),"lang"!==c&&"output"!==c&&"listener"!==c)return a.valid=!1,a.error=i+"type "+c+' is not recognized. Valid values: "lang/language", "output/html" or "listener"',a;if("listener"===c){if(t.helper.isUndefined(l.listeners))return a.valid=!1,a.error=i+'. Extensions of type "listener" must have a property called "listeners"',a}else if(t.helper.isUndefined(l.filter)&&t.helper.isUndefined(l.regex))return a.valid=!1,a.error=i+c+' extensions must define either a "regex" property or a "filter" method',a;if(l.listeners){if("object"!==e(l.listeners))return a.valid=!1,a.error=i+'"listeners" property must be an object but '+e(l.listeners)+" given",a;for(var u in l.listeners)if(l.listeners.hasOwnProperty(u)&&"function"!=typeof l.listeners[u])return a.valid=!1,a.error=i+'"listeners" property must be an hash of [event name]: [callback]. listeners.'+u+" must be a function but "+e(l.listeners[u])+" given",a}if(l.filter){if("function"!=typeof l.filter)return a.valid=!1,a.error=i+'"filter" must be a function, but '+e(l.filter)+" given",a}else if(l.regex){if(t.helper.isString(l.regex)&&(l.regex=new RegExp(l.regex,"g")),!l.regex instanceof RegExp)return a.valid=!1,a.error=i+'"regex" property must either be a string or a RegExp object, but '+e(l.regex)+" given",a;if(t.helper.isUndefined(l.replace))return a.valid=!1,a.error=i+'"regex" extensions must implement a replace string or function',a}}return a}function l(e,r){return"~E"+r.charCodeAt(0)+"E"}t.helper={},t.extensions={},t.setOption=function(e,r){return a[e]=r,this},t.getOption=function(e){return a[e]},t.getOptions=function(){return a},t.resetOptions=function(){a=r(!0)},t.setFlavor=function(e){if(o.hasOwnProperty(e)){var r=o[e];for(var t in r)r.hasOwnProperty(t)&&(a[t]=r[t])}},t.getDefaultOptions=function(e){return r(e)},t.subParser=function(e,r){if(t.helper.isString(e)){if(void 0===r){if(n.hasOwnProperty(e))return n[e];throw Error("SubParser named "+e+" not registered!")}n[e]=r}},t.extension=function(e,r){if(!t.helper.isString(e))throw Error("Extension 'name' must be a string");if(e=t.helper.stdExtName(e),t.helper.isUndefined(r)){if(!s.hasOwnProperty(e))throw Error("Extension named "+e+" is not registered!");return s[e]}"function"==typeof r&&(r=r()),t.helper.isArray(r)||(r=[r]);var n=i(r,e);if(!n.valid)throw Error(n.error);s[e]=r},t.getAllExtensions=function(){return s},t.removeExtension=function(e){delete s[e]},t.resetExtensions=function(){s={}},t.validateExtension=function(e){var r=i(e,null);return!!r.valid||(console.warn(r.error),!1)},t.hasOwnProperty("helper")||(t.helper={}),t.helper.isString=function(e){return"string"==typeof e||e instanceof String},t.helper.isFunction=function(e){return e&&"[object Function]"==={}.toString.call(e)},t.helper.forEach=function(e,r){if("function"==typeof e.forEach)e.forEach(r);else for(var t=0;t<e.length;t++)r(e[t],t,e)},t.helper.isArray=function(e){return e.constructor===Array},t.helper.isUndefined=function(e){return void 0===e},t.helper.stdExtName=function(e){return e.replace(/[_-]||\s/g,"").toLowerCase()},t.helper.escapeCharactersCallback=l,t.helper.escapeCharacters=function(e,r,t){var n="(["+r.replace(/([\[\]\\])/g,"\\$1")+"])";t&&(n="\\\\"+n);var s=new RegExp(n,"g");return e=e.replace(s,l)};var c=function(e,r,t,n){var s,a,o,i,l,c=n||"",u=c.indexOf("g")>-1,p=new RegExp(r+"|"+t,"g"+c.replace(/g/g,"")),h=new RegExp(r,c.replace(/g/g,"")),d=[];do{for(s=0;o=p.exec(e);)if(h.test(o[0]))s++||(i=(a=p.lastIndex)-o[0].length);else if(s&&!--s){l=o.index+o[0].length;var f={left:{start:i,end:a},match:{start:a,end:o.index},right:{start:o.index,end:l},wholeMatch:{start:i,end:l}};if(d.push(f),!u)return d}}while(s&&(p.lastIndex=a));return d};t.helper.matchRecursiveRegExp=function(e,r,t,n){for(var s=c(e,r,t,n),a=[],o=0;o<s.length;++o)a.push([e.slice(s[o].wholeMatch.start,s[o].wholeMatch.end),e.slice(s[o].match.start,s[o].match.end),e.slice(s[o].left.start,s[o].left.end),e.slice(s[o].right.start,s[o].right.end)]);return a},t.helper.replaceRecursiveRegExp=function(e,r,n,s,a){if(!t.helper.isFunction(r)){var o=r;r=function(){return o}}var i=c(e,n,s,a),l=e,u=i.length;if(u>0){var p=[];0!==i[0].wholeMatch.start&&p.push(e.slice(0,i[0].wholeMatch.start));for(var h=0;h<u;++h)p.push(r(e.slice(i[h].wholeMatch.start,i[h].wholeMatch.end),e.slice(i[h].match.start,i[h].match.end),e.slice(i[h].left.start,i[h].left.end),e.slice(i[h].right.start,i[h].right.end))),h<u-1&&p.push(e.slice(i[h].wholeMatch.end,i[h+1].wholeMatch.start));i[u-1].wholeMatch.end<e.length&&p.push(e.slice(i[u-1].wholeMatch.end)),l=p.join("")}return l},t.helper.isUndefined(console)&&(console={warn:function(e){alert(e)},log:function(e){alert(e)},error:function(e){throw e}}),t.Converter=function(r){var n={},l=[],c=[],u={};function p(e,r){if(r=r||null,t.helper.isString(e)){if(r=e=t.helper.stdExtName(e),t.extensions[e])return console.warn("DEPRECATION WARNING: "+e+" is an old extension that uses a deprecated loading method.Please inform the developer that the extension should be updated!"),void function(e,r){"function"==typeof e&&(e=e(new t.Converter));t.helper.isArray(e)||(e=[e]);var n=i(e,r);if(!n.valid)throw Error(n.error);for(var s=0;s<e.length;++s)switch(e[s].type){case"lang":l.push(e[s]);break;case"output":c.push(e[s]);break;default:throw Error("Extension loader error: Type unrecognized!!!")}}(t.extensions[e],e);if(t.helper.isUndefined(s[e]))throw Error('Extension "'+e+'" could not be loaded. It was either not found or is not a valid extension.');e=s[e]}"function"==typeof e&&(e=e()),t.helper.isArray(e)||(e=[e]);var n=i(e,r);if(!n.valid)throw Error(n.error);for(var a=0;a<e.length;++a){switch(e[a].type){case"lang":l.push(e[a]);break;case"output":c.push(e[a])}if(e[a].hasOwnProperty(u))for(var o in e[a].listeners)e[a].listeners.hasOwnProperty(o)&&h(o,e[a].listeners[o])}}function h(r,n){if(!t.helper.isString(r))throw Error("Invalid argument in converter.listen() method: name must be a string, but "+e(r)+" given");if("function"!=typeof n)throw Error("Invalid argument in converter.listen() method: callback must be a function, but "+e(n)+" given");u.hasOwnProperty(r)||(u[r]=[]),u[r].push(n)}!function(){for(var s in r=r||{},a)a.hasOwnProperty(s)&&(n[s]=a[s]);if("object"!==e(r))throw Error("Converter expects the passed parameter to be an object, but "+e(r)+" was passed instead.");for(var o in r)r.hasOwnProperty(o)&&(n[o]=r[o]);n.extensions&&t.helper.forEach(n.extensions,p)}(),this._dispatch=function(e,r,t,n){if(u.hasOwnProperty(e))for(var s=0;s<u[e].length;++s){var a=u[e][s](e,r,this,t,n);a&&void 0!==a&&(r=a)}return r},this.listen=function(e,r){return h(e,r),this},this.makeHtml=function(e){if(!e)return e;var r={gHtmlBlocks:[],gHtmlMdBlocks:[],gHtmlSpans:[],gUrls:{},gTitles:{},gDimensions:{},gListLevel:0,hashLinkCounts:{},langExtensions:l,outputModifiers:c,converter:this,ghCodeBlocks:[]};return e=(e=(e=(e=e.replace(/~/g,"~T")).replace(/\$/g,"~D")).replace(/\r\n/g,"\n")).replace(/\r/g,"\n"),n.smartIndentationFix&&(e=function(e){var r=e.match(/^\s*/)[0].length,t=new RegExp("^\\s{0,"+r+"}","gm");return e.replace(t,"")}(e)),e=e,e=t.subParser("detab")(e,n,r),e=t.subParser("stripBlankLines")(e,n,r),t.helper.forEach(l,(function(s){e=t.subParser("runExtension")(s,e,n,r)})),e=t.subParser("hashPreCodeTags")(e,n,r),e=t.subParser("githubCodeBlocks")(e,n,r),e=t.subParser("hashHTMLBlocks")(e,n,r),e=t.subParser("hashHTMLSpans")(e,n,r),e=t.subParser("stripLinkDefinitions")(e,n,r),e=t.subParser("blockGamut")(e,n,r),e=t.subParser("unhashHTMLSpans")(e,n,r),e=(e=(e=t.subParser("unescapeSpecialChars")(e,n,r)).replace(/~D/g,"$$")).replace(/~T/g,"~"),t.helper.forEach(c,(function(s){e=t.subParser("runExtension")(s,e,n,r)})),e},this.setOption=function(e,r){n[e]=r},this.getOption=function(e){return n[e]},this.getOptions=function(){return n},this.addExtension=function(e,r){p(e,r=r||null)},this.useExtension=function(e){p(e)},this.setFlavor=function(e){if(o.hasOwnProperty(e)){var r=o[e];for(var t in r)r.hasOwnProperty(t)&&(n[t]=r[t])}},this.removeExtension=function(e){t.helper.isArray(e)||(e=[e]);for(var r=0;r<e.length;++r){for(var n=e[r],s=0;s<l.length;++s)l[s]===n&&l[s].splice(s,1);for(;0<c.length;++s)c[0]===n&&c[0].splice(s,1)}},this.getAllExtensions=function(){return{language:l,output:c}}},t.subParser("anchors",(function(e,r,n){var s=function(e,r,s,a,o,i,l,c){t.helper.isUndefined(c)&&(c=""),e=r;var u=s,p=a.toLowerCase(),h=o,d=c;if(!h)if(p||(p=u.toLowerCase().replace(/ ?\n/g," ")),h="#"+p,t.helper.isUndefined(n.gUrls[p])){if(!(e.search(/\(\s*\)$/m)>-1))return e;h=""}else h=n.gUrls[p],t.helper.isUndefined(n.gTitles[p])||(d=n.gTitles[p]);var f='<a href="'+(h=t.helper.escapeCharacters(h,"*_",!1))+'"';return""!==d&&null!==d&&(d=d.replace(/"/g,"&quot;"),f+=' title="'+(d=t.helper.escapeCharacters(d,"*_",!1))+'"'),f+=">"+u+"</a>"};return e=(e=(e=(e=n.converter._dispatch("anchors.before",e,r,n)).replace(/(\[((?:\[[^\]]*]|[^\[\]])*)][ ]?(?:\n[ ]*)?\[(.*?)])()()()()/g,s)).replace(/(\[((?:\[[^\]]*]|[^\[\]])*)]\([ \t]*()<?(.*?(?:\(.*?\).*?)?)>?[ \t]*((['"])(.*?)\6[ \t]*)?\))/g,s)).replace(/(\[([^\[\]]+)])()()()()()/g,s),e=n.converter._dispatch("anchors.after",e,r,n)})),t.subParser("autoLinks",(function(e,r,n){function s(e,r){var t=r;return/^www\./i.test(r)&&(r=r.replace(/^www\./i,"http://www.")),'<a href="'+r+'">'+t+"</a>"}function a(e,r){var n=t.subParser("unescapeSpecialChars")(r);return t.subParser("encodeEmailAddress")(n)}return e=(e=(e=n.converter._dispatch("autoLinks.before",e,r,n)).replace(/<(((https?|ftp|dict):\/\/|www\.)[^'">\s]+)>/gi,s)).replace(/<(?:mailto:)?([-.\w]+@[-a-z0-9]+(\.[-a-z0-9]+)*\.[a-z]+)>/gi,a),r.simplifiedAutoLink&&(e=(e=e.replace(/\b(((https?|ftp|dict):\/\/|www\.)[^'">\s]+\.[^'">\s]+)(?=\s|$)(?!["<>])/gi,s)).replace(/(?:^|[ \n\t])([A-Za-z0-9!#$%&'*+-/=?^_`\{|}~\.]+@[-a-z0-9]+(\.[-a-z0-9]+)*\.[a-z]+)(?:$|[ \n\t])/gi,a)),e=n.converter._dispatch("autoLinks.after",e,r,n)})),t.subParser("blockGamut",(function(e,r,n){e=n.converter._dispatch("blockGamut.before",e,r,n),e=t.subParser("blockQuotes")(e,r,n),e=t.subParser("headers")(e,r,n);var s=t.subParser("hashBlock")("<hr />",r,n);return e=(e=(e=e.replace(/^[ ]{0,2}([ ]?\*[ ]?){3,}[ \t]*$/gm,s)).replace(/^[ ]{0,2}([ ]?\-[ ]?){3,}[ \t]*$/gm,s)).replace(/^[ ]{0,2}([ ]?_[ ]?){3,}[ \t]*$/gm,s),e=t.subParser("lists")(e,r,n),e=t.subParser("codeBlocks")(e,r,n),e=t.subParser("tables")(e,r,n),e=t.subParser("hashHTMLBlocks")(e,r,n),e=t.subParser("paragraphs")(e,r,n),e=n.converter._dispatch("blockGamut.after",e,r,n)})),t.subParser("blockQuotes",(function(e,r,n){return e=(e=n.converter._dispatch("blockQuotes.before",e,r,n)).replace(/((^[ \t]{0,3}>[ \t]?.+\n(.+\n)*\n*)+)/gm,(function(e,s){var a=s;return a=(a=(a=a.replace(/^[ \t]*>[ \t]?/gm,"~0")).replace(/~0/g,"")).replace(/^[ \t]+$/gm,""),a=t.subParser("githubCodeBlocks")(a,r,n),a=(a=(a=t.subParser("blockGamut")(a,r,n)).replace(/(^|\n)/g,"$1  ")).replace(/(\s*<pre>[^\r]+?<\/pre>)/gm,(function(e,r){var t=r;return t=(t=t.replace(/^  /gm,"~0")).replace(/~0/g,"")})),t.subParser("hashBlock")("<blockquote>\n"+a+"\n</blockquote>",r,n)})),e=n.converter._dispatch("blockQuotes.after",e,r,n)})),t.subParser("codeBlocks",(function(e,r,n){e=n.converter._dispatch("codeBlocks.before",e,r,n);return e=(e=(e+="~0").replace(/(?:\n\n|^)((?:(?:[ ]{4}|\t).*\n+)+)(\n*[ ]{0,3}[^ \t\n]|(?=~0))/g,(function(e,s,a){var o=s,i=a,l="\n";return o=t.subParser("outdent")(o),o=t.subParser("encodeCode")(o),o=(o=(o=t.subParser("detab")(o)).replace(/^\n+/g,"")).replace(/\n+$/g,""),r.omitExtraWLInCodeBlocks&&(l=""),o="<pre><code>"+o+l+"</code></pre>",t.subParser("hashBlock")(o,r,n)+i}))).replace(/~0/,""),e=n.converter._dispatch("codeBlocks.after",e,r,n)})),t.subParser("codeSpans",(function(e,r,n){return void 0===(e=n.converter._dispatch("codeSpans.before",e,r,n))&&(e=""),e=e.replace(/(^|[^\\])(`+)([^\r]*?[^`])\2(?!`)/gm,(function(e,r,n,s){var a=s;return a=(a=a.replace(/^([ \t]*)/g,"")).replace(/[ \t]*$/g,""),r+"<code>"+(a=t.subParser("encodeCode")(a))+"</code>"})),e=n.converter._dispatch("codeSpans.after",e,r,n)})),t.subParser("detab",(function(e){return e=(e=(e=(e=(e=e.replace(/\t(?=\t)/g,"    ")).replace(/\t/g,"~A~B")).replace(/~B(.+?)~A/g,(function(e,r){for(var t=r,n=4-t.length%4,s=0;s<n;s++)t+=" ";return t}))).replace(/~A/g,"    ")).replace(/~B/g,"")})),t.subParser("encodeAmpsAndAngles",(function(e){return e=(e=e.replace(/&(?!#?[xX]?(?:[0-9a-fA-F]+|\w+);)/g,"&amp;")).replace(/<(?![a-z\/?\$!])/gi,"&lt;")})),t.subParser("encodeBackslashEscapes",(function(e){return e=(e=e.replace(/\\(\\)/g,t.helper.escapeCharactersCallback)).replace(/\\([`*_{}\[\]()>#+-.!])/g,t.helper.escapeCharactersCallback)})),t.subParser("encodeCode",(function(e){return e=(e=(e=e.replace(/&/g,"&amp;")).replace(/</g,"&lt;")).replace(/>/g,"&gt;"),e=t.helper.escapeCharacters(e,"*_{}[]\\",!1)})),t.subParser("encodeEmailAddress",(function(e){var r=[function(e){return"&#"+e.charCodeAt(0)+";"},function(e){return"&#x"+e.charCodeAt(0).toString(16)+";"},function(e){return e}];return e=(e='<a href="'+(e=(e="mailto:"+e).replace(/./g,(function(e){if("@"===e)e=r[Math.floor(2*Math.random())](e);else if(":"!==e){var t=Math.random();e=t>.9?r[2](e):t>.45?r[1](e):r[0](e)}return e})))+'">'+e+"</a>").replace(/">.+:/g,'">')})),t.subParser("escapeSpecialCharsWithinTagAttributes",(function(e){return e=e.replace(/(<[a-z\/!$]("[^"]*"|'[^']*'|[^'">])*>|<!(--.*?--\s*)+>)/gi,(function(e){var r=e.replace(/(.)<\/?code>(?=.)/g,"$1`");return r=t.helper.escapeCharacters(r,"\\`*_",!1)}))})),t.subParser("githubCodeBlocks",(function(e,r,n){return r.ghCodeBlocks?(e=n.converter._dispatch("githubCodeBlocks.before",e,r,n),e=(e=(e+="~0").replace(/(?:^|\n)```(.*)\n([\s\S]*?)\n```/g,(function(e,s,a){var o=r.omitExtraWLInCodeBlocks?"":"\n";return a=t.subParser("encodeCode")(a),a="<pre><code"+(s?' class="'+s+" language-"+s+'"':"")+">"+(a=(a=(a=t.subParser("detab")(a)).replace(/^\n+/g,"")).replace(/\n+$/g,""))+o+"</code></pre>",a=t.subParser("hashBlock")(a,r,n),"\n\n~G"+(n.ghCodeBlocks.push({text:e,codeblock:a})-1)+"G\n\n"}))).replace(/~0/,""),n.converter._dispatch("githubCodeBlocks.after",e,r,n)):e})),t.subParser("hashBlock",(function(e,r,t){return e=e.replace(/(^\n+|\n+$)/g,""),"\n\n~K"+(t.gHtmlBlocks.push(e)-1)+"K\n\n"})),t.subParser("hashElement",(function(e,r,t){return function(e,r){var n=r;return n=(n=(n=n.replace(/\n\n/g,"\n")).replace(/^\n/,"")).replace(/\n+$/g,""),n="\n\n~K"+(t.gHtmlBlocks.push(n)-1)+"K\n\n"}})),t.subParser("hashHTMLBlocks",(function(e,r,n){for(var s=["pre","div","h1","h2","h3","h4","h5","h6","blockquote","table","dl","ol","ul","script","noscript","form","fieldset","iframe","math","style","section","header","footer","nav","article","aside","address","audio","canvas","figure","hgroup","output","video","p"],a=function(e,r,t,s){var a=e;return-1!==t.search(/\bmarkdown\b/)&&(a=t+n.converter.makeHtml(r)+s),"\n\n~K"+(n.gHtmlBlocks.push(a)-1)+"K\n\n"},o=0;o<s.length;++o)e=t.helper.replaceRecursiveRegExp(e,a,"^(?: |\\t){0,3}<"+s[o]+"\\b[^>]*>","</"+s[o]+">","gim");return e=(e=(e=e.replace(/(\n[ ]{0,3}(<(hr)\b([^<>])*?\/?>)[ \t]*(?=\n{2,}))/g,t.subParser("hashElement")(e,r,n))).replace(/(<!--[\s\S]*?-->)/g,t.subParser("hashElement")(e,r,n))).replace(/(?:\n\n)([ ]{0,3}(?:<([?%])[^\r]*?\2>)[ \t]*(?=\n{2,}))/g,t.subParser("hashElement")(e,r,n))})),t.subParser("hashHTMLSpans",(function(e,r,n){for(var s=t.helper.matchRecursiveRegExp(e,"<code\\b[^>]*>","</code>","gi"),a=0;a<s.length;++a)e=e.replace(s[a][0],"~L"+(n.gHtmlSpans.push(s[a][0])-1)+"L");return e})),t.subParser("unhashHTMLSpans",(function(e,r,t){for(var n=0;n<t.gHtmlSpans.length;++n)e=e.replace("~L"+n+"L",t.gHtmlSpans[n]);return e})),t.subParser("hashPreCodeTags",(function(e,r,n){return e=t.helper.replaceRecursiveRegExp(e,(function(e,r,s,a){var o=s+t.subParser("encodeCode")(r)+a;return"\n\n~G"+(n.ghCodeBlocks.push({text:e,codeblock:o})-1)+"G\n\n"}),"^(?: |\\t){0,3}<pre\\b[^>]*>\\s*<code\\b[^>]*>","^(?: |\\t){0,3}</code>\\s*</pre>","gim")})),t.subParser("headers",(function(e,r,n){e=n.converter._dispatch("headers.before",e,r,n);var s=r.prefixHeaderId,a=isNaN(parseInt(r.headerLevelStart))?1:parseInt(r.headerLevelStart),o=r.smoothLivePreview?/^(.+)[ \t]*\n={2,}[ \t]*\n+/gm:/^(.+)[ \t]*\n=+[ \t]*\n+/gm,i=r.smoothLivePreview?/^(.+)[ \t]*\n-{2,}[ \t]*\n+/gm:/^(.+)[ \t]*\n-+[ \t]*\n+/gm;function l(e){var r,a=e.replace(/[^\w]/g,"").toLowerCase();return n.hashLinkCounts[a]?r=a+"-"+n.hashLinkCounts[a]++:(r=a,n.hashLinkCounts[a]=1),!0===s&&(s="section"),t.helper.isString(s)?s+r:r}return e=(e=(e=e.replace(o,(function(e,s){var o=t.subParser("spanGamut")(s,r,n),i=r.noHeaderId?"":' id="'+l(s)+'"',c="<h"+a+i+">"+o+"</h"+a+">";return t.subParser("hashBlock")(c,r,n)}))).replace(i,(function(e,s){var o=t.subParser("spanGamut")(s,r,n),i=r.noHeaderId?"":' id="'+l(s)+'"',c=a+1,u="<h"+c+i+">"+o+"</h"+c+">";return t.subParser("hashBlock")(u,r,n)}))).replace(/^(#{1,6})[ \t]*(.+?)[ \t]*#*\n+/gm,(function(e,s,o){var i=t.subParser("spanGamut")(o,r,n),c=r.noHeaderId?"":' id="'+l(o)+'"',u=a-1+s.length,p="<h"+u+c+">"+i+"</h"+u+">";return t.subParser("hashBlock")(p,r,n)})),e=n.converter._dispatch("headers.after",e,r,n)})),t.subParser("images",(function(e,r,n){function s(e,r,s,a,o,i,l,c){var u=n.gUrls,p=n.gTitles,h=n.gDimensions;if(s=s.toLowerCase(),c||(c=""),""===a||null===a){if(""!==s&&null!==s||(s=r.toLowerCase().replace(/ ?\n/g," ")),a="#"+s,t.helper.isUndefined(u[s]))return e;a=u[s],t.helper.isUndefined(p[s])||(c=p[s]),t.helper.isUndefined(h[s])||(o=h[s].width,i=h[s].height)}r=r.replace(/"/g,"&quot;"),r=t.helper.escapeCharacters(r,"*_",!1);var d='<img src="'+(a=t.helper.escapeCharacters(a,"*_",!1))+'" alt="'+r+'"';return c&&(c=c.replace(/"/g,"&quot;"),d+=' title="'+(c=t.helper.escapeCharacters(c,"*_",!1))+'"'),o&&i&&(d+=' width="'+(o="*"===o?"auto":o)+'"',d+=' height="'+(i="*"===i?"auto":i)+'"'),d+=" />"}return e=(e=(e=n.converter._dispatch("images.before",e,r,n)).replace(/!\[([^\]]*?)] ?(?:\n *)?\[(.*?)]()()()()()/g,s)).replace(/!\[(.*?)]\s?\([ \t]*()<?(\S+?)>?(?: =([*\d]+[A-Za-z%]{0,4})x([*\d]+[A-Za-z%]{0,4}))?[ \t]*(?:(['"])(.*?)\6[ \t]*)?\)/g,s),e=n.converter._dispatch("images.after",e,r,n)})),t.subParser("italicsAndBold",(function(e,r,t){return e=t.converter._dispatch("italicsAndBold.before",e,r,t),e=r.literalMidWordUnderscores?(e=(e=(e=e.replace(/(^|\s|>|\b)__(?=\S)([\s\S]+?)__(?=\b|<|\s|$)/gm,"$1<strong>$2</strong>")).replace(/(^|\s|>|\b)_(?=\S)([\s\S]+?)_(?=\b|<|\s|$)/gm,"$1<em>$2</em>")).replace(/(\*\*)(?=\S)([^\r]*?\S[*]*)\1/g,"<strong>$2</strong>")).replace(/(\*)(?=\S)([^\r]*?\S)\1/g,"<em>$2</em>"):(e=e.replace(/(\*\*|__)(?=\S)([^\r]*?\S[*_]*)\1/g,"<strong>$2</strong>")).replace(/(\*|_)(?=\S)([^\r]*?\S)\1/g,"<em>$2</em>"),e=t.converter._dispatch("italicsAndBold.after",e,r,t)})),t.subParser("lists",(function(e,r,n){function s(e,s){n.gListLevel++,e=e.replace(/\n{2,}$/,"\n");var a=/\n[ \t]*\n(?!~0)/.test(e+="~0");return e=(e=e.replace(/(\n)?(^[ \t]*)([*+-]|\d+[.])[ \t]+((\[(x|X| )?])?[ \t]*[^\r]+?(\n{1,2}))(?=\n*(~0|\2([*+-]|\d+[.])[ \t]+))/gm,(function(e,s,o,i,l,c,u){u=u&&""!==u.trim();var p=t.subParser("outdent")(l,r,n),h="";return c&&r.tasklists&&(h=' class="task-list-item" style="list-style-type: none;"',p=p.replace(/^[ \t]*\[(x|X| )?]/m,(function(){var e='<input type="checkbox" disabled style="margin: 0px 0.35em 0.25em -1.6em; vertical-align: middle;"';return u&&(e+=" checked"),e+=">"}))),s||p.search(/\n{2,}/)>-1?(p=t.subParser("githubCodeBlocks")(p,r,n),p=t.subParser("blockGamut")(p,r,n)):(p=(p=t.subParser("lists")(p,r,n)).replace(/\n$/,""),p=a?t.subParser("paragraphs")(p,r,n):t.subParser("spanGamut")(p,r,n)),p="\n<li"+h+">"+p+"</li>\n"}))).replace(/~0/g,""),n.gListLevel--,s&&(e=e.replace(/\s+$/,"")),e}function a(e,r,t){var n="ul"===r?/^ {0,2}\d+\.[ \t]/gm:/^ {0,2}[*+-][ \t]/gm,a=[],o="";if(-1!==e.search(n)){!function e(a){var i=a.search(n);-1!==i?(o+="\n\n<"+r+">"+s(a.slice(0,i),!!t)+"</"+r+">\n\n",n="ul"===(r="ul"===r?"ol":"ul")?/^ {0,2}\d+\.[ \t]/gm:/^ {0,2}[*+-][ \t]/gm,e(a.slice(i))):o+="\n\n<"+r+">"+s(a,!!t)+"</"+r+">\n\n"}(e);for(var i=0;i<a.length;++i);}else o="\n\n<"+r+">"+s(e,!!t)+"</"+r+">\n\n";return o}e=n.converter._dispatch("lists.before",e,r,n),e+="~0";var o=/^(([ ]{0,3}([*+-]|\d+[.])[ \t]+)[^\r]+?(~0|\n{2,}(?=\S)(?![ \t]*(?:[*+-]|\d+[.])[ \t]+)))/gm;return n.gListLevel?e=e.replace(o,(function(e,r,t){return a(r,t.search(/[*+-]/g)>-1?"ul":"ol",!0)})):(o=/(\n\n|^\n?)(([ ]{0,3}([*+-]|\d+[.])[ \t]+)[^\r]+?(~0|\n{2,}(?=\S)(?![ \t]*(?:[*+-]|\d+[.])[ \t]+)))/gm,e=e.replace(o,(function(e,r,t,n){return a(t,n.search(/[*+-]/g)>-1?"ul":"ol")}))),e=e.replace(/~0/,""),e=n.converter._dispatch("lists.after",e,r,n)})),t.subParser("outdent",(function(e){return e=(e=e.replace(/^(\t|[ ]{1,4})/gm,"~0")).replace(/~0/g,"")})),t.subParser("paragraphs",(function(e,r,n){for(var s=(e=(e=(e=n.converter._dispatch("paragraphs.before",e,r,n)).replace(/^\n+/g,"")).replace(/\n+$/g,"")).split(/\n{2,}/g),a=[],o=s.length,i=0;i<o;i++){var l=s[i];l.search(/~(K|G)(\d+)\1/g)>=0||(l=(l=t.subParser("spanGamut")(l,r,n)).replace(/^([ \t]*)/g,"<p>"),l+="</p>"),a.push(l)}for(o=a.length,i=0;i<o;i++){for(var c="",u=a[i],p=!1;u.search(/~(K|G)(\d+)\1/)>=0;){var h=RegExp.$1,d=RegExp.$2;c=(c="K"===h?n.gHtmlBlocks[d]:p?t.subParser("encodeCode")(n.ghCodeBlocks[d].text):n.ghCodeBlocks[d].codeblock).replace(/\$/g,"$$$$"),u=u.replace(/(\n\n)?~(K|G)\d+\2(\n\n)?/,c),/^<pre\b[^>]*>\s*<code\b[^>]*>/.test(u)&&(p=!0)}a[i]=u}return e=(e=(e=a.join("\n\n")).replace(/^\n+/g,"")).replace(/\n+$/g,""),n.converter._dispatch("paragraphs.after",e,r,n)})),t.subParser("runExtension",(function(e,r,t,n){if(e.filter)r=e.filter(r,n.converter,t);else if(e.regex){var s=e.regex;!s instanceof RegExp&&(s=new RegExp(s,"g")),r=r.replace(s,e.replace)}return r})),t.subParser("spanGamut",(function(e,r,n){return e=n.converter._dispatch("spanGamut.before",e,r,n),e=t.subParser("codeSpans")(e,r,n),e=t.subParser("escapeSpecialCharsWithinTagAttributes")(e,r,n),e=t.subParser("encodeBackslashEscapes")(e,r,n),e=t.subParser("images")(e,r,n),e=t.subParser("anchors")(e,r,n),e=t.subParser("autoLinks")(e,r,n),e=t.subParser("encodeAmpsAndAngles")(e,r,n),e=t.subParser("italicsAndBold")(e,r,n),e=(e=t.subParser("strikethrough")(e,r,n)).replace(/  +\n/g," <br />\n"),e=n.converter._dispatch("spanGamut.after",e,r,n)})),t.subParser("strikethrough",(function(e,r,t){return r.strikethrough&&(e=(e=t.converter._dispatch("strikethrough.before",e,r,t)).replace(/(?:~T){2}([\s\S]+?)(?:~T){2}/g,"<del>$1</del>"),e=t.converter._dispatch("strikethrough.after",e,r,t)),e})),t.subParser("stripBlankLines",(function(e){return e.replace(/^[ \t]+$/gm,"")})),t.subParser("stripLinkDefinitions",(function(e,r,n){return e=(e=(e+="~0").replace(/^ {0,3}\[(.+)]:[ \t]*\n?[ \t]*<?(\S+?)>?(?: =([*\d]+[A-Za-z%]{0,4})x([*\d]+[A-Za-z%]{0,4}))?[ \t]*\n?[ \t]*(?:(\n*)["|'(](.+?)["|')][ \t]*)?(?:\n+|(?=~0))/gm,(function(e,s,a,o,i,l,c){return s=s.toLowerCase(),n.gUrls[s]=t.subParser("encodeAmpsAndAngles")(a),l?l+c:(c&&(n.gTitles[s]=c.replace(/"|'/g,"&quot;")),r.parseImgDimensions&&o&&i&&(n.gDimensions[s]={width:o,height:i}),"")}))).replace(/~0/,"")})),t.subParser("tables",(function(e,r,n){if(!r.tables)return e;function s(e,s){return"<td"+s+">"+t.subParser("spanGamut")(e,r,n)+"</td>\n"}return e=(e=n.converter._dispatch("tables.before",e,r,n)).replace(/^[ \t]{0,3}\|?.+\|.+\n[ \t]{0,3}\|?[ \t]*:?[ \t]*(?:-|=){2,}[ \t]*:?[ \t]*\|[ \t]*:?[ \t]*(?:-|=){2,}[\s\S]+?(?:\n\n|~0)/gm,(function(e){var a,o=e.split("\n");for(a=0;a<o.length;++a)/^[ \t]{0,3}\|/.test(o[a])&&(o[a]=o[a].replace(/^[ \t]{0,3}\|/,"")),/\|[ \t]*$/.test(o[a])&&(o[a]=o[a].replace(/\|[ \t]*$/,""));var i,l,c,u,p=o[0].split("|").map((function(e){return e.trim()})),h=o[1].split("|").map((function(e){return e.trim()})),d=[],f=[],g=[],b=[];for(o.shift(),o.shift(),a=0;a<o.length;++a)""!==o[a].trim()&&d.push(o[a].split("|").map((function(e){return e.trim()})));if(p.length<h.length)return e;for(a=0;a<h.length;++a)g.push((i=h[a],/^:[ \t]*--*$/.test(i)?' style="text-align:left;"':/^--*[ \t]*:[ \t]*$/.test(i)?' style="text-align:right;"':/^:[ \t]*--*[ \t]*:$/.test(i)?' style="text-align:center;"':""));for(a=0;a<p.length;++a)t.helper.isUndefined(g[a])&&(g[a]=""),f.push((l=p[a],c=g[a],u=void 0,u="",l=l.trim(),r.tableHeaderId&&(u=' id="'+l.replace(/ /g,"_").toLowerCase()+'"'),"<th"+u+c+">"+(l=t.subParser("spanGamut")(l,r,n))+"</th>\n"));for(a=0;a<d.length;++a){for(var v=[],m=0;m<f.length;++m)t.helper.isUndefined(d[a][m]),v.push(s(d[a][m],g[m]));b.push(v)}return function(e,r){for(var t="<table>\n<thead>\n<tr>\n",n=e.length,s=0;s<n;++s)t+=e[s];for(t+="</tr>\n</thead>\n<tbody>\n",s=0;s<r.length;++s){t+="<tr>\n";for(var a=0;a<n;++a)t+=r[s][a];t+="</tr>\n"}return t+="</tbody>\n</table>\n"}(f,b)})),e=n.converter._dispatch("tables.after",e,r,n)})),t.subParser("unescapeSpecialChars",(function(e){return e=e.replace(/~E(\d+)E/g,(function(e,r){var t=parseInt(r);return String.fromCharCode(t)}))})),module.exports=t;
},{isPage:false,isComponent:false,currentFile:'factory-package/wxParse/showdown.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/wxParse/wxDiscode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={strDiscode:function(e){return e=function(e){return e=(e=(e=e.replace(/\r\n/g,"")).replace(/\n/g,"")).replace(/code/g,"wxxxcode-style")}(e=function(e){return e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=e.replace(/&OElig;/g,"Œ")).replace(/&oelig;/g,"œ")).replace(/&Scaron;/g,"Š")).replace(/&scaron;/g,"š")).replace(/&Yuml;/g,"Ÿ")).replace(/&fnof;/g,"ƒ")).replace(/&circ;/g,"ˆ")).replace(/&tilde;/g,"˜")).replace(/&ensp;/g,"")).replace(/&emsp;/g,"")).replace(/&thinsp;/g,"")).replace(/&zwnj;/g,"")).replace(/&zwj;/g,"")).replace(/&lrm;/g,"")).replace(/&rlm;/g,"")).replace(/&ndash;/g,"–")).replace(/&mdash;/g,"—")).replace(/&lsquo;/g,"‘")).replace(/&rsquo;/g,"’")).replace(/&sbquo;/g,"‚")).replace(/&ldquo;/g,"“")).replace(/&rdquo;/g,"”")).replace(/&bdquo;/g,"„")).replace(/&dagger;/g,"†")).replace(/&Dagger;/g,"‡")).replace(/&bull;/g,"•")).replace(/&hellip;/g,"…")).replace(/&permil;/g,"‰")).replace(/&prime;/g,"′")).replace(/&Prime;/g,"″")).replace(/&lsaquo;/g,"‹")).replace(/&rsaquo;/g,"›")).replace(/&oline;/g,"‾")).replace(/&euro;/g,"€")).replace(/&trade;/g,"™")).replace(/&larr;/g,"←")).replace(/&uarr;/g,"↑")).replace(/&rarr;/g,"→")).replace(/&darr;/g,"↓")).replace(/&harr;/g,"↔")).replace(/&crarr;/g,"↵")).replace(/&lceil;/g,"⌈")).replace(/&rceil;/g,"⌉")).replace(/&lfloor;/g,"⌊")).replace(/&rfloor;/g,"⌋")).replace(/&loz;/g,"◊")).replace(/&spades;/g,"♠")).replace(/&clubs;/g,"♣")).replace(/&hearts;/g,"♥")).replace(/&diams;/g,"♦")).replace(/&#39;/g,"'")}(e=function(e){return e=(e=(e=(e=(e=e.replace(/&quot;/g,"'")).replace(/&amp;/g,"&")).replace(/&lt;/g,"<")).replace(/&gt;/g,">")).replace(/&#8226;/g,"•")}(e=function(e){return e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=e.replace(/&Alpha;/g,"Α")).replace(/&Beta;/g,"Β")).replace(/&Gamma;/g,"Γ")).replace(/&Delta;/g,"Δ")).replace(/&Epsilon;/g,"Ε")).replace(/&Zeta;/g,"Ζ")).replace(/&Eta;/g,"Η")).replace(/&Theta;/g,"Θ")).replace(/&Iota;/g,"Ι")).replace(/&Kappa;/g,"Κ")).replace(/&Lambda;/g,"Λ")).replace(/&Mu;/g,"Μ")).replace(/&Nu;/g,"Ν")).replace(/&Xi;/g,"Ν")).replace(/&Omicron;/g,"Ο")).replace(/&Pi;/g,"Π")).replace(/&Rho;/g,"Ρ")).replace(/&Sigma;/g,"Σ")).replace(/&Tau;/g,"Τ")).replace(/&Upsilon;/g,"Υ")).replace(/&Phi;/g,"Φ")).replace(/&Chi;/g,"Χ")).replace(/&Psi;/g,"Ψ")).replace(/&Omega;/g,"Ω")).replace(/&alpha;/g,"α")).replace(/&beta;/g,"β")).replace(/&gamma;/g,"γ")).replace(/&delta;/g,"δ")).replace(/&epsilon;/g,"ε")).replace(/&zeta;/g,"ζ")).replace(/&eta;/g,"η")).replace(/&theta;/g,"θ")).replace(/&iota;/g,"ι")).replace(/&kappa;/g,"κ")).replace(/&lambda;/g,"λ")).replace(/&mu;/g,"μ")).replace(/&nu;/g,"ν")).replace(/&xi;/g,"ξ")).replace(/&omicron;/g,"ο")).replace(/&pi;/g,"π")).replace(/&rho;/g,"ρ")).replace(/&sigmaf;/g,"ς")).replace(/&sigma;/g,"σ")).replace(/&tau;/g,"τ")).replace(/&upsilon;/g,"υ")).replace(/&phi;/g,"φ")).replace(/&chi;/g,"χ")).replace(/&psi;/g,"ψ")).replace(/&omega;/g,"ω")).replace(/&thetasym;/g,"ϑ")).replace(/&upsih;/g,"ϒ")).replace(/&piv;/g,"ϖ")).replace(/&middot;/g,"·")}(e=function(e){return e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=e.replace(/&forall;/g,"∀")).replace(/&part;/g,"∂")).replace(/&exists;/g,"∃")).replace(/&empty;/g,"∅")).replace(/&nabla;/g,"∇")).replace(/&isin;/g,"∈")).replace(/&notin;/g,"∉")).replace(/&ni;/g,"∋")).replace(/&prod;/g,"∏")).replace(/&sum;/g,"∑")).replace(/&minus;/g,"−")).replace(/&lowast;/g,"∗")).replace(/&radic;/g,"√")).replace(/&prop;/g,"∝")).replace(/&infin;/g,"∞")).replace(/&ang;/g,"∠")).replace(/&and;/g,"∧")).replace(/&or;/g,"∨")).replace(/&cap;/g,"∩")).replace(/&cap;/g,"∪")).replace(/&int;/g,"∫")).replace(/&there4;/g,"∴")).replace(/&sim;/g,"∼")).replace(/&cong;/g,"≅")).replace(/&asymp;/g,"≈")).replace(/&ne;/g,"≠")).replace(/&le;/g,"≤")).replace(/&ge;/g,"≥")).replace(/&sub;/g,"⊂")).replace(/&sup;/g,"⊃")).replace(/&nsub;/g,"⊄")).replace(/&sube;/g,"⊆")).replace(/&supe;/g,"⊇")).replace(/&oplus;/g,"⊕")).replace(/&otimes;/g,"⊗")).replace(/&perp;/g,"⊥")).replace(/&sdot;/g,"⋅")}(e)))))},urlToHttpUrl:function(e,a){return new RegExp("^//").test(e)&&(e=a+":"+e),e}};
},{isPage:false,isComponent:false,currentFile:'factory-package/wxParse/wxDiscode.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("factory-package/wxParse/wxParse.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/defineProperty"),t=require("../../@babel/runtime/helpers/createForOfIteratorHelper"),a=r(require("./showdown.js")),i=r(require("./html2json.js"));function r(e){return e&&e.__esModule?e:{default:e}}var n=0,d=0;function o(e){var t=e.target.dataset.src,a=e.target.dataset.from;void 0!==a&&a.length>0&&wx.previewImage({current:t,urls:this.data[a].imageUrls})}function s(a){var i=a.target.dataset.from,r=a.target.dataset.idx;void 0!==i&&i.length>0&&function(a,i,r,o){var s=r.data[o];if(!s||0==s.images.length)return;var l=s.images,g=function(e,t,a,i){var r,o=0,s=0,l={},g=a.data[i].view.imagePadding;d,e>(r=n-2*g)?(s=(o=r)*t/e,l.imageWidth=o,l.imageheight=s):(l.imageWidth=e,l.imageheight=t);return l}(a.detail.width,a.detail.height,r,o);if(!l[i])return;var h,v=l[i].index,m="".concat(o),u=t(v.split("."));try{for(u.s();!(h=u.n()).done;){var f=h.value;m+=".nodes[".concat(f,"]")}}catch(e){u.e(e)}finally{u.f()}var c=m+".width",w=m+".height";r.setData(e(e({},c,g.imageWidth),w,g.imageheight))}(a,r,this,i)}wx.getSystemInfo({success:function(e){n=e.windowWidth,d=e.windowHeight}}),module.exports={wxParse:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"wxParseData",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"html",r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:'<div class="color:red;">数据不能为空</div>',n=arguments.length>3?arguments[3]:void 0,d=arguments.length>4?arguments[4]:void 0,l=arguments.length>5?arguments[5]:void 0,g=n,h={};if("original"==t)h=r;else if("html"==t)h=i.default.html2json(r,e);else if("md"==t||"markdown"==t){var v=new a.default.Converter,m=v.makeHtml(r);h=i.default.html2json(m,e)}h.view={},h.view.imagePadding=0,void 0!==d&&(h.view.imagePadding=d);var u={};u[e]=h,g.setData(u,(function(){l&&l()})),g.wxParseImgLoad=s,g.wxParseImgTap=o},wxParseTemArray:function(e,t,a,i){for(var r=[],n=i.data,d=null,o=0;o<a;o++){var s=n[t+o].nodes;r.push(s)}e=e||"wxParseTemArray",(d=JSON.parse('{"'+e+'":""}'))[e]=r,i.setData(d)}};
},{isPage:false,isComponent:false,currentFile:'factory-package/wxParse/wxParse.js'});$gwx12_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_0 || [];
function gz$gwx12_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isInquiry']])
Z([3,'padding: 0 32rpx; box-sizing: border-box;'])
Z([3,'inquiry__options'])
Z([[6],[[7],[3,'submitPhone']],[3,'length']])
Z([[7],[3,'renderShow']])
Z([[7],[3,'isCodeBoxShow']])
Z([[6],[[7],[3,'dealerList']],[3,'length']])
Z([[7],[3,'isShowDealer']])
Z([3,'selCitySuccessClick'])
Z([3,'factorySelCity'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_0=true;
var x=['./factory-package/components/app-inquiry-factory/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_0_1()
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
var oD=_n('view')
_rz(z,oD,'style',1,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',2,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,3,e,s,gg)){hG.wxVkey=1
var cI=_v()
_(hG,cI)
if(_oz(z,4,e,s,gg)){cI.wxVkey=1
var oJ=_n('app-inquiry-safe')
_(cI,oJ)
}
cI.wxXCkey=1
cI.wxXCkey=3
}
var oH=_v()
_(cF,oH)
if(_oz(z,5,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
hG.wxXCkey=3
oH.wxXCkey=1
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,6,e,s,gg)){fE.wxVkey=1
var lK=_v()
_(fE,lK)
if(_oz(z,7,e,s,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
}
fE.wxXCkey=1
_(xC,oD)
}
var aL=_mz(z,'select-city',['bind:select',8,'id',1],[],e,s,gg)
_(r,aL)
xC.wxXCkey=1
xC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/app-inquiry-factory/index.wxml'] = [$gwx12_XC_0, './factory-package/components/app-inquiry-factory/index.wxml'];else __wxAppCode__['factory-package/components/app-inquiry-factory/index.wxml'] = $gwx12_XC_0( './factory-package/components/app-inquiry-factory/index.wxml' );
	;__wxRoute = "factory-package/components/app-inquiry-factory/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/app-inquiry-factory/index.js";define("factory-package/components/app-inquiry-factory/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=u(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var o=n?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(a,i,o):a[i]=e[i]}a.default=e,r&&r.set(e,a);return a}(require("../../utils/api")),a=s(require("../../../utils/debounce")),n=s(require("../../../service/location")),i=require("../../utils/constLinkIds"),o=s(require("../../helper/inquiry"));function s(e){return e&&e.__esModule?e:{default:e}}function u(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(u=function(e){return e?r:t})(e)}var c=0,l=0;Component({behaviors:[o.default],properties:{zIndex:{type:Number,value:200},safeArea:{type:Boolean,value:!0}},data:{pageType:"popup",renderShow:!1,contentShow:!1,isInquiry:!0,tabbarHeight:0,focusStatusBottom:0,isShowDealer:!1,dealerList:[]},methods:{noop:function(){},showClick:function(e){var t=this;e.linkId=e.linkId||i.FACTORY_DEFAULT_LINKID,this.getPageData(e),c&&clearTimeout(c),c=setTimeout((function(){clearTimeout(c),t.setData({renderShow:!0,isInquiry:!0},(function(){var e=setTimeout((function(){t.setData({contentShow:!0}),clearTimeout(e)}),100)}))}),300)},hideClick:function(e){var t=this;this.manualHideKeyboard(),this.setData({contentShow:!1},(function(){var e=setTimeout((function(){t.setData({renderShow:!1}),clearTimeout(e)}),200)}))},focusClick:function(e){l&&clearTimeout(l),this.setData({focusStatusBottom:e.detail.height-(this.data.safeArea||this.data.tabbarHeight<=0?0:this.data.tabbarHeight)}),"submitPhone"!==e.currentTarget.dataset.value||this.data.isShowPhone||this.setData({isShowPhone:!0})},blurClick:function(e){var t=this,r=e.currentTarget.dataset.value,a=e.detail.value;"submitPhone"===r&&11===a.length&&this.data.isShowPhone&&this.setData({isShowPhone:!1}),l&&clearTimeout(l),l=setTimeout((function(){t.setData({focusStatusBottom:0}),clearTimeout(l)}),1e3)},selCitySuccessClick:function(e){var t=this,r=e.detail,a=r.homeCityId,n=r.cityName,i=r.latGaode,o=r.longGaode,s=this.data.cityInfo;if(s&&s.cityId===parseInt(a))return this.selectComponent("#factorySelCity").hideLayer(),!1;this.setData({cityInfo:{cityId:parseInt(a),cityName:n,latitude:i,longitude:o}},(function(){t.selectComponent("#factorySelCity").hideLayer(),t.getReleaseId(),t.getDealerIds()}))},dealerSwitchClick:(0,a.default)((function(){this.setData({isShowDealer:!this.data.isShowDealer})}),300),inquirySuccess:function(){wx.showToast({icon:"none",title:"留资成功，接下来经销商顾问会为您报价"})},getDealerIds:function(){var a=this;return t(e().mark((function t(){var n,i,o,s,u,c,l,d,f,h,p,y;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a.data,i=n.cityInfo,o=i.cityId,s=i.latitude,u=i.longitude,c=n.seriesId,l=n.factoryId,d=n.factoryUserId,e.prev=1,f={seriesId:c,factoryId:l,cityId:o,pageSize:60},d&&(f.factoryUserId=d),s&&u&&(f.lon=u,f.lat=s),e.next=7,r.getOpenSeriesLoveInfoListByConfig(f);case 7:if((h=e.sent).result){e.next=10;break}throw h;case 10:p=h.result.list,y=p.slice(0,6).map((function(e,t){return{isChecked:t<3,dealerId:e.dealerId,dealerSource:e.dealerSource,dealerName:e.mainDealerSimpleName,dealerAddress:e.dealerInfoBaseOut.address}})),a.setData({dealerList:y,dealerIds:y.filter((function(e){return!e.dealerSource&&e.isChecked})).map((function(e){return e.dealerId})).join(","),keyCarImgUrl:y.filter((function(e){return e.dealerSource&&e.isChecked})).map((function(e){return e.dealerId})).join(",")}),e.next=19;break;case 15:e.prev=15,e.t0=e.catch(1),console.log("error",e.t0),a.setData({dealerList:[],dealerIds:"",keyCarImgUrl:""});case 19:case"end":return e.stop()}}),t,null,[[1,15]])})))()},checkDealerItemClick:(0,a.default)((function(e){var t=e.currentTarget.dataset.item,r=this.data.dealerList,a=JSON.parse(JSON.stringify(r)).map((function(e){return e.dealerId===t.dealerId&&(e.isChecked=!t.isChecked),e}));if(0!==a.filter((function(e){return e.isChecked})).length)return a.filter((function(e){return e.isChecked})).length>3?(wx.showToast({icon:"none",title:"最多选择三家经销商"}),!1):void this.setData({dealerList:a,dealerIds:a.filter((function(e){return!e.dealerSource&&e.isChecked})).map((function(e){return e.dealerId})).join(","),keyCarImgUrl:a.filter((function(e){return e.dealerSource&&e.isChecked})).map((function(e){return e.dealerId})).join(",")});wx.showToast({icon:"none",title:"最少选择一家经销商"})}),300),getBaseData:function(){var r=this;return t(e().mark((function t(){var a,i,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=r.data,i=a.brandId,!a.seriesId){e.next=6;break}return e.next=4,r.getSeries();case 4:e.next=9;break;case 6:if(!i){e.next=9;break}return e.next=9,r.getSeriesByBrandUser();case 9:return e.prev=9,e.next=12,n.default.getArea();case 12:o=e.sent,r.setData({cityInfo:{cityId:o.cityid,cityName:o.cityname}}),e.next=18;break;case 16:e.prev=16,e.t0=e.catch(9);case 18:return e.next=20,r.getDealerIds();case 20:return e.next=22,r.getInquiryConfigs();case 22:case"end":return e.stop()}}),t,null,[[9,16]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/app-inquiry-factory/index.js'});require("factory-package/components/app-inquiry-factory/index.js");$gwx12_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_1 || [];
function gz$gwx12_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'openTipClick'])
Z([3,'icon__safe'])
Z([[7],[3,'isShowTips']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_1=true;
var x=['./factory-package/components/app-inquiry-safe/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_1_1()
var eN=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,2,e,s,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
_(r,eN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/app-inquiry-safe/index.wxml'] = [$gwx12_XC_1, './factory-package/components/app-inquiry-safe/index.wxml'];else __wxAppCode__['factory-package/components/app-inquiry-safe/index.wxml'] = $gwx12_XC_1( './factory-package/components/app-inquiry-safe/index.wxml' );
	;__wxRoute = "factory-package/components/app-inquiry-safe/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/app-inquiry-safe/index.js";define("factory-package/components/app-inquiry-safe/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{},data:{isShowTips:!1},methods:{openTipClick:function(){this.setData({isShowTips:!0})},closeTipClick:function(){this.setData({isShowTips:!1})}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/app-inquiry-safe/index.js'});require("factory-package/components/app-inquiry-safe/index.js");$gwx12_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_2 || [];
function gz$gwx12_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'avatarClick'])
Z([a,[3,'article__author__livebox article__author__livebox--'],[[7],[3,'isLiving']]])
Z([[6],[[7],[3,'memberInfo']],[3,'isBlueVip']])
Z([3,'loginSuccess'])
Z([3,'appLogin'])
Z([3,'1000'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_2=true;
var x=['./factory-package/components/article-author/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_2_1()
var xQ=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,2,e,s,gg)){oR.wxVkey=1
}
oR.wxXCkey=1
_(r,xQ)
var fS=_mz(z,'app-user-login',['bind:success',3,'id',1,'zIndex',2],[],e,s,gg)
_(r,fS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/article-author/index.wxml'] = [$gwx12_XC_2, './factory-package/components/article-author/index.wxml'];else __wxAppCode__['factory-package/components/article-author/index.wxml'] = $gwx12_XC_2( './factory-package/components/article-author/index.wxml' );
	;__wxRoute = "factory-package/components/article-author/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/article-author/index.js";define("factory-package/components/article-author/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=o(require("../../../utils/debounce.js")),r=o(require("../../../service/user")),n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var a=s(t);if(a&&a.has(e))return a.get(e);var r={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var o=n?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(r,i,o):r[i]=e[i]}r.default=e,a&&a.set(e,r);return r}(require("../../utils/api")),i=require("../../utils/handleApiUrlToMini");function s(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(s=function(e){return e?a:t})(e)}function o(e){return e&&e.__esModule?e:{default:e}}Component({properties:{objectid:Number,contentType:Number,isVideo:{type:Boolean,value:!1},memberInfo:{type:Object,value:{},observer:function(e){this.getUserFollowStatus()}}},data:{_isWaitFollowClick:!1,_isPageHideBack:!1,avatarDefault:"",followState:!1,isLiving:!1,liveJumpUrl:""},lifetimes:{attached:function(){this.getAuthorLiveStatus()}},pageLifetimes:{show:function(){this.data._isWaitFollowClick&&this.getUserFollowStatus(),this.data._isPageHideBack&&(this.data._isPageHideBack=!1,this.getUserFollowStatus())},hide:function(){this.data._isPageHideBack=!0}},methods:{avatarError:function(){this.setData({avatarDefault:"https://x.autoimg.cn/news/miniprogram/touxiang2.png"})},avatarClick:(0,a.default)((function(){var e=this.data,t=e.objectid,a=e.contentType,r=e.liveJumpUrl;if(r){var n="";1===a&&(n="auto_houtaiwenzhang_livestatusavatar_click"),7===a&&(n="auto_zy_houtaishiping_livestatusavatar_click"),[2,4].includes(a)&&(n="auto_3gcwenzhang_livestatusavatar_click"),[3,5].includes(a)&&(n="auto_3gcshiping_livestatusavatar_click"),getApp().AH_STAT.Event.stat("evt","click",n,{objectid:t}),wx.navigateTo({url:r,fail:function(e){"navigateTo:fail webview count limit exceed"===e.errMsg&&wx.redirectTo({url:r})}})}}),300),loginSuccess:function(){this.getUserFollowStatus()},followClick:(0,a.default)((function(e){var t=this.data,a=t.isVideo,r=t.objectid,n=t.memberInfo.brandUserId;a&&getApp().AH_STAT.Event.stat("evt","click","auto_zy_houtaishipin_guanzhu_click",{objectid:r,brandUserId:n}),!a&&getApp().AH_STAT.Event.stat("evt","click","auto_zy_wenzhang_guanzhu_click",{objectid:r,brandUserId:n}),this.setFollow()}),300),unFollowClick:(0,a.default)((function(e){this.cancelFollow()}),300),setFollow:function(){var a=this;return t(e().mark((function t(){var i,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=a.data.memberInfo.brandUserId,s=r.default.getUser()){e.next=5;break}return r.default.appLogin({statArgv:{source:0}},a),e.abrupt("return",!1);case 5:return e.prev=5,e.next=8,n.setUserAttentionAdd({userId:i,authorization:s.session,autohomeua:getApp().globalData.autohomeua});case 8:e.sent.result&&a.getUserFollowStatus(),e.next=15;break;case 12:e.prev=12,e.t0=e.catch(5),console.error(e.t0);case 15:case"end":return e.stop()}}),t,null,[[5,12]])})))()},cancelFollow:function(){var a=this;return t(e().mark((function t(){var i,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=a.data.memberInfo.brandUserId,s=r.default.getUser()){e.next=4;break}return e.abrupt("return",!1);case 4:return e.prev=4,e.next=7,n.setUserAttentionCancel({userId:i,authorization:s.session,autohomeua:getApp().globalData.autohomeua});case 7:e.sent.result&&a.getUserFollowStatus(),e.next=14;break;case 11:e.prev=11,e.t0=e.catch(4),console.error(e.t0);case 14:case"end":return e.stop()}}),t,null,[[4,11]])})))()},getUserFollowStatus:function(){var a=this;return t(e().mark((function t(){var i,s,o,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=a.data.memberInfo.brandUserId,s=r.default.getUser()){e.next=4;break}return e.abrupt("return",!1);case 4:return e.prev=4,e.next=7,n.getUserAttentionState({userId:i,authorization:s.session});case 7:o=e.sent,u=o.result.followState,a.setData({followState:u}),a.data._isWaitFollowClick&&!u&&a.setFollow(),e.next=16;break;case 13:e.prev=13,e.t0=e.catch(4),console.error(e.t0);case 16:case"end":return e.stop()}}),t,null,[[4,13]])})))()},getAuthorLiveStatus:function(){var a=this;return t(e().mark((function t(){var r,s,o,u,l,c,p,d,f,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=a.data,s=r.objectid,o=r.contentType,u=r.memberInfo.brandUserId,e.prev=1,e.next=4,n.getOpenMainPageTabDataLiveingDetail({factoryUserId:u});case 4:if((l=e.sent).result){e.next=7;break}throw l;case 7:if(c=l.result,p=c.livepublishstatus,d=c.jumpUrl,1===(p*=1)){e.next=11;break}throw l;case 11:f="",d&&d.h5&&(f=(0,i.handleUrl2Path)(d.h5)),a.setData({isLiving:1===p,liveJumpUrl:f}),h="",1===o&&(h="auto_houtaiwenzhang_livestatusavatar_show"),[2,4].includes(o)&&(h="auto_3gcwenzhang_livestatusavatar_show"),[3,5].includes(o)&&(h="auto_3gcshiping_livestatusavatar_show"),7===o&&(h="auto_zy_houtaishiping_livestatusavatar_show"),getApp().AH_STAT.Event.stat("evt","show",h,{objectid:s}),e.next=25;break;case 22:e.prev=22,e.t0=e.catch(1),console.error(e.t0);case 25:case"end":return e.stop()}}),t,null,[[1,22]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/article-author/index.js'});require("factory-package/components/article-author/index.js");$gwx12_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_3 || [];
function gz$gwx12_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'popShow']])
Z([3,'true'])
Z([3,'tan-layer'])
Z([[2,'=='],[[7],[3,'popStep']],[1,1]])
Z([[2,'=='],[[7],[3,'popStep']],[1,2]])
Z([3,'tan-layer-box2'])
Z([[6],[[7],[3,'brandInfo']],[3,'approveBrand']])
Z([[7],[3,'isCodeBoxShow']])
Z([[2,'=='],[[7],[3,'popStep']],[1,3]])
Z(z[6])
Z([3,'selCitySuccessClick'])
Z([3,'factorySelCity'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_3=true;
var x=['./factory-package/components/follow-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_3_1()
var hU=_v()
_(r,hU)
if(_oz(z,0,e,s,gg)){hU.wxVkey=1
var oV=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,3,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(oV,oX)
if(_oz(z,4,e,s,gg)){oX.wxVkey=1
var aZ=_n('view')
_rz(z,aZ,'class',5,e,s,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,6,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(aZ,e2)
if(_oz(z,7,e,s,gg)){e2.wxVkey=1
}
t1.wxXCkey=1
e2.wxXCkey=1
_(oX,aZ)
}
var lY=_v()
_(oV,lY)
if(_oz(z,8,e,s,gg)){lY.wxVkey=1
var b3=_v()
_(lY,b3)
if(_oz(z,9,e,s,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
}
cW.wxXCkey=1
oX.wxXCkey=1
lY.wxXCkey=1
_(hU,oV)
}
var o4=_mz(z,'select-city',['bind:select',10,'id',1],[],e,s,gg)
_(r,o4)
hU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/follow-pop/index.wxml'] = [$gwx12_XC_3, './factory-package/components/follow-pop/index.wxml'];else __wxAppCode__['factory-package/components/follow-pop/index.wxml'] = $gwx12_XC_3( './factory-package/components/follow-pop/index.wxml' );
	;__wxRoute = "factory-package/components/follow-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/follow-pop/index.js";define("factory-package/components/follow-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=(p(require("../../../utils/debounce")),p(require("../../../service/user"))),n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=d(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var s in e)if("default"!==s&&Object.prototype.hasOwnProperty.call(e,s)){var i=n?Object.getOwnPropertyDescriptor(e,s):null;i&&(i.get||i.set)?Object.defineProperty(a,s,i):a[s]=e[s]}a.default=e,r&&r.set(e,a);return a}(require("../../utils/api")),s=p(require("../../../utils/util")),i=p(require("../../utils/util")),o=p(require("../../../service/location")),c=require("../../utils/constLinkIds"),u=p(require("../../helper/inquiry"));function d(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(d=function(e){return e?r:t})(e)}function p(e){return e&&e.__esModule?e:{default:e}}var l=0;Component({behaviors:[u.default],properties:{position:{type:Number},brandInfo:{type:Object},contentType:{type:Number}},lifetimes:{attached:function(){this.showPop(this.data.brandInfo),this.handleContentType()}},data:{popShow:!1,popStep:1,redPackNumber:0},methods:{getPopRedpack:function(){var e=this;return r(t().mark((function r(){var n,i,o,c,u,d,p,l,f,h,I,b,y;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a.default.getUser()){t.next=4;break}return a.default.appLogin({statArgv:{source:0}}),t.abrupt("return",!1);case 4:if(n=e.data,i=n.cityInfo,o=n.dealerInfo,c=n.dealerIds,u=n.keyCarImgUrl,d=n.isReadPolicyChecked,p=n.isCodeBoxShow,l=n.submitName,f=n.submitPhone,h=n.submitCode,!e.data.popShow||1!==e.data.popStep){t.next=22;break}if(I="",b=s.default.regExpName(l),y=s.default.regExpPhone(f),c||u||!o&&(I="选择预约网点"),!i&&(I="选择预约城市"),p&&!h&&(I="请输入验证码"),y&&(I=y),b&&(I=b),!I){t.next=18;break}return e.setData({popStep:2}),t.abrupt("return",!1);case 18:if(!d&&(I="请勾选《汽车之家隐私政策-询价功能》"),!I){t.next=22;break}return wx.showToast({icon:"none",title:I}),t.abrupt("return",!1);case 22:e.submitInfoClick();case 23:case"end":return t.stop()}}),r)})))()},inquirySuccess:function(e){var s=this;return r(t().mark((function r(){var i,o,c,u,d,p,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=a.default.getUser(),o=s.data,c=o.carInfo,u=o.brandInfo.factoryId,d=o.brandId,p=o.submitPhone,!(e.result.indexOf("pushId")>0)){t.next=14;break}return t.prev=3,t.next=6,n.getPopRedpack({autohomeua:getApp().globalData.autohomeua,displayArea:s.data.position,factoryId:u,brandId:d,mobile:p.toString(),authorization:i.session,seriesId:c.seriesId,specId:c.specId||0,userId:i.userid});case 6:0===(l=t.sent).returncode&&l.result>0&&(s.setData({popStep:3,redPackNumber:l.result}),s.triggerEvent("getRedpack")),t.next=14;break;case 10:t.prev=10,t.t0=t.catch(3),wx.showToast({title:t.t0.message,icon:"none"}),s.setData({popShow:!1});case 14:case"end":return t.stop()}}),r,null,[[3,10]])})))()},getFollwPopStatus:function(){var e=this;return r(t().mark((function r(){var s,i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s=a.default.getUser()){t.next=4;break}return e.setData({popShow:!0}),t.abrupt("return",!1);case 4:return t.next=6,n.getFollowPopStatus({factoryId:e.data.brandInfo.factoryId,activityType:1,displayArea:e.data.position,userId:s.userid});case 6:if(0==(i=t.sent).returncode){t.next=9;break}return t.abrupt("return",!1);case 9:i.result.poped||i.result.receive||!i.result.activityRedPacket?console.log("该用户今日不再显示弹窗/已领取红包/厂商未参与活动"):(n.setFollowPopStatus({displayArea:e.data.position,factoryId:e.data.brandInfo.factoryId,authorization:s.session}),e.setData({popShow:!0}));case 10:case"end":return t.stop()}}),r)})))()},goNextStep:function(e){var t=e.currentTarget.dataset.step;"1"===t&&this.setData({popStep:2}),"2"===t&&this.setData({popStep:1})},handleContentType:function(){1===this.data.contentType&&this.setData({position:5}),7===this.data.contentType&&this.setData({position:6}),2!==this.data.contentType&&4!==this.data.contentType||this.setData({position:3}),3!==this.data.contentType&&5!==this.data.contentType||this.setData({position:4}),this.getFollwPopStatus()},showPop:function(e){e.linkId=e.linkId||c.FACTORY_DEFAULT_LINKID,this.getPageData(e)},closePop:function(e){this.manualHideKeyboard(),this.setData({popShow:!1})},focusClick:function(e){l&&clearTimeout(l),this.setData({focusStatusBottom:e.detail.height-(this.data.safeArea||this.data.tabbarHeight<=0?0:this.data.tabbarHeight)}),"submitPhone"!==e.currentTarget.dataset.value||this.data.isShowPhone||this.setData({isShowPhone:!0})},blurClick:function(e){var t=this,r=e.currentTarget.dataset.value,a=e.detail.value;"submitPhone"===r&&11===a.length&&this.data.isShowPhone&&this.setData({isShowPhone:!1}),l&&clearTimeout(l),l=setTimeout((function(){t.setData({focusStatusBottom:0}),clearTimeout(l)}),1e3)},selCitySuccessClick:function(e){var t=this,r=e.detail,a=r.homeCityId,n=r.cityName,s=r.latGaode,i=r.longGaode,o=this.data.cityInfo;if(o&&o.cityId===parseInt(a))return this.selectComponent("#factorySelCity").hideLayer(),!1;this.setData({cityInfo:{cityId:parseInt(a),cityName:n,latitude:s,longitude:i}},(function(){t.selectComponent("#factorySelCity").hideLayer(),t.getReleaseId(),t.getDealerIds()}))},clearSubmitName:function(){this.setData({submitName:""})},getDealerIds:function(){var e=this;return r(t().mark((function r(){var a,s,i,o,c,u,d,p,l,f,h,I;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,s=a.cityInfo,i=s.cityId,o=s.latitude,c=s.longitude,u=a.seriesId,d=a.factoryId,p=a.factoryUserId,t.prev=1,l={seriesId:u,factoryId:d,cityId:i,pageSize:3},p&&(l.factoryUserId=p),o&&c&&(l.lon=c,l.lat=o),t.next=7,n.getOpenSeriesLoveInfoListByConfig(l);case 7:if((f=t.sent).result){t.next=10;break}throw f;case 10:h=f.result.list,I=h.slice(0,6).map((function(e,t){return{isChecked:t<3,dealerId:e.dealerId,dealerSource:e.dealerSource,dealerName:e.mainDealerSimpleName,dealerAddress:e.dealerInfoBaseOut.address}})),e.setData({dealerIds:I.filter((function(e){return!e.dealerSource&&e.isChecked})).map((function(e){return e.dealerId})).join(","),keyCarImgUrl:I.filter((function(e){return e.dealerSource&&e.isChecked})).map((function(e){return e.dealerId})).join(",")}),t.next=18;break;case 15:t.prev=15,t.t0=t.catch(1),e.setData({dealerIds:"",keyCarImgUrl:""});case 18:case"end":return t.stop()}}),r,null,[[1,15]])})))()},getSeries:function(){var a=this;return r(t().mark((function r(){var s,o,c,u,d,p,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=a.data.seriesId,o=null,t.prev=2,t.next=5,n.getOpenClueSeries({seriesIds:s});case 5:c=t.sent,u=c.result[0],o={brandId:u.brandid,seriesId:u.seriesid,seriesName:u.name,carImage:u.seriespnglogo,carMinPrice:(u.minprice/1e4).toFixed(2),carMaxPrice:(u.maxprice/1e4).toFixed(2)},t.next=12;break;case 10:t.prev=10,t.t0=t.catch(2);case 12:if(!o||!o.seriesId){t.next=24;break}return t.prev=13,t.next=16,n.getOpenSpecDetail({seriesid:s});case 16:d=t.sent,p=d.result.specitems,l=p[0],o=e(e({},o),{},{specId:l.id,specName:l.name,carPrice:i.default.handlePriceSection(l.minprice,l.maxprice)}),t.next=24;break;case 22:t.prev=22,t.t1=t.catch(13);case 24:if(o){t.next=27;break}return a.setData({networkAwait:!1,networkFailed:!0}),t.abrupt("return");case 27:a.setData({carInfo:o},(function(){a.getReleaseId()}));case 28:case"end":return t.stop()}}),r,null,[[2,10],[13,22]])})))()},getSeriesByBrandUser:function(){var a=this;return r(t().mark((function r(){var s,i,o,c,u,d,p,l,f,h,I,b;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=a.data,i=s.brandId,o=s.factoryId,c=0,u=0,d=null,t.prev=3,t.next=6,n.getOpenSeriesLoveLevelTypeList({brandId:i,factoryId:o});case 6:p=t.sent,c=p.result[0].id,t.next=13;break;case 10:t.prev=10,t.t0=t.catch(3),console.log("getOpenSeriesLoveLevelTypeList",t.t0);case 13:if(c){t.next=15;break}return t.abrupt("return",!1);case 15:return t.prev=15,t.next=18,n.getOpenSeriesLoveLevelTypeDetailList({levelTypeId:c});case 18:l=t.sent,f=l.result[0],u=f.seriesId,d={brandId:i,seriesId:f.seriesId,seriesName:f.seriesName,carImage:f.seriesPic,carMinPrice:(f.minprice/1e4).toFixed(2),carMaxPrice:(f.maxprice/1e4).toFixed(2)},t.next=26;break;case 24:t.prev=24,t.t1=t.catch(15);case 26:if(!d||!d.seriesId){t.next=38;break}return t.prev=27,t.next=30,n.getOpenSpecDetail({seriesid:u});case 30:h=t.sent,I=h.result.specitems,b=I[0],d=e(e({},d),{},{specId:b.id,specName:b.name}),t.next=38;break;case 36:t.prev=36,t.t2=t.catch(27);case 38:if(d){t.next=41;break}return a.setData({seriesId:u,networkAwait:!1,networkFailed:!0}),t.abrupt("return");case 41:a.setData({seriesId:u,carInfo:d},(function(){a.getReleaseId()}));case 42:case"end":return t.stop()}}),r,null,[[3,10],[15,24],[27,36]])})))()},getBaseData:function(){var e=this;return r(t().mark((function r(){var a,n,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.data,n=a.brandId,!a.seriesId){t.next=6;break}return t.next=4,e.getSeries();case 4:t.next=9;break;case 6:if(!n){t.next=9;break}return t.next=9,e.getSeriesByBrandUser();case 9:return t.prev=9,t.next=12,o.default.getArea();case 12:s=t.sent,e.setData({cityInfo:{cityId:s.cityid,cityName:s.cityname}}),t.next=18;break;case 16:t.prev=16,t.t0=t.catch(9);case 18:return t.next=20,e.getDealerIds();case 20:return t.next=22,e.getInquiryConfigs();case 22:case"end":return t.stop()}}),r,null,[[9,16]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/follow-pop/index.js'});require("factory-package/components/follow-pop/index.js");$gwx12_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_4 || [];
function gz$gwx12_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'jumpClick'])
Z([3,'card'])
Z([[6],[[7],[3,'itemdata']],[3,'author']])
Z([[6],[[7],[3,'itemdata']],[3,'badgeName']])
Z([[6],[[7],[3,'itemdata']],[3,'isCarOwner']])
Z([[6],[[7],[3,'itemdata']],[3,'carOwnerSpecName']])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'kouBeiInfoMedal']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'kouBeiInfoMedal']],[1,2]])
Z([[6],[[7],[3,'itemdata']],[3,'liveIsReproduce']])
Z([[6],[[7],[3,'itemdata']],[3,'isTopic']])
Z([[6],[[7],[3,'itemdata']],[3,'extInfo']])
Z([3,'camp__balance'])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'extInfo']],[3,'best']])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'extInfo']],[3,'wost']])
Z([[2,'&&'],[[6],[[7],[3,'itemdata']],[3,'images']],[[6],[[6],[[7],[3,'itemdata']],[3,'images']],[3,'length']]])
Z([a,[3,'card__images '],[[12],[[6],[[7],[3,'util']],[3,'handleCardImageClass']],[[5],[[6],[[6],[[7],[3,'itemdata']],[3,'images']],[3,'length']]]]])
Z([[6],[[7],[3,'itemdata']],[3,'images']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([[6],[[7],[3,'itemdata']],[3,'isVideo']])
Z([[6],[[7],[3,'itemdata']],[3,'isLive']])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'liveStatus']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'liveStatus']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'liveStatus']],[1,2]])
Z([3,'footer__operate__main'])
Z(z[9])
Z([[2,'&&'],[[6],[[7],[3,'itemdata']],[3,'isLive']],[[2,'==='],[[6],[[7],[3,'itemdata']],[3,'liveStatus']],[1,0]]])
Z([3,'footer__operate__right'])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'realtimeData']],[3,'commentCount']])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'realtimeData']],[3,'likeCount']])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'realtimeData']],[3,'viewCount']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_4=true;
var x=['./factory-package/components/list-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_4_1()
var o6=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,2,e,s,gg)){f7.wxVkey=1
var cAB=_v()
_(f7,cAB)
if(_oz(z,3,e,s,gg)){cAB.wxVkey=1
}
cAB.wxXCkey=1
}
var c8=_v()
_(o6,c8)
if(_oz(z,4,e,s,gg)){c8.wxVkey=1
var oBB=_v()
_(c8,oBB)
if(_oz(z,5,e,s,gg)){oBB.wxVkey=1
}
var lCB=_v()
_(c8,lCB)
if(_oz(z,6,e,s,gg)){lCB.wxVkey=1
}
var aDB=_v()
_(c8,aDB)
if(_oz(z,7,e,s,gg)){aDB.wxVkey=1
}
oBB.wxXCkey=1
lCB.wxXCkey=1
aDB.wxXCkey=1
}
else if(_oz(z,8,e,s,gg)){c8.wxVkey=2
}
else if(_oz(z,9,e,s,gg)){c8.wxVkey=3
}
else{c8.wxVkey=4
}
var h9=_v()
_(o6,h9)
if(_oz(z,10,e,s,gg)){h9.wxVkey=1
var tEB=_n('view')
_rz(z,tEB,'class',11,e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,12,e,s,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(tEB,bGB)
if(_oz(z,13,e,s,gg)){bGB.wxVkey=1
}
eFB.wxXCkey=1
bGB.wxXCkey=1
_(h9,tEB)
}
var o0=_v()
_(o6,o0)
if(_oz(z,14,e,s,gg)){o0.wxVkey=1
var oHB=_n('view')
_rz(z,oHB,'class',15,e,s,gg)
var fKB=_v()
_(oHB,fKB)
var cLB=function(oNB,hMB,cOB,gg){
var lQB=_v()
_(cOB,lQB)
if(_oz(z,18,oNB,hMB,gg)){lQB.wxVkey=1
}
lQB.wxXCkey=1
return cOB
}
fKB.wxXCkey=2
_2z(z,16,cLB,e,s,gg,fKB,'item','index','index')
var xIB=_v()
_(oHB,xIB)
if(_oz(z,19,e,s,gg)){xIB.wxVkey=1
}
var oJB=_v()
_(oHB,oJB)
if(_oz(z,20,e,s,gg)){oJB.wxVkey=1
var aRB=_v()
_(oJB,aRB)
if(_oz(z,21,e,s,gg)){aRB.wxVkey=1
}
var tSB=_v()
_(oJB,tSB)
if(_oz(z,22,e,s,gg)){tSB.wxVkey=1
}
var eTB=_v()
_(oJB,eTB)
if(_oz(z,23,e,s,gg)){eTB.wxVkey=1
}
aRB.wxXCkey=1
tSB.wxXCkey=1
eTB.wxXCkey=1
}
xIB.wxXCkey=1
oJB.wxXCkey=1
_(o0,oHB)
}
var bUB=_n('view')
_rz(z,bUB,'class',24,e,s,gg)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,25,e,s,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(bUB,xWB)
if(_oz(z,26,e,s,gg)){xWB.wxVkey=1
}
else{xWB.wxVkey=2
var oXB=_n('view')
_rz(z,oXB,'class',27,e,s,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,28,e,s,gg)){fYB.wxVkey=1
}
var cZB=_v()
_(oXB,cZB)
if(_oz(z,29,e,s,gg)){cZB.wxVkey=1
}
var h1B=_v()
_(oXB,h1B)
if(_oz(z,30,e,s,gg)){h1B.wxVkey=1
}
fYB.wxXCkey=1
cZB.wxXCkey=1
h1B.wxXCkey=1
_(xWB,oXB)
}
oVB.wxXCkey=1
xWB.wxXCkey=1
_(o6,bUB)
f7.wxXCkey=1
c8.wxXCkey=1
h9.wxXCkey=1
o0.wxXCkey=1
_(r,o6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/list-card/index.wxml'] = [$gwx12_XC_4, './factory-package/components/list-card/index.wxml'];else __wxAppCode__['factory-package/components/list-card/index.wxml'] = $gwx12_XC_4( './factory-package/components/list-card/index.wxml' );
	;__wxRoute = "factory-package/components/list-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/list-card/index.js";define("factory-package/components/list-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../utils/debounce"))&&e.__esModule?e:{default:e};Component({properties:{customtap:Boolean,itemdata:{type:Object,value:null}},data:{},methods:{jumpClick:(0,t.default)((function(){var e=this.data,t=e.customtap,a=e.itemdata;if(t)this.triggerEvent("click",a);else{var i=a.jumpUrl;i&&wx.navigateTo({url:i,fail:function(e){"navigateTo:fail webview count limit exceed"===e.errMsg&&wx.redirectTo({url:i})}})}}),300)}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/list-card/index.js'});require("factory-package/components/list-card/index.js");$gwx12_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_5 || [];
function gz$gwx12_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_5=true;
var x=['./factory-package/components/list-load-more/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_5_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/list-load-more/index.wxml'] = [$gwx12_XC_5, './factory-package/components/list-load-more/index.wxml'];else __wxAppCode__['factory-package/components/list-load-more/index.wxml'] = $gwx12_XC_5( './factory-package/components/list-load-more/index.wxml' );
	;__wxRoute = "factory-package/components/list-load-more/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/list-load-more/index.js";define("factory-package/components/list-load-more/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isEnd:{type:Boolean,value:!1},loadEnd:{type:Boolean,value:!1},endText:{type:String,value:" ———— 我是有底线的 ———— "}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/list-load-more/index.js'});require("factory-package/components/list-load-more/index.js");$gwx12_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_6 || [];
function gz$gwx12_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_6=true;
var x=['./factory-package/components/main-push-series-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_6_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/main-push-series-card/index.wxml'] = [$gwx12_XC_6, './factory-package/components/main-push-series-card/index.wxml'];else __wxAppCode__['factory-package/components/main-push-series-card/index.wxml'] = $gwx12_XC_6( './factory-package/components/main-push-series-card/index.wxml' );
	;__wxRoute = "factory-package/components/main-push-series-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/main-push-series-card/index.js";define("factory-package/components/main-push-series-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{item:{type:Object,value:{}}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/main-push-series-card/index.js'});require("factory-package/components/main-push-series-card/index.js");$gwx12_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_7 || [];
function gz$gwx12_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'likeClick'])
Z([3,'footer-option'])
Z([[6],[[7],[3,'realtimeData']],[3,'likeCount']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_7=true;
var x=['./factory-package/components/operate-area/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_7_1()
var l5B=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,2,e,s,gg)){a6B.wxVkey=1
}
a6B.wxXCkey=1
_(r,l5B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/operate-area/index.wxml'] = [$gwx12_XC_7, './factory-package/components/operate-area/index.wxml'];else __wxAppCode__['factory-package/components/operate-area/index.wxml'] = $gwx12_XC_7( './factory-package/components/operate-area/index.wxml' );
	;__wxRoute = "factory-package/components/operate-area/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/operate-area/index.js";define("factory-package/components/operate-area/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{realtimeData:{type:Object,value:{commentCount:999,likeCount:999}}},data:{},methods:{likeClick:function(){this.triggerEvent("like")},inquiryTapClick:function(){this.triggerEvent("inquiry")}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/operate-area/index.js'});require("factory-package/components/operate-area/index.js");$gwx12_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_8 || [];
function gz$gwx12_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popDealersItem'])
Z([a,[3,'outlets__item '],[[2,'?:'],[[2,'==='],[[7],[3,'pageName']],[1,'pop']],[1,'pop__item'],[1,'']]])
Z([[6],[[6],[[7],[3,'item']],[3,'dealerInfoBaseOut']],[3,'address']])
Z([[2,'==='],[[7],[3,'pageName']],[1,'list']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_8=true;
var x=['./factory-package/components/outlets-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_8_1()
var e8B=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,2,e,s,gg)){b9B.wxVkey=1
}
var o0B=_v()
_(e8B,o0B)
if(_oz(z,3,e,s,gg)){o0B.wxVkey=1
}
b9B.wxXCkey=1
o0B.wxXCkey=1
_(r,e8B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/outlets-card/index.wxml'] = [$gwx12_XC_8, './factory-package/components/outlets-card/index.wxml'];else __wxAppCode__['factory-package/components/outlets-card/index.wxml'] = $gwx12_XC_8( './factory-package/components/outlets-card/index.wxml' );
	;__wxRoute = "factory-package/components/outlets-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/outlets-card/index.js";define("factory-package/components/outlets-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../utils/debounce"))&&e.__esModule?e:{default:e};Component({properties:{item:{type:Object,value:{}},pageName:{type:String,value:"list"}},data:{},methods:{popDealersItem:(0,t.default)((function(){var e=this.data,t=e.item;"list"!==e.pageName&&this.triggerEvent("dealer",t)}),300),phoneCallTap:(0,t.default)((function(e){if(getApp().AH_STAT.Event.stat("evt","click","auto_factory_servicenet_call_click"),getApp().globalIsPc())wx.showToast({icon:"none",title:"请在移动端使用该功能"});else{var t=e.currentTarget.dataset.item;wx.makePhoneCall({phoneNumber:t.dealerInfoBaseOut.appSellPhone})}})),yysjTap:(0,t.default)((function(e){"list"===this.data.pageName&&this.triggerEvent("inquiry")}),300)}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/outlets-card/index.js'});require("factory-package/components/outlets-card/index.js");$gwx12_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_9 || [];
function gz$gwx12_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'popupShow']])
Z(z[0])
Z([[7],[3,'animationData']])
Z([3,'clickContent'])
Z([3,'popup animation--positon'])
Z([a,[3,'height: '],[[7],[3,'height']]])
Z([[2,'||'],[[7],[3,'title']],[[2,'!'],[[7],[3,'hiddenCloseIcon']]]])
Z([3,'noop'])
Z([3,'popup__top'])
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_9=true;
var x=['./factory-package/components/popup-bottom/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_9_1()
var oBC=_v()
_(r,oBC)
if(_oz(z,0,e,s,gg)){oBC.wxVkey=1
}
var fCC=_v()
_(r,fCC)
if(_oz(z,1,e,s,gg)){fCC.wxVkey=1
var cDC=_mz(z,'view',['animation',2,'catchtap',1,'class',2,'style',3],[],e,s,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,6,e,s,gg)){hEC.wxVkey=1
var oFC=_mz(z,'view',['catchtouchmove',7,'class',1],[],e,s,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,9,e,s,gg)){cGC.wxVkey=1
}
cGC.wxXCkey=1
_(hEC,oFC)
}
var oHC=_n('slot')
_(cDC,oHC)
hEC.wxXCkey=1
_(fCC,cDC)
}
oBC.wxXCkey=1
fCC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/popup-bottom/index.wxml'] = [$gwx12_XC_9, './factory-package/components/popup-bottom/index.wxml'];else __wxAppCode__['factory-package/components/popup-bottom/index.wxml'] = $gwx12_XC_9( './factory-package/components/popup-bottom/index.wxml' );
	;__wxRoute = "factory-package/components/popup-bottom/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/popup-bottom/index.js";define("factory-package/components/popup-bottom/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../utils/commonAnimation"))&&t.__esModule?t:{default:t};Component({properties:{height:{type:String,value:"70%"},title:{type:String,value:""},hiddenCloseIcon:{type:Boolean,value:!1},popupShow:{type:Boolean,value:!1,observer:function(t){this.setLayer(t)}}},data:{contentShow:!1},methods:{noop:function(){},openPopup:function(){this.setLayer(!0)},closePopup:function(){this.setLayer(!1)},setLayer:function(t){var o,n=this;o=e.default.relatedShow(t),t?this.setData({popupShow:t},(function(){n.setData({animationData:o})})):this.setData({animationData:o},(function(){n.triggerEvent("hide"),setTimeout((function(){n.setData({popupShow:t})}),220)}))},popupExecutiveProcess:function(t){var e=this;t?this.setData({popupShow:t,contentShow:t}):this.setData({contentShow:t},(function(){setTimeout((function(){e.setData({popupShow:t})}),300)}))},clickContent:function(){}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/popup-bottom/index.js'});require("factory-package/components/popup-bottom/index.js");$gwx12_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_10 || [];
function gz$gwx12_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_10=true;
var x=['./factory-package/components/popup-overlay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_10_1()
var aJC=_n('slot')
_(r,aJC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/popup-overlay/index.wxml'] = [$gwx12_XC_10, './factory-package/components/popup-overlay/index.wxml'];else __wxAppCode__['factory-package/components/popup-overlay/index.wxml'] = $gwx12_XC_10( './factory-package/components/popup-overlay/index.wxml' );
	;__wxRoute = "factory-package/components/popup-overlay/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/popup-overlay/index.js";define("factory-package/components/popup-overlay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/popup-overlay/index.js'});require("factory-package/components/popup-overlay/index.js");$gwx12_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_11 || [];
function gz$gwx12_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'筛选城市'])
Z([3,'scroll__view__block'])
Z([[2,'||'],[[7],[3,'cityInfo']],[[6],[[7],[3,'cityInfo']],[3,'cityName']]])
Z([3,'onScroll'])
Z([3,'scroll__view'])
Z([a,[3,'into-target-'],[[7],[3,'currentLetter']]])
Z([1,true])
Z([1,false])
Z([[7],[3,'cityList']])
Z([3,'index'])
Z([[2,'!=='],[[7],[3,'index']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_11=true;
var x=['./factory-package/components/select-city/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_11_1()
var eLC=_mz(z,'pop-up',['popupShow',0,'title',1],[],e,s,gg)
var bMC=_n('view')
_rz(z,bMC,'class',2,e,s,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,3,e,s,gg)){oNC.wxVkey=1
}
var xOC=_mz(z,'scroll-view',['enhanced',-1,'bindscroll',4,'class',1,'scrollIntoView',2,'scrollY',3,'showScrollbar',4],[],e,s,gg)
var oPC=_v()
_(xOC,oPC)
var fQC=function(hSC,cRC,oTC,gg){
var oVC=_v()
_(oTC,oVC)
if(_oz(z,11,hSC,cRC,gg)){oVC.wxVkey=1
}
oVC.wxXCkey=1
return oTC
}
oPC.wxXCkey=2
_2z(z,9,fQC,e,s,gg,oPC,'item','index','index')
_(bMC,xOC)
oNC.wxXCkey=1
_(eLC,bMC)
_(r,eLC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/select-city/index.wxml'] = [$gwx12_XC_11, './factory-package/components/select-city/index.wxml'];else __wxAppCode__['factory-package/components/select-city/index.wxml'] = $gwx12_XC_11( './factory-package/components/select-city/index.wxml' );
	;__wxRoute = "factory-package/components/select-city/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/select-city/index.js";define("factory-package/components/select-city/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Objectvalues");var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=u(require("../../../utils/debounce")),n=u(require("../../../utils/throttle")),i=u(require("../../../service/location")),a=function(t,e){if(!e&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var r=c(e);if(r&&r.has(t))return r.get(t);var n={},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var a in t)if("default"!==a&&Object.prototype.hasOwnProperty.call(t,a)){var u=i?Object.getOwnPropertyDescriptor(t,a):null;u&&(u.get||u.set)?Object.defineProperty(n,a,u):n[a]=t[a]}n.default=t,r&&r.set(t,n);return n}(require("../../utils/api"));function c(t){if("function"!=typeof WeakMap)return null;var e=new WeakMap,r=new WeakMap;return(c=function(t){return t?r:e})(t)}function u(t){return t&&t.__esModule?t:{default:t}}var o=0,s=[],l=[],f="";Component({properties:{},data:{cityList:[],letterArray:[],currentLetter:"top",currentLetterIndex:0,touching:!1,_setLetter:!1,show:!1},methods:{showLayer:function(){this.setData({show:!0}),this.getCityGroup(),this.data.cityInfo||this.getCurrentCity()},hideLayer:function(){this.setData({show:!1})},getCurrentCity:function(){var r=this;return e(t().mark((function e(){var n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,i.default.getArea(!0);case 2:n=t.sent,r.setData({cityInfo:{homeCityId:n.cityid,cityName:n.cityname,latGaode:n.latitude,longGaode:n.longitude}});case 4:case"end":return t.stop()}}),e)})))()},currentCityTap:(0,r.default)(e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:wx.showLoading({title:"loading"}),this.getCurrentCity(),wx.hideLoading();case 3:case"end":return t.stop()}}),e,this)}))),300),selectCurrentCityClick:(0,r.default)((function(t){getApp().AH_STAT.Event.stat("evt","click","auto_factory_selectcity_click"),this.triggerEvent("select",this.data.cityInfo)}),300),selectCity:(0,r.default)((function(t){getApp().AH_STAT.Event.stat("evt","click","auto_factory_selectcity_click");var e=t.currentTarget.dataset.item;this.triggerEvent("select",e)}),300),getCityGroup:function(){var r=this;return e(t().mark((function e(){var n,i,c,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,a.getOpenCityGroupList();case 3:n=t.sent,i=n.result,c=Object.keys(i).map((function(t){return t})),u=(u=Object.values(i)).map((function(t,e){return{letter:c[e],cityInfo:t}})),r.setData({letterArray:c,cityList:u},(function(){setTimeout((function(){r.letterElementData()}),200)})),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(0),console.log(t.t0);case 14:case"end":return t.stop()}}),e,null,[[0,11]])})))()},letterElementData:function(){var t=this.data.letterArray,e=wx.createSelectorQuery().in(this);e.select("#into-target-top").boundingClientRect(),e.selectAll(".city__list__block__top").boundingClientRect(),e.select("#letter").boundingClientRect(),e.exec((function(e){e[0]&&(o=e[0].top),e[1]&&e[1].length>0&&(s=e[1].map((function(t){return t.top-60}))).unshift(e[0].top);var r=e[2].top;r-=18;for(var n=0,i=[],a=0;a<t.length;a++)n=r+=18,i[a]=n;l=i}))},onScroll:function(t){var e=this.data,r=e.touching,n=e._setLetter;if(!r&&!n){for(var i=t.detail.scrollTop+o,a=0,c=0;c<=s.length&&(a=c?c-1:c,!(i<s[c]));c++);this.setData({currentLetterIndex:a})}},clickLetter:function(t){var e=this;this.data._setLetter=!0;var r=this.data,n=r.letterArray,i=r.currentLetterIndex,a=t.currentTarget.dataset.index;if(i!=a){var c=n[a];this.setData({currentLetterIndex:a,currentLetter:c},(function(){setTimeout((function(){e.data._setLetter=!1}),100)}))}},touchStart:function(t){f&&clearTimeout(f),this.data.touchStart=!0},touchMove:(0,n.default)((function(t){this.data.touchStart=!1,this.data.touching=!0;for(var e,r=this.data,n=r.currentLetterIndex,i=r.letterArray,a=t.changedTouches[0].clientY,c=0;c<l.length;c++)a>=l[c]&&(e=c);(e||0===e)&&e!=n&&this.setData({currentLetterIndex:e,currentLetter:i[e]})}),50),touchEnd:function(t){var e=this;if(this.data.touchStart)return this.clickLetter(t),void(this.data.touchStart=!1);f=setTimeout((function(){clearTimeout(f),e.data.touching=!1,e.setData({touching:!1})}),800)}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/select-city/index.js'});require("factory-package/components/select-city/index.js");$gwx12_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_12 || [];
function gz$gwx12_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'试驾网点'])
Z([3,'onReachBottom'])
Z([3,'scroll__view'])
Z([1,true])
Z([3,'scroll__view__block'])
Z([[6],[[7],[3,'dealer']],[3,'list']])
Z([3,'index'])
Z([3,'switchDealer'])
Z([[7],[3,'item']])
Z([3,'pop'])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'dealer']],[3,'list']],[3,'length']],[1,0]],[[6],[[7],[3,'dealer']],[3,'pageEnd']]])
Z([3,'暂无试驾网点'])
Z([[2,'>'],[[6],[[6],[[7],[3,'dealer']],[3,'list']],[3,'length']],[1,5]])
Z([[6],[[7],[3,'dealer']],[3,'pageEnd']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_12=true;
var x=['./factory-package/components/select-dealers/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_12_1()
var aXC=_mz(z,'pop-up',['popupShow',0,'title',1],[],e,s,gg)
var tYC=_mz(z,'scroll-view',['bindscrolltolower',2,'class',1,'scrollY',2],[],e,s,gg)
var eZC=_n('view')
_rz(z,eZC,'class',5,e,s,gg)
var o2C=_v()
_(eZC,o2C)
var x3C=function(f5C,o4C,c6C,gg){
var o8C=_mz(z,'outlets-card',['bind:dealer',8,'item',1,'pageName',2],[],f5C,o4C,gg)
_(c6C,o8C)
return c6C
}
o2C.wxXCkey=4
_2z(z,6,x3C,e,s,gg,o2C,'item','index','index')
var b1C=_v()
_(eZC,b1C)
if(_oz(z,11,e,s,gg)){b1C.wxVkey=1
var c9C=_n('listNodata')
_rz(z,c9C,'text',12,e,s,gg)
_(b1C,c9C)
}
else if(_oz(z,13,e,s,gg)){b1C.wxVkey=2
var o0C=_n('app-load-more')
_rz(z,o0C,'loadEnd',14,e,s,gg)
_(b1C,o0C)
}
b1C.wxXCkey=1
b1C.wxXCkey=3
b1C.wxXCkey=3
_(tYC,eZC)
_(aXC,tYC)
_(r,aXC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/select-dealers/index.wxml'] = [$gwx12_XC_12, './factory-package/components/select-dealers/index.wxml'];else __wxAppCode__['factory-package/components/select-dealers/index.wxml'] = $gwx12_XC_12( './factory-package/components/select-dealers/index.wxml' );
	;__wxRoute = "factory-package/components/select-dealers/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/select-dealers/index.js";define("factory-package/components/select-dealers/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=o(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var s=n?Object.getOwnPropertyDescriptor(e,i):null;s&&(s.get||s.set)?Object.defineProperty(a,i,s):a[i]=e[i]}a.default=e,r&&r.set(e,a);return a}(require("../../utils/api")),i=(e=require("../../../utils/debounce"))&&e.__esModule?e:{default:e};function o(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(o=function(e){return e?r:t})(e)}Component({properties:{cityInfo:{type:Object,value:null},seriesId:{type:Number,value:0},factoryId:{type:Number,value:0},factoryUserId:{type:Number,value:0}},data:{dealer:{list:[],pageIndex:1,pageSize:10,orderType:0,pageEnd:!1}},methods:{showLayer:function(){var e=this;this.setData({show:!0,dealer:{list:[],pageIndex:1,pageSize:10,orderType:0,pageEnd:!1}},(function(){e.getDealerList(0)}))},hideLayer:function(){this.setData({show:!1})},onReachBottom:function(e){var t=this,n=this.data.dealer,i=n.pageEnd,o=n.pageIndex;i||this.setData({"dealer.pageEnd":!1,"dealer.pageIndex":o+1},a(r().mark((function e(){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getDealerList();case 2:case"end":return e.stop()}}),e)}))))},switchDealer:(0,i.default)((function(e){var t=e.detail;this.triggerEvent("dealer",t)}),300),getDealerList:function(){var e=arguments,i=this;return a(r().mark((function a(){var o,s,u,d,l,c,p,f,g,y,h,v,b,I,w,m,x,k,D,O,E,j,L,q,M,P;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(o=e.length>0&&void 0!==e[0]?e[0]:1,s=i.data,u=s.cityInfo,d=u.cityId,l=u.latitude,c=u.longitude,p=s.seriesId,f=s.factoryId,g=s.factoryUserId,y=s.dealer,h=y.list,v=y.pageIndex,b=y.pageSize,I=y.orderType,w=y.pageEnd,m=v,x=h,k=w,o||(m=1,x=[],k=!1),!k){r.next=8;break}return r.abrupt("return",!1);case 8:return r.prev=8,D={seriesId:p,factoryId:f,factoryUserId:g,cityId:d,orderType:I,pageIndex:m,pageSize:b},l&&c&&(D.lon=c,D.lat=l),r.next=13,n.getOpenSeriesLoveInfoListByConfig(D);case 13:if((O=r.sent).result){r.next=16;break}throw O;case 16:E=O.result,j=E.list,L=E.rowcount,q=j.map((function(e){return e.distance&&(e.distance=e.distance>1e3?"999km+":e.distance.toFixed(2)+"km"),e})),M=[].concat(t(x),t(q)),P=M.length===L,i.setData({"dealer.list":M,"dealer.pageEnd":P,networkFailed:!1}),r.next=27;break;case 23:r.prev=23,r.t0=r.catch(8),console.log("error",r.t0),i.setData({"dealer.list":m>1?h:[],"dealer.pageEnd":!0,networkFailed:!0});case 27:return r.prev=27,i.setData({networkAwait:!1}),r.finish(27);case 30:case"end":return r.stop()}}),a,null,[[8,23,27,30]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/select-dealers/index.js'});require("factory-package/components/select-dealers/index.js");$gwx12_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_13 || [];
function gz$gwx12_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'选择车系'])
Z([3,'content'])
Z([[7],[3,'currentKey']])
Z([3,'onTabChange'])
Z([3,'#111E36'])
Z([[7],[3,'tabList']])
Z([1,false])
Z([3,'content__list'])
Z([[7],[3,'seriesInfo']])
Z([3,'index'])
Z([3,'clickSeriesItem'])
Z([3,'content__list__item'])
Z([[7],[3,'item']])
Z(z[13])
Z([[2,'==='],[[6],[[7],[3,'seriesInfo']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_13=true;
var x=['./factory-package/components/select-series/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_13_1()
var aBD=_mz(z,'pop-up',['popupShow',0,'title',1],[],e,s,gg)
var tCD=_n('view')
_rz(z,tCD,'class',2,e,s,gg)
var eDD=_mz(z,'app-tab-list',['slide',-1,'activeTab',3,'bind:switch',1,'tabActiveTextColor',2,'tabs',3,'underline',4],[],e,s,gg)
_(tCD,eDD)
var bED=_n('view')
_rz(z,bED,'class',8,e,s,gg)
var xGD=_v()
_(bED,xGD)
var oHD=function(cJD,fID,hKD,gg){
var cMD=_mz(z,'view',['bindtap',11,'class',1,'data-item',2],[],cJD,fID,gg)
var oND=_n('series-card')
_rz(z,oND,'item',14,cJD,fID,gg)
_(cMD,oND)
_(hKD,cMD)
return hKD
}
xGD.wxXCkey=4
_2z(z,9,oHD,e,s,gg,xGD,'item','index','index')
var oFD=_v()
_(bED,oFD)
if(_oz(z,15,e,s,gg)){oFD.wxVkey=1
var lOD=_n('app-nodata')
_(oFD,lOD)
}
oFD.wxXCkey=1
oFD.wxXCkey=3
_(tCD,bED)
_(aBD,tCD)
_(r,aBD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/select-series/index.wxml'] = [$gwx12_XC_13, './factory-package/components/select-series/index.wxml'];else __wxAppCode__['factory-package/components/select-series/index.wxml'] = $gwx12_XC_13( './factory-package/components/select-series/index.wxml' );
	;__wxRoute = "factory-package/components/select-series/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/select-series/index.js";define("factory-package/components/select-series/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=i(t);if(r&&r.has(e))return r.get(e);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var s in e)if("default"!==s&&Object.prototype.hasOwnProperty.call(e,s)){var u=a?Object.getOwnPropertyDescriptor(e,s):null;u&&(u.get||u.set)?Object.defineProperty(n,s,u):n[s]=e[s]}n.default=e,r&&r.set(e,n);return n}(require("../../utils/api")),n=s(require("../../utils/util")),a=s(require("../../../utils/debounce"));function s(e){return e&&e.__esModule?e:{default:e}}function i(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(i=function(e){return e?r:t})(e)}Component({properties:{brandId:{type:Number,value:0},factoryId:{type:Number,value:0}},data:{tabList:[],currentKey:"",seriesInfo:[],show:!1,scrollTop:0},methods:{showLayer:function(){this.setData({show:!0}),this.getSeriesTypeList()},hideLayer:function(){this.setData({show:!1})},getSeriesTypeList:function(){var n=this;return t(e().mark((function a(){var s,i,u,o;return e().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return s=n.data,i=s.brandId,u=s.factoryId,a.prev=1,a.next=4,r.getOpenSeriesLoveLevelTypeList({brandId:i,factoryId:u});case 4:(o=a.sent).result.map((function(e){e.tabName=e.typeName,e.key=e.id})),n.setData({tabList:o.result,currentKey:o.result[0].id},t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.seriesList();case 2:case"end":return e.stop()}}),t)})))),a.next=12;break;case 9:a.prev=9,a.t0=a.catch(1),console.log(a.t0);case 12:case"end":return a.stop()}}),a,null,[[1,9]])})))()},seriesList:function(){var a=this;return t(e().mark((function t(){var s,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=a.data.currentKey,e.prev=1,e.next=4,r.getOpenSeriesLoveLevelTypeDetailList({levelTypeId:s});case 4:(i=e.sent).result.map((function(e){return e.seriesPrice=n.default.handlePriceSection(e.minprice,e.maxprice),e})),a.setData({seriesInfo:i.result}),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(1),console.log("error",e.t0);case 12:case"end":return e.stop()}}),t,null,[[1,9]])})))()},clickSeriesItem:(0,a.default)((function(e){var t=e.currentTarget.dataset.item;this.triggerEvent("series",t)}),300),onTabChange:(0,a.default)((function(r){var n=this,a=r.detail.obj.key;this.setData({currentKey:a,scrollTop:0},t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.seriesList();case 2:case"end":return e.stop()}}),t)}))))}),300)}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/select-series/index.js'});require("factory-package/components/select-series/index.js");$gwx12_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_14 || [];
function gz$gwx12_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tabs']])
Z([3,'index'])
Z([3,'navClick'])
Z([a,[3,'tabs__item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[7],[3,'activeTab']]],[1,'tabs__item--active'],[1,'']]])
Z([[7],[3,'item']])
Z([a,[3,'common__'],[[6],[[7],[3,'item']],[3,'id']]])
Z([a,[3,'color: '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[7],[3,'activeTab']]],[[7],[3,'tabActiveTextColor']],[[7],[3,'tabInactiveTextColor']]],[3,';']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[7],[3,'activeTab']]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_14=true;
var x=['./factory-package/components/tab-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_14_1()
var tQD=_v()
_(r,tQD)
var eRD=function(oTD,bSD,xUD,gg){
var fWD=_mz(z,'view',['bindtap',2,'class',1,'data-obj',2,'id',3,'style',4],[],oTD,bSD,gg)
var cXD=_v()
_(fWD,cXD)
if(_oz(z,7,oTD,bSD,gg)){cXD.wxVkey=1
}
cXD.wxXCkey=1
_(xUD,fWD)
return xUD
}
tQD.wxXCkey=2
_2z(z,0,eRD,e,s,gg,tQD,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/tab-list/index.wxml'] = [$gwx12_XC_14, './factory-package/components/tab-list/index.wxml'];else __wxAppCode__['factory-package/components/tab-list/index.wxml'] = $gwx12_XC_14( './factory-package/components/tab-list/index.wxml' );
	;__wxRoute = "factory-package/components/tab-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/tab-list/index.js";define("factory-package/components/tab-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{tabActiveTextColor:{type:String,value:"#111E36"},tabInactiveTextColor:{type:String,value:"#111E36"},tabDisableTextColor:{type:String,value:"#666666"},tabBackgroundColor:{type:String,value:"#ffffff"},tabs:{type:Array,value:[]},activeTab:{type:Number,value:0}},data:{},methods:{navClick:function(t){var a=this.data.disCheck,e=t.currentTarget.dataset.obj;if(!e.disable){var i=this.data.activeTab;e.id!==i&&(this.triggerEvent("switch",{current:e.id,obj:e}),a||this.setData({activeTab:e.id}))}}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/tab-list/index.js'});require("factory-package/components/tab-list/index.js");$gwx12_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_15 || [];
function gz$gwx12_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hide'])
Z([[7],[3,'show']])
Z([3,'活动规则'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_15=true;
var x=['./factory-package/pages/activity/content-collect/components/activity-explain/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_15_1()
var oZD=_mz(z,'pop-up',['bind:hide',0,'popupShow',1,'title',1],[],e,s,gg)
_(r,oZD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/activity/content-collect/components/activity-explain/index.wxml'] = [$gwx12_XC_15, './factory-package/pages/activity/content-collect/components/activity-explain/index.wxml'];else __wxAppCode__['factory-package/pages/activity/content-collect/components/activity-explain/index.wxml'] = $gwx12_XC_15( './factory-package/pages/activity/content-collect/components/activity-explain/index.wxml' );
	;__wxRoute = "factory-package/pages/activity/content-collect/components/activity-explain/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/activity/content-collect/components/activity-explain/index.js";define("factory-package/pages/activity/content-collect/components/activity-explain/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{richtext:{type:String,value:""}},data:{show:!1},methods:{show:function(){this.setData({show:!0})},hide:function(){this.setData({show:!1})}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/activity/content-collect/components/activity-explain/index.js'});require("factory-package/pages/activity/content-collect/components/activity-explain/index.js");$gwx12_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_16 || [];
function gz$gwx12_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'prizeListArr']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_16=true;
var x=['./factory-package/pages/activity/content-collect/components/block-prize/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_16_1()
var o2D=_v()
_(r,o2D)
if(_oz(z,0,e,s,gg)){o2D.wxVkey=1
}
o2D.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/activity/content-collect/components/block-prize/index.wxml'] = [$gwx12_XC_16, './factory-package/pages/activity/content-collect/components/block-prize/index.wxml'];else __wxAppCode__['factory-package/pages/activity/content-collect/components/block-prize/index.wxml'] = $gwx12_XC_16( './factory-package/pages/activity/content-collect/components/block-prize/index.wxml' );
	;__wxRoute = "factory-package/pages/activity/content-collect/components/block-prize/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/activity/content-collect/components/block-prize/index.js";define("factory-package/pages/activity/content-collect/components/block-prize/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{prizeListArr:{type:Array,value:[]}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/activity/content-collect/components/block-prize/index.js'});require("factory-package/pages/activity/content-collect/components/block-prize/index.js");$gwx12_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_17 || [];
function gz$gwx12_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'baseSet']],[3,'activityTimeline']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_17=true;
var x=['./factory-package/pages/activity/content-collect/components/block-timerline/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_17_1()
var a4D=_v()
_(r,a4D)
if(_oz(z,0,e,s,gg)){a4D.wxVkey=1
}
a4D.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/activity/content-collect/components/block-timerline/index.wxml'] = [$gwx12_XC_17, './factory-package/pages/activity/content-collect/components/block-timerline/index.wxml'];else __wxAppCode__['factory-package/pages/activity/content-collect/components/block-timerline/index.wxml'] = $gwx12_XC_17( './factory-package/pages/activity/content-collect/components/block-timerline/index.wxml' );
	;__wxRoute = "factory-package/pages/activity/content-collect/components/block-timerline/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/activity/content-collect/components/block-timerline/index.js";define("factory-package/pages/activity/content-collect/components/block-timerline/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{baseSet:{type:Object,value:null},timeScheduleObj:{type:Object,value:null}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/activity/content-collect/components/block-timerline/index.js'});require("factory-package/pages/activity/content-collect/components/block-timerline/index.js");$gwx12_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_18 || [];
function gz$gwx12_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[12],[[6],[[7],[3,'wxml']],[3,'setPageBackground']],[[5],[[7],[3,'baseSet']]]])
Z([1,true])
Z(z[2])
Z([[6],[[7],[3,'baseSet']],[3,'activityName']])
Z([[2,'||'],[[6],[[7],[3,'homePageSet']],[3,'isShowShare']],[[6],[[7],[3,'homePageSet']],[3,'isShowRules']]])
Z([3,'container__floats'])
Z([[6],[[7],[3,'homePageSet']],[3,'isShowShare']])
Z([[6],[[7],[3,'homePageSet']],[3,'isShowRules']])
Z([[7],[3,'homePageSet']])
Z([3,'container__main'])
Z([[2,'&&'],[[6],[[7],[3,'homePageSet']],[3,'isShowHeadImg']],[[6],[[7],[3,'homePageSet']],[3,'headImg']]])
Z([[6],[[7],[3,'homePageSet']],[3,'isShowpParticipation']])
Z([[6],[[7],[3,'homePageSet']],[3,'isShowTimeSchedule']])
Z([[7],[3,'baseSet']])
Z([[6],[[7],[3,'homePageSet']],[3,'timeScheduleObj']])
Z([[6],[[7],[3,'homePageSet']],[3,'isShowPrizeList']])
Z([[6],[[6],[[7],[3,'homePageSet']],[3,'prizeListObj']],[3,'prizeListArr']])
Z(z[8])
Z([3,'activityExplain'])
Z([[6],[[6],[[7],[3,'homePageSet']],[3,'rulesObj']],[3,'rulesContent']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_18=true;
var x=['./factory-package/pages/activity/content-collect/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_18_1()
var b7D=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var o0D=_mz(z,'app-navigation',['back',2,'home',1,'title',2],[],e,s,gg)
_(b7D,o0D)
var o8D=_v()
_(b7D,o8D)
if(_oz(z,5,e,s,gg)){o8D.wxVkey=1
var fAE=_n('view')
_rz(z,fAE,'class',6,e,s,gg)
var cBE=_v()
_(fAE,cBE)
if(_oz(z,7,e,s,gg)){cBE.wxVkey=1
}
var hCE=_v()
_(fAE,hCE)
if(_oz(z,8,e,s,gg)){hCE.wxVkey=1
}
cBE.wxXCkey=1
hCE.wxXCkey=1
_(o8D,fAE)
}
var x9D=_v()
_(b7D,x9D)
if(_oz(z,9,e,s,gg)){x9D.wxVkey=1
var oDE=_n('view')
_rz(z,oDE,'class',10,e,s,gg)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,11,e,s,gg)){cEE.wxVkey=1
}
var oFE=_v()
_(oDE,oFE)
if(_oz(z,12,e,s,gg)){oFE.wxVkey=1
}
var lGE=_v()
_(oDE,lGE)
if(_oz(z,13,e,s,gg)){lGE.wxVkey=1
var tIE=_mz(z,'block-timerline',['baseSet',14,'timeScheduleObj',1],[],e,s,gg)
_(lGE,tIE)
}
var aHE=_v()
_(oDE,aHE)
if(_oz(z,16,e,s,gg)){aHE.wxVkey=1
var eJE=_n('block-prize')
_rz(z,eJE,'prizeListArr',17,e,s,gg)
_(aHE,eJE)
}
cEE.wxXCkey=1
oFE.wxXCkey=1
lGE.wxXCkey=1
lGE.wxXCkey=3
aHE.wxXCkey=1
aHE.wxXCkey=3
_(x9D,oDE)
}
o8D.wxXCkey=1
x9D.wxXCkey=1
x9D.wxXCkey=3
_(r,b7D)
var e6D=_v()
_(r,e6D)
if(_oz(z,18,e,s,gg)){e6D.wxVkey=1
var bKE=_mz(z,'activity-explain',['id',19,'richtext',1],[],e,s,gg)
_(e6D,bKE)
}
e6D.wxXCkey=1
e6D.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/activity/content-collect/index.wxml'] = [$gwx12_XC_18, './factory-package/pages/activity/content-collect/index.wxml'];else __wxAppCode__['factory-package/pages/activity/content-collect/index.wxml'] = $gwx12_XC_18( './factory-package/pages/activity/content-collect/index.wxml' );
	;__wxRoute = "factory-package/pages/activity/content-collect/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/activity/content-collect/index.js";define("factory-package/pages/activity/content-collect/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=l(require("../../../../utils/debounce")),a=l(require("../../../../utils/dayjs")),n=l(require("../../../utils/util")),o=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=c(t);if(r&&r.has(e))return r.get(e);var i={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if("default"!==n&&Object.prototype.hasOwnProperty.call(e,n)){var o=a?Object.getOwnPropertyDescriptor(e,n):null;o&&(o.get||o.set)?Object.defineProperty(i,n,o):i[n]=e[n]}i.default=e,r&&r.set(e,i);return i}(require("../../../utils/api")),u=l(require("../../../utils/px2rpx"));function c(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(c=function(e){return e?r:t})(e)}function l(e){return e&&e.__esModule?e:{default:e}}Page({data:{activityId:0,preview:0,baseSet:null,childPageSet:null,homePageSet:null},onLoad:function(e){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_factory_content_collect_pv",e);var r=e.preview,i=e.activityId;i?this.setData({preview:r||0,activityId:i||0},(function(){t.getActivityInfo()})):console.error("没传活动ID")},onShareAppMessage:function(){var e=this.data,t=e.activityId,r=e.homePageSet.shareObj,i=n.default.setObj2UrlString({activityId:t,sendfrom:"wechat"});return getApp().globalShareAction({title:r.shareTitle,imageUrl:r.shareImg,path:"/".concat(this.route,"?").concat(i)})},ruleClick:(0,i.default)((function(){this.selectComponent("#activityExplain").show()}),300),getActivityInfo:function(){var i=this;return r(e().mark((function r(){var n,c,l,s,f,p,m,v,d,h,y;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=i.data,c=n.preview,l=n.activityId,e.prev=1,e.next=4,o.getOpenActivityContentInfo({preview:c,activityId:l});case 4:if((s=e.sent).result){e.next=7;break}throw s;case 7:for(h in f=s.result.activityInfo,p=f.config,m=f.config,v=m.baseSet,d=m.homePageSet)d[h].movePx&&(d[h].movePx=(0,u.default)(d[h].movePx));d.isShowTimeSchedule&&(y=(0,a.default)().valueOf(),v.activityTimeline=[{timestamp:(0,a.default)(v.startTime).valueOf(),timeFormat:(0,a.default)(v.startTime).format("M月D日"),timeText:"征集开始"},{timestamp:(0,a.default)(v.endTime).valueOf(),timeFormat:(0,a.default)(v.endTime).format("M月D日"),timeText:"征集结束"},{timestamp:(0,a.default)(v.prizeTime).valueOf(),timeFormat:(0,a.default)(v.prizeTime).format("M月D日"),timeText:"获奖公布"}],v.activitySpeedIndex=v.activityTimeline.filter((function(e){return e.timestamp<=y})).length),i.setData(t(t({},p),{},{baseSet:v,homePageSet:d})),e.next=17;break;case 13:e.prev=13,e.t0=e.catch(1),console.error("活动页",e.t0),e.t0&&e.t0.returncode&&wx.redirectTo({url:"/factory-package/pages/brandspace/index"});case 17:case"end":return e.stop()}}),r,null,[[1,13]])})))()}});
},{isPage:true,isComponent:true,currentFile:'factory-package/pages/activity/content-collect/index.js'});require("factory-package/pages/activity/content-collect/index.js");$gwx12_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_19 || [];
function gz$gwx12_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'navBackgroundRender']])
Z([[7],[3,'navTitleColorRender']])
Z(z[0])
Z([[7],[3,'pageNoData']])
Z([[7],[3,'pageNoDataMessage']])
Z([3,'conten__box'])
Z([[6],[[7],[3,'memberInfo']],[3,'brandUserId']])
Z([[7],[3,'contentType']])
Z([3,'authorId'])
Z([[7],[3,'memberInfo']])
Z([[7],[3,'objectid']])
Z([[8],'wxParseData',[[6],[[7],[3,'article']],[3,'nodes']]])
Z([3,'wxParse'])
Z([[6],[[7],[3,'realtimeData']],[3,'viewCount']])
Z([[6],[[7],[3,'memberInfo']],[3,'isShowUserName']])
Z([[6],[[6],[[7],[3,'recommend']],[3,'list']],[3,'length']])
Z([3,'recommend__list'])
Z([[6],[[7],[3,'recommend']],[3,'list']])
Z([3,'index'])
Z([3,'detailRecommendClick'])
Z(z[0])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[2,'!'],[[6],[[7],[3,'recommend']],[3,'pageEnd']]])
Z([[7],[3,'spacePopInfo']])
Z([3,'getRedpack'])
Z(z[25])
Z(z[8])
Z([3,'followPop'])
Z([3,'inquiryClick'])
Z([3,'likeClick'])
Z([[7],[3,'realtimeData']])
Z([3,'appInquiryId'])
Z([3,'loginSuccess'])
Z([3,'appLogin'])
Z([3,'1000'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_19=true;
var x=['./factory-package/pages/article-detail/index.wxml','../../wxParse/wxParse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_19_1()
var xME=e_[x[0]].i
_ai(xME,x[1],e_,x[0],3,2)
var fOE=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2],[],e,s,gg)
_(r,fOE)
var oNE=_v()
_(r,oNE)
if(_oz(z,4,e,s,gg)){oNE.wxVkey=1
var cPE=_n('page-nodata')
_rz(z,cPE,'text',5,e,s,gg)
_(oNE,cPE)
}
else{oNE.wxVkey=2
var cSE=_n('view')
_rz(z,cSE,'class',6,e,s,gg)
var oTE=_v()
_(cSE,oTE)
if(_oz(z,7,e,s,gg)){oTE.wxVkey=1
var tWE=_mz(z,'article-author',['contentType',8,'id',1,'memberInfo',2,'objectid',3],[],e,s,gg)
_(oTE,tWE)
}
var eXE=_v()
_(cSE,eXE)
var bYE=_oz(z,13,e,s,gg)
var oZE=_gd(x[0],bYE,e_,d_)
if(oZE){
var x1E=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
eXE.wxXCkey=3
oZE(x1E,x1E,eXE,gg)
gg.f=cur_globalf
}
else _w(bYE,x[0],8,468)
var lUE=_v()
_(cSE,lUE)
if(_oz(z,14,e,s,gg)){lUE.wxVkey=1
}
var aVE=_v()
_(cSE,aVE)
if(_oz(z,15,e,s,gg)){aVE.wxVkey=1
}
oTE.wxXCkey=1
oTE.wxXCkey=3
lUE.wxXCkey=1
aVE.wxXCkey=1
_(oNE,cSE)
var hQE=_v()
_(oNE,hQE)
if(_oz(z,16,e,s,gg)){hQE.wxVkey=1
var o2E=_n('view')
_rz(z,o2E,'class',17,e,s,gg)
var c4E=_v()
_(o2E,c4E)
var h5E=function(c7E,o6E,o8E,gg){
var a0E=_mz(z,'list-card',['bind:click',20,'customtap',1,'data-index',2,'itemdata',3],[],c7E,o6E,gg)
_(o8E,a0E)
return o8E
}
c4E.wxXCkey=4
_2z(z,18,h5E,e,s,gg,c4E,'item','index','index')
var f3E=_v()
_(o2E,f3E)
if(_oz(z,24,e,s,gg)){f3E.wxVkey=1
}
f3E.wxXCkey=1
_(hQE,o2E)
}
var oRE=_v()
_(oNE,oRE)
if(_oz(z,25,e,s,gg)){oRE.wxVkey=1
var tAF=_mz(z,'follow-pop',['bind:getRedpack',26,'brandInfo',1,'contentType',2,'id',3],[],e,s,gg)
_(oRE,tAF)
}
var eBF=_mz(z,'operate-area',['bind:inquiry',30,'bind:like',1,'realtimeData',2],[],e,s,gg)
_(oNE,eBF)
var bCF=_n('app-inquiry-factory')
_rz(z,bCF,'id',33,e,s,gg)
_(oNE,bCF)
var oDF=_mz(z,'app-user-login',['bind:success',34,'id',1,'zIndex',2],[],e,s,gg)
_(oNE,oDF)
hQE.wxXCkey=1
hQE.wxXCkey=3
oRE.wxXCkey=1
oRE.wxXCkey=3
}
var xEF=_n('app-privacy-setting')
_rz(z,xEF,'id',37,e,s,gg)
_(r,xEF)
oNE.wxXCkey=1
oNE.wxXCkey=3
oNE.wxXCkey=3
xME.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/article-detail/index.wxml'] = [$gwx12_XC_19, './factory-package/pages/article-detail/index.wxml'];else __wxAppCode__['factory-package/pages/article-detail/index.wxml'] = $gwx12_XC_19( './factory-package/pages/article-detail/index.wxml' );
	;__wxRoute = "factory-package/pages/article-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/article-detail/index.js";define("factory-package/pages/article-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=f(require("../../wxParse/wxParse.js")),a=f(require("../../wxParse/html2json.js")),n=require("../../wxParse/customTool.js"),i=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=p(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var o=n?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(a,i,o):a[i]=e[i]}a.default=e,r&&r.set(e,a);return a}(require("../../utils/api")),o=f(require("../../utils/util")),s=f(require("../../../utils/debounce")),c=f(require("../../helper/contentLike")),d=f(require("../../helper/contentRecommend")),l=f(require("../../helper/scrollChangeNavigation")),u=require("../../utils/constLinkIds");function p(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(p=function(e){return e?r:t})(e)}function f(e){return e&&e.__esModule?e:{default:e}}Page({behaviors:[c.default,d.default,l.default],data:{pageNoData:!1,pageNoDataMessage:"",objectid:0,contentType:0,articleCover:"",articleTitle:"",article:null,memberInfo:null,realtimeData:null,relatedSeries:null},onLoad:function(e){var t=this;e.objectid=e.objectid||e.contentId||e.articleId;var r=e.objectid;getApp().AH_STAT.Event.stat("evt","pv","auto_factory_article_pv",e),this.setData({factoryUserId:e.factoryUserId||0,objectid:r},(function(){t.getDeatil()}))},onShareAppMessage:function(){var e=this.data,t=e.objectid,r=e.articleTitle,a=e.articleCover,n=e.relatedSeries,i=n?n.factoryUserId:0;return{title:r,imageUrl:a,path:"/factory-package/pages/article-detail/index?objectid=".concat(t,"&factoryUserId=").concat(i)}},loginSuccess:function(){this.selectComponent("#authorId").getUserFollowStatus(),this.handleLikeDataReturn();var e=getCurrentPages();e[e.length-1].selectComponent("#followPop").getInquiryConfigs()},getRedpack:function(){this.selectComponent("#authorId").getUserFollowStatus()},inquiryClick:(0,s.default)((function(){var e=this.data,t=e.objectid,r=e.relatedSeries;r?(getApp().AH_STAT.Event.stat("evt","click","auto_zy_wenzhang_dijia_click",{seriesid:r.seriesId,objectid:t}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{brandid:r.brandId,factoryid:r.factoryId,seriesid:r.seriesId,linkid:u.FACTORY_BACKGROUND_DETAIL_LINKID}),this.selectComponent("#appInquiryId").showClick({brandId:r.brandId,factoryId:r.factoryId,seriesId:r.seriesId,linkId:u.FACTORY_BACKGROUND_DETAIL_LINKID})):console.error("没有车系信息")}),300),getDeatil:function(){var s=this;return t(e().mark((function t(){var c,d,l,p,f,I,h,b,v,m,g,y,_,D;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return c=s.data.objectid,e.prev=1,e.next=4,i.getOpenContentDetail({contentId:c});case 4:d=e.sent,l=d.result,p=l.author,f=l.publishDate,I=l.realtimeData,h=l.title,b=l.coverPic,v=l.content,m=l.contentType,g=l.series,y=l.brandUser,_=o.default.viewCountFormat(y.fansCount),D={brandId:y.brandId,factoryId:y.factoryId,brandUserId:y.userId,avatar:y.headImage,nickname:y.nickName,bottomDetail:"".concat(_,"粉丝 · ").concat(o.default.handlePublishTime(f)," · 发布于北京"),isBlueVip:y.approveBrand,isShowUserName:[2,4].includes(m),userName:p.userName},s.setData({contentType:m,memberInfo:D,realtimeData:I,articleTitle:h,articleCover:b,relatedSeries:{brandId:g.brandId,factoryId:g.factoryId,factoryUserId:y.userId,seriesId:g.seriesId},spacePopInfo:{approveBrand:y.approveBrand,headImage:y.headImage,nickName:y.nickName,brandId:g.brandId,factoryId:g.factoryId,seriesId:g.seriesId,linkId:u.FACTORY_ARTICLE_POPUP_LINKID}},(function(){var e=(0,n.removeHtmlUnlawfulContent)(v.contentDetail),t=a.default.html2json(e,"article"),i=(0,n.handleHtml2jsonResult)(t,0,0);r.default.wxParse("article","original",i,s,0),s.handleOtherDataReturn(d.result)})),e.next=15;break;case 11:e.prev=11,e.t0=e.catch(1),console.error(e.t0),s.setData({pageNoData:!0,pageNoDataMessage:e.t0.message});case 15:case"end":return e.stop()}}),t,null,[[1,11]])})))()},handleOtherDataReturn:function(r){var a=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,i.addOpenContentViewCount({contentType:r.contentType,contentId:r.contentId});case 3:e.next=7;break;case 5:e.prev=5,e.t0=e.catch(0);case 7:return e.next=9,a.handleLikeDataReturn();case 9:return e.next=11,a.getRecommendList();case 11:r.series&&r.series.seriesId&&getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{brandid:r.series.brandId,factoryid:r.series.factoryId,seriesid:r.series.seriesId,linkid:u.FACTORY_BACKGROUND_DETAIL_LINKID});case 12:case"end":return e.stop()}}),t,null,[[0,5]])})))()}});
},{isPage:true,isComponent:true,currentFile:'factory-package/pages/article-detail/index.js'});require("factory-package/pages/article-detail/index.js");$gwx12_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_20 || [];
function gz$gwx12_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'navBackgroundRender']])
Z([[7],[3,'navTitleColorRender']])
Z(z[0])
Z([3,'品牌粉丝榜'])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'==='],[[6],[[7],[3,'pageList']],[3,'length']],[1,0]]])
Z([3,'暂无数据'])
Z([[2,'>'],[[6],[[7],[3,'pageList']],[3,'length']],[1,0]])
Z([3,'loginSuccess'])
Z([3,'appLogin'])
Z([3,'1000'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_20=true;
var x=['./factory-package/pages/brandfans/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_20_1()
var hIF=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'title',3],[],e,s,gg)
_(r,hIF)
var fGF=_v()
_(r,fGF)
if(_oz(z,5,e,s,gg)){fGF.wxVkey=1
var oJF=_n('app-nodata')
_rz(z,oJF,'text',6,e,s,gg)
_(fGF,oJF)
}
var cHF=_v()
_(r,cHF)
if(_oz(z,7,e,s,gg)){cHF.wxVkey=1
var cKF=_mz(z,'app-user-login',['bind:success',8,'id',1,'zIndex',2],[],e,s,gg)
_(cHF,cKF)
}
var oLF=_n('app-privacy-setting')
_rz(z,oLF,'id',11,e,s,gg)
_(r,oLF)
fGF.wxXCkey=1
fGF.wxXCkey=3
cHF.wxXCkey=1
cHF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandfans/index.wxml'] = [$gwx12_XC_20, './factory-package/pages/brandfans/index.wxml'];else __wxAppCode__['factory-package/pages/brandfans/index.wxml'] = $gwx12_XC_20( './factory-package/pages/brandfans/index.wxml' );
	;__wxRoute = "factory-package/pages/brandfans/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandfans/index.js";define("factory-package/pages/brandfans/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=c(require("../../../utils/debounce")),o=c(require("../../../service/user")),s=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=i(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if("default"!==o&&Object.prototype.hasOwnProperty.call(e,o)){var s=n?Object.getOwnPropertyDescriptor(e,o):null;s&&(s.get||s.set)?Object.defineProperty(a,o,s):a[o]=e[o]}a.default=e,r&&r.set(e,a);return a}(require("../../utils/api")),u=c(require("../../helper/scrollChangeNavigation"));function i(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(i=function(e){return e?r:t})(e)}function c(e){return e&&e.__esModule?e:{default:e}}Page({behaviors:[u.default],data:{pageIndex:1,pageSize:10,pageList:[],pageEnd:!1},onLoad:function(e){getApp().AH_STAT.Event.stat("evt","pv","auto_factory_brandfans_pv",e),this.getPageList()},onReachBottom:function(){this.getPageList()},onShareAppMessage:function(){return{title:"品牌粉丝榜",path:"/".concat(this.route)}},toBrandHomeClick:(0,n.default)((function(e){var t=e.currentTarget.dataset.item;wx.navigateTo({url:"/factory-package/pages/brandhome/index?brandUserId=".concat(t.userId)})}),300),followClick:(0,n.default)((function(e){var t=e.currentTarget.dataset,r=t.index,a=t.item;this.setFollow(a,r)}),300),unFollowClick:(0,n.default)((function(e){var t=this,r=e.currentTarget.dataset,a=r.index,n=r.item;wx.showActionSheet({itemList:["取消关注"],itemColor:"#EE0A24",success:function(e){e.tapIndex||t.cancelFollow(n,a)}})}),300),setFollow:function(e,n){var u=this;return a(t().mark((function a(){var i,c,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=o.default.getUser()){t.next=4;break}return o.default.appLogin({statArgv:{source:0}}),t.abrupt("return",!1);case 4:return c="pageList[".concat(n,"].attentioned"),t.prev=5,t.next=8,s.setUserAttentionAdd({userId:e.userId,authorization:i.session,autohomeua:getApp().globalData.autohomeua});case 8:(l=t.sent).result&&u.setData(r({},c,1)),l.result&&wx.showToast({title:"关注成功",success:function(){var t=setTimeout((function(){clearTimeout(t),wx.navigateTo({url:"/factory-package/pages/brandhome/index?brandUserId=".concat(e.userId)})}),1500)}}),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(5),console.error(t.t0);case 16:case"end":return t.stop()}}),a,null,[[5,13]])})))()},cancelFollow:function(e,n){var u=this;return a(t().mark((function a(){var i,c,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=o.default.getUser()){t.next=3;break}return t.abrupt("return",!1);case 3:return c="pageList[".concat(n,"].attentioned"),t.prev=4,t.next=7,s.setUserAttentionCancel({userId:e.userId,authorization:i.session,autohomeua:getApp().globalData.autohomeua});case 7:(l=t.sent).result&&u.setData(r({},c,0)),l.result&&wx.showToast({title:"取关成功"}),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(4),console.error(t.t0);case 15:case"end":return t.stop()}}),a,null,[[4,12]])})))()},getPageList:function(){var r=this;return a(t().mark((function a(){var n,u,i,c,l,p,d,f,g,h,v;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=r.data,u=n.pageIndex,i=n.pageSize,c=n.pageList,!n.pageEnd){t.next=3;break}return t.abrupt("return");case 3:return t.prev=3,l=o.default.getUser(),t.next=7,s.getOpenFactoryFansRankList({authorization:l?l.session:"",loginUserId:l?l.userid:0,pcpopclub:l?l.session:"",pageIndex:u,pageSize:i});case 7:p=t.sent,d=p.result,f=d.list,g=d.total,h=[].concat(e(c),e(f)),v=h.length===g,r.setData({pageList:h,pageIndex:v?u:u+1,pageEnd:v}),t.next=18;break;case 14:t.prev=14,t.t0=t.catch(3),console.error(t.t0),1===u&&r.setData({pageList:[],pageEnd:!0});case 18:case"end":return t.stop()}}),a,null,[[3,14]])})))()}});
},{isPage:true,isComponent:true,currentFile:'factory-package/pages/brandfans/index.js'});require("factory-package/pages/brandfans/index.js");$gwx12_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_21 || [];
function gz$gwx12_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'liveStatus'])
Z([a,[3,'live__iconbox '],[[2,'||'],[[7],[3,'className']],[1,'']]])
Z([[2,'==='],[[6],[[6],[[7],[3,'itemdata']],[3,'mediaInfo']],[3,'mediaState']],[1,0]])
Z([[2,'==='],[[6],[[6],[[7],[3,'itemdata']],[3,'mediaInfo']],[3,'mediaState']],[1,1]])
Z([[2,'==='],[[6],[[6],[[7],[3,'itemdata']],[3,'mediaInfo']],[3,'mediaState']],[1,2]])
Z(z[3])
Z([[2,'&&'],[[6],[[7],[3,'mainContentInfos']],[3,'length']],[[2,'==='],[[6],[[6],[[7],[3,'mainContentInfos']],[1,0]],[3,'assembleType']],[1,0]]])
Z([3,'swiper'])
Z([[7],[3,'swiperAutoPlay']])
Z([3,'swiperChange'])
Z([1,true])
Z([3,'swipers'])
Z([[7],[3,'mainContentInfos']])
Z([3,'id'])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'type']]])
Z([[8],'itemdata',[[7],[3,'item']]])
Z(z[0])
Z([[2,'>'],[[6],[[7],[3,'mainContentInfos']],[3,'length']],[1,1]])
Z([[2,'&&'],[[6],[[7],[3,'mainContentInfos']],[3,'length']],[[2,'==='],[[6],[[6],[[7],[3,'mainContentInfos']],[1,0]],[3,'assembleType']],[1,1]]])
Z([3,'activity'])
Z([3,'cardClick'])
Z([3,'activity__left'])
Z([[6],[[7],[3,'mainContentInfos']],[1,0]])
Z([[2,'!'],[[6],[[6],[[7],[3,'mainContentInfos']],[1,0]],[3,'type']]])
Z([[9],[[8],'className',[1,'live__iconbox--little']],[[8],'itemdata',[[6],[[7],[3,'mainContentInfos']],[1,0]]]])
Z(z[0])
Z([3,'activity__right'])
Z(z[20])
Z([3,'activity__right__box'])
Z([[6],[[7],[3,'mainContentInfos']],[1,1]])
Z([[2,'!'],[[6],[[6],[[7],[3,'mainContentInfos']],[1,1]],[3,'type']]])
Z([[9],[[8],'className',[1,'live__iconbox--little']],[[8],'itemdata',[[6],[[7],[3,'mainContentInfos']],[1,1]]]])
Z(z[0])
Z(z[20])
Z(z[28])
Z([[6],[[7],[3,'mainContentInfos']],[1,2]])
Z([[2,'!'],[[6],[[6],[[7],[3,'mainContentInfos']],[1,2]],[3,'type']]])
Z([[9],[[8],'className',[1,'live__iconbox--little']],[[8],'itemdata',[[6],[[7],[3,'mainContentInfos']],[1,2]]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_21=true;
var x=['./factory-package/pages/brandhome/components/advert-area/index.wxml'];d_[x[0]]={}
d_[x[0]]["liveStatus"]=function(e,s,r,gg){
var z=gz$gwx12_XC_21_1()
var b=x[0]+':liveStatus'
r.wxVkey=b
gg.f=$gdc(f_["./factory-package/pages/brandhome/components/advert-area/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oB,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_21_1()
var aNF=_v()
_(r,aNF)
if(_oz(z,6,e,s,gg)){aNF.wxVkey=1
var ePF=_n('view')
_rz(z,ePF,'class',7,e,s,gg)
var oRF=_mz(z,'swiper',['autoplay',8,'bindchange',1,'circular',2,'class',3],[],e,s,gg)
var xSF=_v()
_(oRF,xSF)
var oTF=function(cVF,fUF,hWF,gg){
var cYF=_v()
_(hWF,cYF)
if(_oz(z,14,cVF,fUF,gg)){cYF.wxVkey=1
var oZF=_v()
_(cYF,oZF)
var l1F=_oz(z,16,cVF,fUF,gg)
var a2F=_gd(x[0],l1F,e_,d_)
if(a2F){
var t3F=_1z(z,15,cVF,fUF,gg) || {}
var cur_globalf=gg.f
oZF.wxXCkey=3
a2F(t3F,t3F,oZF,gg)
gg.f=cur_globalf
}
else _w(l1F,x[0],6,376)
}
cYF.wxXCkey=1
return hWF
}
xSF.wxXCkey=2
_2z(z,12,oTF,e,s,gg,xSF,'item','index','id')
_(ePF,oRF)
var bQF=_v()
_(ePF,bQF)
if(_oz(z,17,e,s,gg)){bQF.wxVkey=1
}
bQF.wxXCkey=1
_(aNF,ePF)
}
var tOF=_v()
_(r,tOF)
if(_oz(z,18,e,s,gg)){tOF.wxVkey=1
var e4F=_n('view')
_rz(z,e4F,'class',19,e,s,gg)
var b5F=_mz(z,'view',['bindtap',20,'class',1,'data-item',2],[],e,s,gg)
var o6F=_v()
_(b5F,o6F)
if(_oz(z,23,e,s,gg)){o6F.wxVkey=1
var x7F=_v()
_(o6F,x7F)
var o8F=_oz(z,25,e,s,gg)
var f9F=_gd(x[0],o8F,e_,d_)
if(f9F){
var c0F=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
x7F.wxXCkey=3
f9F(c0F,c0F,x7F,gg)
gg.f=cur_globalf
}
else _w(o8F,x[0],9,252)
}
o6F.wxXCkey=1
_(e4F,b5F)
var hAG=_n('view')
_rz(z,hAG,'class',26,e,s,gg)
var oBG=_mz(z,'view',['bindtap',27,'class',1,'data-item',2],[],e,s,gg)
var cCG=_v()
_(oBG,cCG)
if(_oz(z,30,e,s,gg)){cCG.wxVkey=1
var oDG=_v()
_(cCG,oDG)
var lEG=_oz(z,32,e,s,gg)
var aFG=_gd(x[0],lEG,e_,d_)
if(aFG){
var tGG=_1z(z,31,e,s,gg) || {}
var cur_globalf=gg.f
oDG.wxXCkey=3
aFG(tGG,tGG,oDG,gg)
gg.f=cur_globalf
}
else _w(lEG,x[0],9,634)
}
cCG.wxXCkey=1
_(hAG,oBG)
var eHG=_mz(z,'view',['bindtap',33,'class',1,'data-item',2],[],e,s,gg)
var bIG=_v()
_(eHG,bIG)
if(_oz(z,36,e,s,gg)){bIG.wxVkey=1
var oJG=_v()
_(bIG,oJG)
var xKG=_oz(z,38,e,s,gg)
var oLG=_gd(x[0],xKG,e_,d_)
if(oLG){
var fMG=_1z(z,37,e,s,gg) || {}
var cur_globalf=gg.f
oJG.wxXCkey=3
oLG(fMG,fMG,oJG,gg)
gg.f=cur_globalf
}
else _w(xKG,x[0],9,985)
}
bIG.wxXCkey=1
_(hAG,eHG)
_(e4F,hAG)
_(tOF,e4F)
}
aNF.wxXCkey=1
tOF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandhome/components/advert-area/index.wxml'] = [$gwx12_XC_21, './factory-package/pages/brandhome/components/advert-area/index.wxml'];else __wxAppCode__['factory-package/pages/brandhome/components/advert-area/index.wxml'] = $gwx12_XC_21( './factory-package/pages/brandhome/components/advert-area/index.wxml' );
	;__wxRoute = "factory-package/pages/brandhome/components/advert-area/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandhome/components/advert-area/index.js";define("factory-package/pages/brandhome/components/advert-area/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../../utils/debounce"))&&e.__esModule?e:{default:e};Component({properties:{brandUserId:Number,mainContentInfos:{type:Array,value:[]}},data:{swiperAutoPlay:!0,currentIndex:0},pageLifetimes:{show:function(){this.data.swiperAutoPlay||this.setData({swiperAutoPlay:!0})},hide:function(){this.data.swiperAutoPlay&&this.setData({swiperAutoPlay:!1})}},methods:{cardClick:(0,t.default)((function(e){var t=e.currentTarget.dataset.item,a=this.data.brandUserId;getApp().AH_STAT.Event.stat("evt","click","auto_ps_homepage_ad_click",{brandUserId:a,ctype:t.type,cid:t.id});var i=t.jumpUrl;i&&wx.navigateTo({url:i,fail:function(e){"navigateTo:fail webview count limit exceed"===e.errMsg&&wx.redirectTo({url:i})}})}),100),swiperChange:function(e){this.setData({currentIndex:e.detail.current})}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/brandhome/components/advert-area/index.js'});require("factory-package/pages/brandhome/components/advert-area/index.js");$gwx12_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_22 || [];
function gz$gwx12_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'kv-body'])
Z([[2,'<='],[[6],[[7],[3,'keyVision']],[3,'type']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'keyVision']],[3,'type']],[1,3]])
Z([[7],[3,'slotShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_22=true;
var x=['./factory-package/pages/brandhome/components/ar-car-area/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_22_1()
var hOG=_n('view')
_rz(z,hOG,'class',0,e,s,gg)
var oPG=_v()
_(hOG,oPG)
if(_oz(z,1,e,s,gg)){oPG.wxVkey=1
}
var cQG=_v()
_(hOG,cQG)
if(_oz(z,2,e,s,gg)){cQG.wxVkey=1
}
var oRG=_v()
_(hOG,oRG)
if(_oz(z,3,e,s,gg)){oRG.wxVkey=1
var lSG=_n('slot')
_(oRG,lSG)
}
oPG.wxXCkey=1
cQG.wxXCkey=1
oRG.wxXCkey=1
_(r,hOG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandhome/components/ar-car-area/index.wxml'] = [$gwx12_XC_22, './factory-package/pages/brandhome/components/ar-car-area/index.wxml'];else __wxAppCode__['factory-package/pages/brandhome/components/ar-car-area/index.wxml'] = $gwx12_XC_22( './factory-package/pages/brandhome/components/ar-car-area/index.wxml' );
	;__wxRoute = "factory-package/pages/brandhome/components/ar-car-area/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandhome/components/ar-car-area/index.js";define("factory-package/pages/brandhome/components/ar-car-area/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),a=(e=require("../../../../../requests/request"))&&e.__esModule?e:{default:e};Component({properties:{keyVision:{type:Object,value:null}},data:{slotShow:!1},lifetimes:{attached:function(){var e=this.data.keyVision;e&&3===e.type&&this.getVideoInfo()}},methods:{imageLoadClick:function(){this.setData({slotShow:!0})},imageErrorClick:function(){this.setData({slotShow:!0})},getVideoInfo:function(){var e=this;return i(t().mark((function i(){var n,o,s,u,c,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data,o=n.keyVision,s=n.keyVision.video.videoId,t.prev=1,t.next=4,a.default.getVideoSrc({data:{mid:s}});case 4:if((u=t.sent)&&u.mediainfos.length){t.next=7;break}return t.abrupt("return",!1);case 7:c=u.mediainfos[0].copies[0],e.setData({videoInfo:c,slotShow:!0});try{(l=getCurrentPages())[l.length-1].setData({keyVision:r(r({},o),{},{image:u.mediainfos[0].img})})}catch(e){}t.next=15;break;case 12:t.prev=12,t.t0=t.catch(1),console.error(t.t0);case 15:case"end":return t.stop()}}),i,null,[[1,12]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/brandhome/components/ar-car-area/index.js'});require("factory-package/pages/brandhome/components/ar-car-area/index.js");$gwx12_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_23 || [];
function gz$gwx12_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'author'])
Z([[6],[[7],[3,'brandUserInfo']],[3,'approveBrand']])
Z([3,'author__right'])
Z([[2,'==='],[[7],[3,'followState']],[1,0]])
Z([3,'followClick'])
Z([3,'head__author__right'])
Z([a,[[12],[[6],[[7],[3,'util']],[3,'buttonBackground']],[[5],[[7],[3,'attentionButton']]]],[3,' '],[[12],[[6],[[7],[3,'util']],[3,'textColor']],[[5],[[7],[3,'attentionButton']]]]])
Z([[12],[[6],[[7],[3,'util']],[3,'buttonAddIconSrc']],[[5],[[7],[3,'attentionButton']]]])
Z([[2,'||'],[[2,'==='],[[7],[3,'followState']],[1,1]],[[2,'==='],[[7],[3,'followState']],[1,3]]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_23=true;
var x=['./factory-package/pages/brandhome/components/author-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_23_1()
var tUG=_n('view')
_rz(z,tUG,'class',0,e,s,gg)
var eVG=_v()
_(tUG,eVG)
if(_oz(z,1,e,s,gg)){eVG.wxVkey=1
}
var bWG=_n('view')
_rz(z,bWG,'class',2,e,s,gg)
var oXG=_v()
_(bWG,oXG)
if(_oz(z,3,e,s,gg)){oXG.wxVkey=1
var oZG=_mz(z,'view',['bindtap',4,'class',1,'style',2],[],e,s,gg)
var f1G=_v()
_(oZG,f1G)
if(_oz(z,7,e,s,gg)){f1G.wxVkey=1
}
f1G.wxXCkey=1
_(oXG,oZG)
}
var xYG=_v()
_(bWG,xYG)
if(_oz(z,8,e,s,gg)){xYG.wxVkey=1
}
oXG.wxXCkey=1
xYG.wxXCkey=1
_(tUG,bWG)
eVG.wxXCkey=1
_(r,tUG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandhome/components/author-bar/index.wxml'] = [$gwx12_XC_23, './factory-package/pages/brandhome/components/author-bar/index.wxml'];else __wxAppCode__['factory-package/pages/brandhome/components/author-bar/index.wxml'] = $gwx12_XC_23( './factory-package/pages/brandhome/components/author-bar/index.wxml' );
	;__wxRoute = "factory-package/pages/brandhome/components/author-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandhome/components/author-bar/index.js";define("factory-package/pages/brandhome/components/author-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{followState:{type:Number,value:0},brandUserInfo:{type:Object,value:null},attentionButton:{type:Object,value:null},bgImg:{type:Object,value:null}},data:{avatarDefault:"",defaultImgUrl:"https://x.autoimg.cn/news/miniprogram/touxiang2.png"},methods:{avatarError:function(){this.setData({avatarDefault:this.data.defaultImgUrl})},unFollowClick:function(){var t=this;wx.showActionSheet({itemList:["取消关注"],itemColor:"#EE0A24",success:function(e){e.tapIndex||t.triggerEvent("unfollow")}})},followClick:function(){this.triggerEvent("follow")}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/brandhome/components/author-bar/index.js'});require("factory-package/pages/brandhome/components/author-bar/index.js");$gwx12_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_24 || [];
function gz$gwx12_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'jellyBeans']])
Z([3,'index'])
Z([3,'beanClick'])
Z([3,'dataLi__imagebox'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'cornerMark']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_24=true;
var x=['./factory-package/pages/brandhome/components/beans-card-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_24_1()
var h3G=_v()
_(r,h3G)
var o4G=function(o6G,c5G,l7G,gg){
var t9G=_mz(z,'view',['bindtap',2,'class',1,'data-item',2],[],o6G,c5G,gg)
var e0G=_v()
_(t9G,e0G)
if(_oz(z,5,o6G,c5G,gg)){e0G.wxVkey=1
}
e0G.wxXCkey=1
_(l7G,t9G)
return l7G
}
h3G.wxXCkey=2
_2z(z,0,o4G,e,s,gg,h3G,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandhome/components/beans-card-box/index.wxml'] = [$gwx12_XC_24, './factory-package/pages/brandhome/components/beans-card-box/index.wxml'];else __wxAppCode__['factory-package/pages/brandhome/components/beans-card-box/index.wxml'] = $gwx12_XC_24( './factory-package/pages/brandhome/components/beans-card-box/index.wxml' );
	;__wxRoute = "factory-package/pages/brandhome/components/beans-card-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandhome/components/beans-card-box/index.js";define("factory-package/pages/brandhome/components/beans-card-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes"),Component({properties:{bgImg:{type:Object,value:null},jellyBeans:{type:Array,value:[]}},methods:{beanClick:function(e){var r=e.currentTarget.dataset.item,t=r.type,l=r.jumpUrl,n=parseInt(t);[0,1,2,4,6,10].includes(n)?console.error("未接入的落地页"):this.triggerEvent("jump",{typeId:n,jumpUrl:l})}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/brandhome/components/beans-card-box/index.js'});require("factory-package/pages/brandhome/components/beans-card-box/index.js");$gwx12_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_25 || [];
function gz$gwx12_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_25=true;
var x=['./factory-package/pages/brandhome/components/brand-mes-area/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_25_1()
var oBH=_n('slot')
_(r,oBH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandhome/components/brand-mes-area/index.wxml'] = [$gwx12_XC_25, './factory-package/pages/brandhome/components/brand-mes-area/index.wxml'];else __wxAppCode__['factory-package/pages/brandhome/components/brand-mes-area/index.wxml'] = $gwx12_XC_25( './factory-package/pages/brandhome/components/brand-mes-area/index.wxml' );
	;__wxRoute = "factory-package/pages/brandhome/components/brand-mes-area/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandhome/components/brand-mes-area/index.js";define("factory-package/pages/brandhome/components/brand-mes-area/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{bgImg:{type:Object,value:null,observer:function(t){if(t&&0===t.type&&t.content){var e=["background: url(".concat(t.content,") no-repeat"),"background-size: 100%"];this.setData({boxStyle:e.join(";")})}}}},data:{boxStyle:""},methods:{}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/brandhome/components/brand-mes-area/index.js'});require("factory-package/pages/brandhome/components/brand-mes-area/index.js");$gwx12_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_26 || [];
function gz$gwx12_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'topInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_26=true;
var x=['./factory-package/pages/brandhome/components/feed-top-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_26_1()
var oDH=_v()
_(r,oDH)
if(_oz(z,0,e,s,gg)){oDH.wxVkey=1
}
oDH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandhome/components/feed-top-list/index.wxml'] = [$gwx12_XC_26, './factory-package/pages/brandhome/components/feed-top-list/index.wxml'];else __wxAppCode__['factory-package/pages/brandhome/components/feed-top-list/index.wxml'] = $gwx12_XC_26( './factory-package/pages/brandhome/components/feed-top-list/index.wxml' );
	;__wxRoute = "factory-package/pages/brandhome/components/feed-top-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandhome/components/feed-top-list/index.js";define("factory-package/pages/brandhome/components/feed-top-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../../utils/debounce"))&&e.__esModule?e:{default:e};Component({properties:{brandUserId:Number,topInfo:{type:Object,value:null}},data:{},methods:{pageJumpTap:(0,t.default)((function(){var e=this.data,t=e.brandUserId,a=(e.topInfo,e.topInfo),d=a.id,p=a.type,o=a.jumpUrl;getApp().AH_STAT.Event.stat("evt","click","auto_ps_homepage_feedad_click",{brandUserId:t,ctype:p,cid:d}),o&&wx.navigateTo({url:o})}),300)}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/brandhome/components/feed-top-list/index.js'});require("factory-package/pages/brandhome/components/feed-top-list/index.js");$gwx12_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_27 || [];
function gz$gwx12_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'author'])
Z([[6],[[7],[3,'brandUserInfo']],[3,'approveBrand']])
Z([3,'author__left__content'])
Z([[2,'==='],[[7],[3,'followState']],[1,0]])
Z([[2,'||'],[[2,'==='],[[7],[3,'followState']],[1,1]],[[2,'==='],[[7],[3,'followState']],[1,3]]])
Z([[6],[[7],[3,'bottomConfig']],[3,'length']])
Z([[7],[3,'bottomConfig']])
Z([3,'index'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'open']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_27=true;
var x=['./factory-package/pages/brandhome/components/footer-operate/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_27_1()
var cFH=_n('view')
_rz(z,cFH,'class',0,e,s,gg)
var hGH=_v()
_(cFH,hGH)
if(_oz(z,1,e,s,gg)){hGH.wxVkey=1
}
var cIH=_n('view')
_rz(z,cIH,'class',2,e,s,gg)
var oJH=_v()
_(cIH,oJH)
if(_oz(z,3,e,s,gg)){oJH.wxVkey=1
}
var lKH=_v()
_(cIH,lKH)
if(_oz(z,4,e,s,gg)){lKH.wxVkey=1
}
oJH.wxXCkey=1
lKH.wxXCkey=1
_(cFH,cIH)
var oHH=_v()
_(cFH,oHH)
if(_oz(z,5,e,s,gg)){oHH.wxVkey=1
var aLH=_v()
_(oHH,aLH)
var tMH=function(bOH,eNH,oPH,gg){
var oRH=_v()
_(oPH,oRH)
if(_oz(z,8,bOH,eNH,gg)){oRH.wxVkey=1
}
oRH.wxXCkey=1
return oPH
}
aLH.wxXCkey=2
_2z(z,6,tMH,e,s,gg,aLH,'item','index','index')
}
hGH.wxXCkey=1
oHH.wxXCkey=1
_(r,cFH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandhome/components/footer-operate/index.wxml'] = [$gwx12_XC_27, './factory-package/pages/brandhome/components/footer-operate/index.wxml'];else __wxAppCode__['factory-package/pages/brandhome/components/footer-operate/index.wxml'] = $gwx12_XC_27( './factory-package/pages/brandhome/components/footer-operate/index.wxml' );
	;__wxRoute = "factory-package/pages/brandhome/components/footer-operate/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandhome/components/footer-operate/index.js";define("factory-package/pages/brandhome/components/footer-operate/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{bottomConfig:{type:Array,value:[]},followState:{type:Number,value:0},brandUserInfo:{type:Object,value:null}},data:{avatarDefault:"",defaultImgUrl:"https://x.autoimg.cn/news/miniprogram/touxiang2.png"},methods:{avatarError:function(){this.setData({avatarDefault:this.data.defaultImgUrl})},unFollowClick:function(){var t=this;wx.showActionSheet({itemList:["取消关注"],itemColor:"#EE0A24",success:function(e){e.tapIndex||t.triggerEvent("unfollow")}})},followClick:function(){this.triggerEvent("follow")},buttonClick:function(t){1===t.currentTarget.dataset.type&&this.triggerEvent("jump",{typeId:888})}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/brandhome/components/footer-operate/index.js'});require("factory-package/pages/brandhome/components/footer-operate/index.js");$gwx12_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_28 || [];
function gz$gwx12_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'topicList']],[3,'length']])
Z([[7],[3,'topicSquareConfig']])
Z([3,'index'])
Z([3,'topicClick'])
Z([a,[3,'hot-article '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'hotFlag']],[1,'hot-article--ishot'],[1,'']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'hotFlag']])
Z([[6],[[6],[[6],[[7],[3,'topicList']],[[7],[3,'index']]],[3,'clubContentInfoVo']],[3,'badgeName']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_28=true;
var x=['./factory-package/pages/brandhome/components/hot-topic-area/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_28_1()
var cTH=_v()
_(r,cTH)
if(_oz(z,0,e,s,gg)){cTH.wxVkey=1
var hUH=_v()
_(cTH,hUH)
var oVH=function(oXH,cWH,lYH,gg){
var t1H=_mz(z,'view',['bindtap',3,'class',1,'data-index',2],[],oXH,cWH,gg)
var e2H=_v()
_(t1H,e2H)
if(_oz(z,6,oXH,cWH,gg)){e2H.wxVkey=1
}
var b3H=_v()
_(t1H,b3H)
if(_oz(z,7,oXH,cWH,gg)){b3H.wxVkey=1
}
e2H.wxXCkey=1
b3H.wxXCkey=1
_(lYH,t1H)
return lYH
}
hUH.wxXCkey=2
_2z(z,1,oVH,e,s,gg,hUH,'item','index','index')
}
cTH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandhome/components/hot-topic-area/index.wxml'] = [$gwx12_XC_28, './factory-package/pages/brandhome/components/hot-topic-area/index.wxml'];else __wxAppCode__['factory-package/pages/brandhome/components/hot-topic-area/index.wxml'] = $gwx12_XC_28( './factory-package/pages/brandhome/components/hot-topic-area/index.wxml' );
	;__wxRoute = "factory-package/pages/brandhome/components/hot-topic-area/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandhome/components/hot-topic-area/index.js";define("factory-package/pages/brandhome/components/hot-topic-area/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=n(t);if(r&&r.has(e))return r.get(e);var a={},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if("default"!==o&&Object.prototype.hasOwnProperty.call(e,o)){var u=i?Object.getOwnPropertyDescriptor(e,o):null;u&&(u.get||u.set)?Object.defineProperty(a,o,u):a[o]=e[o]}a.default=e,r&&r.set(e,a);return a}(require("../../../../utils/api"));function n(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(n=function(e){return e?r:t})(e)}Component({properties:{topicSquareConfig:{type:Array,value:[]},brandUserInfo:{type:Object,value:null}},data:{topicList:[]},lifetimes:{attached:function(){this.getHotTopicData()}},methods:{getHotTopicData:function(){var n=this;return t(e().mark((function t(){var a,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.data.brandUserInfo.userId,e.prev=1,e.next=4,r.getOpenMainPageHomePage({brandUserId:a});case 4:i=e.sent,n.setData({topicList:i.result}),e.next=10;break;case 8:e.prev=8,e.t0=e.catch(1);case 10:case"end":return e.stop()}}),t,null,[[1,8]])})))()},topicClick:function(e){var t=e.currentTarget.dataset.index,r=this.data.topicList[t],n=r.clubContentInfoVo.topicId,a=r.marketingCountResponse.activityId;this.triggerEvent("jump",{activityId:a,topicId:n})}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/brandhome/components/hot-topic-area/index.js'});require("factory-package/pages/brandhome/components/hot-topic-area/index.js");$gwx12_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_29 || [];
function gz$gwx12_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'navBackgroundRender']])
Z([[7],[3,'navTitleColorRender']])
Z(z[0])
Z([[6],[[7],[3,'brandInfo']],[3,'brandName']])
Z([[7],[3,'pageError']])
Z([[7],[3,'keyVision']])
Z(z[6])
Z([[7],[3,'attentionButton']])
Z([[7],[3,'bgImg']])
Z([3,'followClick'])
Z([3,'unFollowClick'])
Z([[7],[3,'brandUserInfo']])
Z([[7],[3,'followState']])
Z(z[9])
Z([[6],[[7],[3,'jellyBeansType0']],[3,'length']])
Z(z[9])
Z([3,'jumpClick'])
Z([[7],[3,'jellyBeansType0']])
Z([[6],[[7],[3,'jellyBeansType1']],[3,'length']])
Z(z[9])
Z(z[17])
Z([[7],[3,'jellyBeansType1']])
Z([[6],[[7],[3,'topicSquareConfig']],[3,'length']])
Z([3,'topicClick'])
Z(z[12])
Z([[7],[3,'topicSquareConfig']])
Z([[6],[[7],[3,'mainContentInfoType0']],[3,'length']])
Z([[7],[3,'brandUserId']])
Z([[7],[3,'mainContentInfoType0']])
Z([[6],[[7],[3,'mainContentInfoType1']],[3,'length']])
Z(z[28])
Z([[7],[3,'mainContentInfoType1']])
Z([[7],[3,'tabCurrentId']])
Z([3,'onTabChange'])
Z([[7],[3,'tabConfig']])
Z([3,'min-height: 100vh;'])
Z([[2,'||'],[[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'tabCurrentId']]],[[7],[3,'topInfo']]],[[6],[[7],[3,'contentTopList']],[3,'length']]],[[6],[[7],[3,'contentList']],[3,'length']]])
Z([3,'content__list'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'tabCurrentId']],[1,0]],[[7],[3,'topInfo']]])
Z(z[28])
Z([[7],[3,'topInfo']])
Z([[7],[3,'contentTopList']])
Z([3,'index'])
Z([3,'feedListClick'])
Z(z[0])
Z([[7],[3,'item']])
Z([[7],[3,'contentList']])
Z(z[43])
Z(z[44])
Z(z[0])
Z(z[46])
Z([[6],[[7],[3,'tabConfig']],[3,'length']])
Z([[2,'>'],[[6],[[7],[3,'contentList']],[3,'length']],[1,0]])
Z([[7],[3,'pageEnd']])
Z(z[54])
Z([[2,'!'],[[7],[3,'tabCurrentId']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'topInfo']]],[[2,'==='],[[6],[[7],[3,'contentList']],[3,'length']],[1,0]]])
Z([3,'暂无数据'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'contentTopList']],[3,'length']],[1,0]],[[2,'==='],[[6],[[7],[3,'contentList']],[3,'length']],[1,0]]])
Z(z[58])
Z(z[12])
Z(z[10])
Z(z[17])
Z(z[11])
Z([[7],[3,'bottomConfig']])
Z(z[12])
Z(z[13])
Z([[7],[3,'spacePopInfo']])
Z([3,'getRedpack'])
Z(z[68])
Z([3,'followPop'])
Z([3,'1'])
Z([3,'loginSuccess'])
Z([3,'appLogin'])
Z([3,'1000'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_29=true;
var x=['./factory-package/pages/brandhome/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_29_1()
var o6H=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'title',3],[],e,s,gg)
_(r,o6H)
var x5H=_v()
_(r,x5H)
if(_oz(z,5,e,s,gg)){x5H.wxVkey=1
var f7H=_n('app-nodata')
_(x5H,f7H)
}
else{x5H.wxVkey=2
var c8H=_n('view')
var h9H=_v()
_(c8H,h9H)
if(_oz(z,6,e,s,gg)){h9H.wxVkey=1
var oBI=_n('ar-car-area')
_rz(z,oBI,'keyVision',7,e,s,gg)
var lCI=_mz(z,'author-bar',['attentionButton',8,'bgImg',1,'bind:follow',2,'bind:unfollow',3,'brandUserInfo',4,'followState',5],[],e,s,gg)
_(oBI,lCI)
_(h9H,oBI)
}
var aDI=_n('brand-mes-area')
_rz(z,aDI,'bgImg',14,e,s,gg)
var tEI=_v()
_(aDI,tEI)
if(_oz(z,15,e,s,gg)){tEI.wxVkey=1
var oJI=_mz(z,'beans-card-box',['bgImg',16,'bind:jump',1,'jellyBeans',2],[],e,s,gg)
_(tEI,oJI)
}
var eFI=_v()
_(aDI,eFI)
if(_oz(z,19,e,s,gg)){eFI.wxVkey=1
var fKI=_mz(z,'beans-card-box',['bgImg',20,'bind:jump',1,'jellyBeans',2],[],e,s,gg)
_(eFI,fKI)
}
var bGI=_v()
_(aDI,bGI)
if(_oz(z,23,e,s,gg)){bGI.wxVkey=1
var cLI=_mz(z,'hot-topic-area',['bind:jump',24,'brandUserInfo',1,'topicSquareConfig',2],[],e,s,gg)
_(bGI,cLI)
}
var oHI=_v()
_(aDI,oHI)
if(_oz(z,27,e,s,gg)){oHI.wxVkey=1
var hMI=_mz(z,'advert-area',['brandUserId',28,'mainContentInfos',1],[],e,s,gg)
_(oHI,hMI)
}
var xII=_v()
_(aDI,xII)
if(_oz(z,30,e,s,gg)){xII.wxVkey=1
var oNI=_mz(z,'advert-area',['brandUserId',31,'mainContentInfos',1],[],e,s,gg)
_(xII,oNI)
}
tEI.wxXCkey=1
tEI.wxXCkey=3
eFI.wxXCkey=1
eFI.wxXCkey=3
bGI.wxXCkey=1
bGI.wxXCkey=3
oHI.wxXCkey=1
oHI.wxXCkey=3
xII.wxXCkey=1
xII.wxXCkey=3
_(c8H,aDI)
var cOI=_mz(z,'app-tab-list',['activeTab',33,'bind:switch',1,'tabs',2],[],e,s,gg)
_(c8H,cOI)
var oPI=_n('view')
_rz(z,oPI,'style',36,e,s,gg)
var lQI=_v()
_(oPI,lQI)
if(_oz(z,37,e,s,gg)){lQI.wxVkey=1
var tSI=_n('view')
_rz(z,tSI,'class',38,e,s,gg)
var eTI=_v()
_(tSI,eTI)
if(_oz(z,39,e,s,gg)){eTI.wxVkey=1
var bUI=_mz(z,'feed-top-list',['brandUserId',40,'topInfo',1],[],e,s,gg)
_(eTI,bUI)
}
var oVI=_v()
_(tSI,oVI)
var xWI=function(fYI,oXI,cZI,gg){
var o2I=_mz(z,'list-card',['bind:click',44,'customtap',1,'itemdata',2],[],fYI,oXI,gg)
_(cZI,o2I)
return cZI
}
oVI.wxXCkey=4
_2z(z,42,xWI,e,s,gg,oVI,'item','index','index')
var c3I=_v()
_(tSI,c3I)
var o4I=function(a6I,l5I,t7I,gg){
var b9I=_mz(z,'list-card',['bind:click',49,'customtap',1,'itemdata',2],[],a6I,l5I,gg)
_(t7I,b9I)
return t7I
}
c3I.wxXCkey=4
_2z(z,47,o4I,e,s,gg,c3I,'item','index','index')
eTI.wxXCkey=1
eTI.wxXCkey=3
_(lQI,tSI)
}
var aRI=_v()
_(oPI,aRI)
if(_oz(z,52,e,s,gg)){aRI.wxVkey=1
var o0I=_v()
_(aRI,o0I)
if(_oz(z,53,e,s,gg)){o0I.wxVkey=1
var oBJ=_n('app-load-more')
_rz(z,oBJ,'loadEnd',54,e,s,gg)
_(o0I,oBJ)
}
var xAJ=_v()
_(aRI,xAJ)
if(_oz(z,55,e,s,gg)){xAJ.wxVkey=1
var fCJ=_v()
_(xAJ,fCJ)
if(_oz(z,56,e,s,gg)){fCJ.wxVkey=1
var cDJ=_v()
_(fCJ,cDJ)
if(_oz(z,57,e,s,gg)){cDJ.wxVkey=1
var hEJ=_n('app-nodata')
_rz(z,hEJ,'text',58,e,s,gg)
_(cDJ,hEJ)
}
cDJ.wxXCkey=1
cDJ.wxXCkey=3
}
else{fCJ.wxVkey=2
var oFJ=_v()
_(fCJ,oFJ)
if(_oz(z,59,e,s,gg)){oFJ.wxVkey=1
var cGJ=_n('app-nodata')
_rz(z,cGJ,'text',60,e,s,gg)
_(oFJ,cGJ)
}
oFJ.wxXCkey=1
oFJ.wxXCkey=3
}
fCJ.wxXCkey=1
fCJ.wxXCkey=3
fCJ.wxXCkey=3
}
o0I.wxXCkey=1
o0I.wxXCkey=3
xAJ.wxXCkey=1
xAJ.wxXCkey=3
}
lQI.wxXCkey=1
lQI.wxXCkey=3
aRI.wxXCkey=1
aRI.wxXCkey=3
_(c8H,oPI)
var o0H=_v()
_(c8H,o0H)
if(_oz(z,61,e,s,gg)){o0H.wxVkey=1
var oHJ=_mz(z,'footer-operate',['bind:follow',62,'bind:jump',1,'bind:unfollow',2,'bottomConfig',3,'brandUserInfo',4,'followState',5],[],e,s,gg)
_(o0H,oHJ)
}
var cAI=_v()
_(c8H,cAI)
if(_oz(z,68,e,s,gg)){cAI.wxVkey=1
var lIJ=_mz(z,'follow-pop',['bind:getRedpack',69,'brandInfo',1,'id',2,'position',3],[],e,s,gg)
_(cAI,lIJ)
}
var aJJ=_mz(z,'app-user-login',['bind:success',73,'id',1,'zIndex',2],[],e,s,gg)
_(c8H,aJJ)
h9H.wxXCkey=1
h9H.wxXCkey=3
o0H.wxXCkey=1
o0H.wxXCkey=3
cAI.wxXCkey=1
cAI.wxXCkey=3
_(x5H,c8H)
}
var tKJ=_n('app-privacy-setting')
_rz(z,tKJ,'id',76,e,s,gg)
_(r,tKJ)
x5H.wxXCkey=1
x5H.wxXCkey=3
x5H.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandhome/index.wxml'] = [$gwx12_XC_29, './factory-package/pages/brandhome/index.wxml'];else __wxAppCode__['factory-package/pages/brandhome/index.wxml'] = $gwx12_XC_29( './factory-package/pages/brandhome/index.wxml' );
	;__wxRoute = "factory-package/pages/brandhome/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandhome/index.js";define("factory-package/pages/brandhome/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=y(require("../../../utils/debounce")),o=y(require("../../../service/user")),i=y(require("../../../utils/util")),s=y(require("../../utils/util")),u=k(require("../../utils/api")),c=require("../../utils/ImageCommon.js"),l=k(require("../../utils/handleApiUrlToMini")),d=y(require("./channels/userAllList")),p=y(require("./channels/userLives")),f=y(require("./channels/userDynamics")),b=y(require("./channels/commonKoubei")),g=y(require("./channels/commonList")),h=y(require("./channels/commonListTop")),T=y(require("./channels/contentBbsList")),I=y(require("./channels/topicList")),v=y(require("../../helper/scrollChangeNavigation")),_=require("../../utils/constLinkIds");function m(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(m=function(e){return e?a:t})(e)}function k(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var a=m(t);if(a&&a.has(e))return a.get(e);var n={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if("default"!==o&&Object.prototype.hasOwnProperty.call(e,o)){var i=r?Object.getOwnPropertyDescriptor(e,o):null;i&&(i.get||i.set)?Object.defineProperty(n,o,i):n[o]=e[o]}return n.default=e,a&&a.set(e,n),n}function y(e){return e&&e.__esModule?e:{default:e}}var w=s.default.extend(!0,{},d.default,b.default,f.default,p.default,g.default,h.default,T.default,I.default,{behaviors:[v.default],data:{navigationBarHeight:getApp().globalData.navigationBarHeight,_isWaitFollowClick:!1,_isPageHideBack:!1,isPageScrollTab:!1,tabBoxTop:0,pageError:!1,followState:0,attentionButton:null,bgImg:null,bottomConfig:[],bottomShow:0,brandInfo:null,brandUserId:0,brandUserInfo:null,fansGroupCardConfig:[],isAccredit:!1,jellyBeans:[],jellyBeansType0:[],jellyBeansType1:[],keyVision:null,mainContentInfos:[],mainContentInfoType0:[],mainContentInfoType1:[],publishFloatingBallConfig:null,showAdviser:!1,topInfo:null,topicSquareConfig:[],tabConfig:[],tabCurrentId:0,contentTopList:[],contentList:[]},onLoad:function(e){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_factory_brandhome_pv",e),this.setData({currentId:e.currentId?parseInt(e.currentId):0,brandUserId:e.brandUserId?parseInt(e.brandUserId):0},n(a().mark((function e(){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getBaseData();case 2:return e.next=4,t.getTabConfig();case 4:return e.next=6,t.getUserFollowStatus();case 6:case"end":return e.stop()}}),e)}))))},onReady:function(){},onShow:function(){this.data._isWaitFollowClick&&this.getUserFollowStatus(),this.data._isPageHideBack&&(this.data._isPageHideBack=!1,this.getUserFollowStatus())},onHide:function(){this.data._isPageHideBack=!0},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){this.getContentListByTabId(1)},onPageScroll:function(e){var t=this.data,a=t.navBackground,n=t.navBackgroundChange,r=t.navBackgroundRender,o=t.navTitleColor,i=t.navTitleColorChange,s=t.iconTheme,u=t.iconThemeChange,c=t.tabBoxTop;e.scrollTop>c?this.setData({isPageScrollTab:!0}):this.setData({isPageScrollTab:!1}),e.scrollTop>30?r===a&&this.setData({navBackgroundRender:n,navTitleColorRender:i,iconThemeRender:u}):r===n&&this.setData({navBackgroundRender:a,navTitleColorRender:o,iconThemeRender:s})},onShareAppMessage:function(){var e=this.data,t=e.brandInfo.brandName,a=e.keyVision,n=e.brandUserId,r=e.tabCurrentId;getApp().AH_STAT.Event.stat("evt","click","auto_ps_homepage_share_click",{brandUserId:n});var o=s.default.setObj2UrlString({brandUserId:n,currentId:r,sendfrom:"wechat"});return getApp().globalShareAction({title:"".concat(t,"的汽车之家主页"),imageUrl:a.iamge||"",path:"/".concat(this.route,"?").concat(o)})},loginSuccess:function(){this.getUserFollowStatus();var e=getCurrentPages();e[e.length-1].selectComponent("#followPop").getInquiryConfigs()},getRedpack:function(){this.getUserFollowStatus()},followClick:(0,r.default)((function(e){var t=this.data.brandUserId;getApp().AH_STAT.Event.stat("evt","click","auto_ps_homepage_follow_click",{actionType:1,brandUserId:t}),this.setFollow()}),300),unFollowClick:(0,r.default)((function(e){var t=this.data.brandUserId;getApp().AH_STAT.Event.stat("evt","click","auto_ps_homepage_follow_click",{actionType:0,brandUserId:t}),this.cancelFollow()}),300),jumpClick:(0,r.default)((function(e){var a=e.detail,n=a.typeId,r=a.jumpUrl,o=this.data,s=o.brandInfo,u=o.brandUserId;getApp().AH_STAT.Event.stat("evt","click","auto_ps_homepage_td_click",{brandUserId:u,tdId:n});try{[8,888].includes(n)&&getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{brandid:s.brandId,factoryid:s.factoryId,linkid:8===n?_.FACTORY_HOME_BEAN_TEST_LINKID:_.FACTORY_HOME_FOOTER_LINKID})}catch(e){}var c={brandId:s.brandId,factoryId:s.factoryId};switch(n){case 5:wx.navigateTo({url:r});break;case 7:wx.navigateTo({url:"/factory-package/pages/servicenet/index".concat(i.default.setQueryParam(c))});break;case 8:case 888:wx.navigateTo({url:"/factory-package/pages/test-drive/index".concat(i.default.setQueryParam(t(t({},c),{},{linkId:8===n?_.FACTORY_HOME_BEAN_TEST_LINKID:_.FACTORY_HOME_FOOTER_LINKID})))});break;case 9:wx.navigateTo({url:"/factory-package/pages/garageindex/index".concat(i.default.setQueryParam(c))})}}),300),topicClick:(0,r.default)((function(e){var t=e.detail,a=t.activityId,n=t.topicId,r=this.data.brandUserId;getApp().AH_STAT.Event.stat("evt","click","auto_ps_homepage_htguangchang_click",{brandUserId:r,activityId:a,topicId:n}),wx.navigateTo({url:"/factory-package/pages/topic/index?brandUserId=".concat(r,"&activityId=").concat(a,"&topicId=").concat(n)})}),300),onTabChange:(0,r.default)((function(e){var t=this,a=e.detail.current,n=this.data,r=n.navigationBarHeight,o=n.isPageScrollTab,i=n.tabBoxTop,s=n.brandUserId;getApp().AH_STAT.Event.stat("evt","click","auto_ps_homepage_tab_click",{brandUserId:s,tabid:a}),this.setData({tabCurrentId:a,contentList:[],contentTopList:[],isContentTopLoading:!1},(function(){o&&wx.pageScrollTo({scrollTop:i-r,duration:0}),getApp().AH_STAT.Event.stat("evt","show","auto_ps_homepage_tab_show",{brandUserId:s,tabid:a}),t.getContentListByTabId(0)}))}),300),feedListClick:(0,r.default)((function(e){var t=e.detail,a=t.jumpUrl,n=t.objectid,r=this.data,o=r.brandUserId,i=r.tabConfig,s=r.tabCurrentId,u=i.filter((function(e){return e.id===s}))[0].tabType;getApp().AH_STAT.Event.stat("evt","click","auto_ps_homepage_feed_detail_click",{brandUserId:o,ctype:u,cid:n||0}),a&&wx.navigateTo({url:a,fail:function(e){"navigateTo:fail webview count limit exceed"===e.errMsg&&wx.redirectTo({url:a})}})}),300),getBaseData:function(){var r=this;return n(a().mark((function n(){var o,i,s,d,p,f,b,g,h,T,I,v,m,k,y,w,A;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return o=r.data.brandUserId,a.prev=1,a.next=4,u.getOpenMainPageInfo({brandUserId:o});case 4:i=a.sent,s=i.result,d=s.brandInfo,p=s.bottomConfig,f=s.jellyBeans,b=s.keyVision,g=s.mainContentInfos,h=JSON.parse(JSON.stringify(b)),[0,2].includes(b.type)?h.image="https://z.autoimg.cn/mef_public_static/mef-web-m/noHeadImg.jpg":h.image&&(h.image=c.ImageCommon.ConvartImage(h.image,"750x0_")),T=f.filter((function(e){return[5,7,8,9].includes(e.type)})).map((function(e){return 5===e.type?(e.jumpUrl=(0,l.handleUrl2Path)(e.jumpUrl),!!e.jumpUrl&&e):(8===e.type&&getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{brandid:d.brandId,factoryid:d.factoryId,linkid:_.FACTORY_HOME_BEAN_TEST_LINKID}),e)})).filter((function(e){return e})),I=T.filter((function(e){return 0===e.assembleType})),v=T.filter((function(e){return 1===e.assembleType})),m=g.map((function(e){return(0,l.default)(e)})).filter((function(e){return e})),k=m.filter((function(e){return 0===e.assembleType})),3!==(y=m.filter((function(e){return 1===e.assembleType}))).length&&(y.map((function(e){return e.assembleType=0,e})),k=[].concat(e(k),e(y)),y=[]),w=p.filter((function(e){return 1===e.type})).map((function(e){return getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{brandid:d.brandId,factoryid:d.factoryId,linkid:_.FACTORY_HOME_FOOTER_LINKID}),e})),A=(0,l.default)(i.result.topInfo),r.setData(t(t({},i.result),{},{topInfo:A,mainContentInfoType0:k,mainContentInfoType1:y,jellyBeansType0:I,jellyBeansType1:v,keyVision:h,bottomConfig:w,spacePopInfo:t(t({},i.result.brandInfo),{},{approveBrand:i.result.brandUserInfo.approveBrand,headImage:i.result.brandUserInfo.headImage,nickName:i.result.brandUserInfo.nickName,linkId:_.FACTORY_HOME_POPUP_LINKID})})),a.next=24;break;case 20:a.prev=20,a.t0=a.catch(1),console.error(a.t0),r.setData({pageError:!0});case 24:case"end":return a.stop()}}),n,null,[[1,20]])})))()},getTabConfig:function(){var t=this;return n(a().mark((function n(){var r,o,i,s,c,l;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return r=t.data,o=r.brandUserId,i=r.currentId,a.prev=1,a.next=4,u.getOpenMainPageTabConfig({brandUserId:o});case 4:s=a.sent,c=[].concat([{id:0,tabType:0,tabName:"全部"}],e(s.result)).filter((function(e){return![3,7].includes(e.tabType)})),l=c.filter((function(e){return e.id===i})).length?i:0,t.setData({tabConfig:c,tabCurrentId:l},(function(){getApp().AH_STAT.Event.stat("evt","show","auto_ps_homepage_tab_show",{brandUserId:o,tabid:l}),t.getContentListByTabId(0),t.getTabBoxTop()})),a.next=13;break;case 11:a.prev=11,a.t0=a.catch(1);case 13:case"end":return a.stop()}}),n,null,[[1,11]])})))()},getTabBoxTop:function(){var e=this;wx.createSelectorQuery().in(this).select(".tab__list").boundingClientRect((function(t){t&&e.setData({tabBoxTop:t.top||0})})).exec()},getContentListByTabId:function(e){var t=this;return n(a().mark((function n(){var r,o,i,s,u;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(r=t.data,o=r.tabCurrentId,i=r.tabConfig,(s=i.filter((function(e){return e.id===o}))).length){a.next=4;break}return a.abrupt("return",!1);case 4:if(u=s[0].tabType,[3,7].includes(u)&&console.error("小程序不接口碑、小视频数据"),![4,6,9].includes(u)){a.next=9;break}return a.next=9,h.default.onTabLoad.call(t,e);case 9:a.t0=u,a.next=0===a.t0?12:1===a.t0?14:2===a.t0?16:5===a.t0?18:8===a.t0?20:10===a.t0?22:4===a.t0||6===a.t0||9===a.t0?24:26;break;case 12:return d.default.onTabLoad.call(t,e),a.abrupt("break",26);case 14:return p.default.onTabLoad.call(t,e),a.abrupt("break",26);case 16:return f.default.onTabLoad.call(t,e),a.abrupt("break",26);case 18:return I.default.onTabLoad.call(t,e),a.abrupt("break",26);case 20:return b.default.onTabLoad.call(t,e),a.abrupt("break",26);case 22:return T.default.onTabLoad.call(t,e),a.abrupt("break",26);case 24:return g.default.onTabLoad.call(t,e),a.abrupt("break",26);case 26:case"end":return a.stop()}}),n)})))()},getUserFollowStatus:function(){var e=this;return n(a().mark((function t(){var n,r,i,s;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.data.brandUserId,r=o.default.getUser()){t.next=4;break}return t.abrupt("return",!1);case 4:return t.prev=4,t.next=7,u.getUserAttentionState({userId:n,authorization:r.session});case 7:i=t.sent,s=i.result.followState,e.setData({followState:s}),e.data._isWaitFollowClick&&!s&&e.setFollow(),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(4),console.error(t.t0);case 16:case"end":return t.stop()}}),t,null,[[4,13]])})))()},setFollow:function(){var e=this;return n(a().mark((function t(){var n,r,i;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.data.brandUserId,r=o.default.getUser()){t.next=6;break}return e.data._isWaitFollowClick=!0,o.default.appLogin({statArgv:{source:0}}),t.abrupt("return",!1);case 6:return e.data._isWaitFollowClick=!1,t.prev=7,t.next=10,u.setUserAttentionAdd({userId:n,authorization:r.session,autohomeua:getApp().globalData.autohomeua});case 10:(i=t.sent).result&&e.setData({followState:1}),i.result&&wx.showToast({icon:"none",title:"关注成功"}),t.next=18;break;case 15:t.prev=15,t.t0=t.catch(7),console.error(t.t0);case 18:case"end":return t.stop()}}),t,null,[[7,15]])})))()},cancelFollow:function(){var e=this;return n(a().mark((function t(){var n,r;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.data.brandUserId,r=o.default.getUser()){t.next=4;break}return t.abrupt("return",!1);case 4:return t.prev=4,t.next=7,u.setUserAttentionCancel({userId:n,authorization:r.session,autohomeua:getApp().globalData.autohomeua});case 7:t.sent.result&&e.setData({followState:0}),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(4),console.error(t.t0);case 14:case"end":return t.stop()}}),t,null,[[4,11]])})))()}});Page(w);
},{isPage:true,isComponent:true,currentFile:'factory-package/pages/brandhome/index.js'});require("factory-package/pages/brandhome/index.js");$gwx12_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_30 || [];
function gz$gwx12_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_30=true;
var x=['./factory-package/pages/brandspace/components/block-brands/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_30_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandspace/components/block-brands/index.wxml'] = [$gwx12_XC_30, './factory-package/pages/brandspace/components/block-brands/index.wxml'];else __wxAppCode__['factory-package/pages/brandspace/components/block-brands/index.wxml'] = $gwx12_XC_30( './factory-package/pages/brandspace/components/block-brands/index.wxml' );
	;__wxRoute = "factory-package/pages/brandspace/components/block-brands/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandspace/components/block-brands/index.js";define("factory-package/pages/brandspace/components/block-brands/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/defineProperty"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),a=u(require("../../../../../utils/debounce")),n=u(require("../../../../../service/user")),o=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=c(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if("default"!==o&&Object.prototype.hasOwnProperty.call(e,o)){var u=n?Object.getOwnPropertyDescriptor(e,o):null;u&&(u.get||u.set)?Object.defineProperty(a,o,u):a[o]=e[o]}a.default=e,r&&r.set(e,a);return a}(require("../../../../utils/api"));function c(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(c=function(e){return e?r:t})(e)}function u(e){return e&&e.__esModule?e:{default:e}}Component({properties:{brandPromotionConfig:{type:Array,value:[]},basicConfig:{type:Object,value:null}},data:{},methods:{brandUserClick:(0,a.default)((function(e){var t=e.currentTarget.dataset,r=t.item,a=t.index;getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_brand_click",{brandUserId:r.factoryUserId,factoryID:r.factoryId,siteID:a+1}),r.live?wx.navigateTo({url:r.jumpUrl}):wx.navigateTo({url:"/factory-package/pages/brandhome/index?brandUserId=".concat(r.factoryUserId)})}),300),followClick:(0,a.default)((function(e){var t=e.currentTarget.dataset.item;getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_brand_follow_click",{brandUserId:t.factoryUserId,factoryID:t.factoryId}),this.setFollow(e)}),300),upFollowClick:(0,a.default)((function(e){this.cancelFollow(e)}),300),setFollow:function(a){var c=this;return r(e().mark((function r(){var u,s,i,l,f,d,p,b;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(u=a.currentTarget.dataset,s=u.item,i=u.index,l=c.data.brandPromotionConfig,f=l[i].factoryUserId,d="brandPromotionConfig[".concat(i,"].follow"),p=n.default.getUser()){e.next=8;break}return n.default.appLogin({statArgv:{source:0}}),e.abrupt("return",!1);case 8:return e.prev=8,e.next=11,o.setUserAttentionAdd({userId:f,authorization:p.session,autohomeua:getApp().globalData.autohomeua});case 11:(b=e.sent).result&&getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_brand_follow_success_click",{brandUserId:s.factoryUserId,factoryID:s.factoryId}),b.result&&c.setData(t({},d,!0)),b.result&&wx.showToast({title:"关注成功",success:function(){var e=setTimeout((function(){clearTimeout(e),wx.navigateTo({url:"/factory-package/pages/brandhome/index?brandUserId=".concat(f)})}),1500)}}),e.next=20;break;case 17:e.prev=17,e.t0=e.catch(8),console.error(e.t0);case 20:case"end":return e.stop()}}),r,null,[[8,17]])})))()},cancelFollow:function(a){var c=this;return r(e().mark((function r(){var u,s,i,l,f,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(u=a.currentTarget.dataset.index,s=c.data.brandPromotionConfig,i=s[u].factoryUserId,l="brandPromotionConfig[".concat(u,"].follow"),f=n.default.getUser()){e.next=7;break}return e.abrupt("return",!1);case 7:return e.prev=7,e.next=10,o.setUserAttentionCancel({userId:i,authorization:f.session,autohomeua:getApp().globalData.autohomeua});case 10:(d=e.sent).result&&c.setData(t({},l,!1)),d.result&&wx.showToast({title:"取关成功"}),e.next=18;break;case 15:e.prev=15,e.t0=e.catch(7),console.error(e.t0);case 18:case"end":return e.stop()}}),r,null,[[7,15]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/brandspace/components/block-brands/index.js'});require("factory-package/pages/brandspace/components/block-brands/index.js");$gwx12_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_31 || [];
function gz$gwx12_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'benefitCenterConfig']])
Z([[2,'&&'],[[6],[[7],[3,'benefitCenterConfig']],[3,'tilesSwitch']],[[6],[[6],[[7],[3,'benefitCenterConfig']],[3,'tilesConfig']],[3,'length']]])
Z([[2,'&&'],[[6],[[7],[3,'benefitCenterConfig']],[3,'horizontalImageSwitch']],[[6],[[6],[[7],[3,'benefitCenterConfig']],[3,'horizontalImageConfig']],[3,'length']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'benefitCenterConfig']],[3,'horizontalImageConfig']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_31=true;
var x=['./factory-package/pages/brandspace/components/block-equity/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_31_1()
var oNJ=_v()
_(r,oNJ)
if(_oz(z,0,e,s,gg)){oNJ.wxVkey=1
var xOJ=_v()
_(oNJ,xOJ)
if(_oz(z,1,e,s,gg)){xOJ.wxVkey=1
}
var oPJ=_v()
_(oNJ,oPJ)
if(_oz(z,2,e,s,gg)){oPJ.wxVkey=1
var fQJ=_v()
_(oPJ,fQJ)
if(_oz(z,3,e,s,gg)){fQJ.wxVkey=1
}
fQJ.wxXCkey=1
}
xOJ.wxXCkey=1
oPJ.wxXCkey=1
}
oNJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandspace/components/block-equity/index.wxml'] = [$gwx12_XC_31, './factory-package/pages/brandspace/components/block-equity/index.wxml'];else __wxAppCode__['factory-package/pages/brandspace/components/block-equity/index.wxml'] = $gwx12_XC_31( './factory-package/pages/brandspace/components/block-equity/index.wxml' );
	;__wxRoute = "factory-package/pages/brandspace/components/block-equity/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandspace/components/block-equity/index.js";define("factory-package/pages/brandspace/components/block-equity/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes");var e=i(require("../../../../../utils/debounce")),t=i(require("../../../../../service/user"));function i(e){return e&&e.__esModule?e:{default:e}}Component({properties:{benefitCenterConfig:{type:Object,value:null},basicConfig:{type:Object,value:null}},data:{swiperAutoPlay:!0,currentIndex:0},pageLifetimes:{show:function(){this.data.swiperAutoPlay||this.setData({swiperAutoPlay:!0})},hide:function(){this.data.swiperAutoPlay&&this.setData({swiperAutoPlay:!1})}},methods:{equitySugerClick:(0,e.default)((function(e){var t=e.currentTarget.dataset.index;getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_equity_suger_click",{siteID:t+1}),this.equityClick(e)}),300),equitySwiperClick:(0,e.default)((function(e){var t=e.currentTarget.dataset.index;getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_equity_swiper_click",{siteID:t+1}),this.equityClick(e)}),300),equityClick:function(e){var i=e.currentTarget.dataset.item;if([2,3,4,5,6].includes(i.activityType)&&!t.default.getUser())return t.default.appLogin({statArgv:{source:0},nativeUrl:i.jumpUrl}),!1;i.jumpUrl&&wx.navigateTo({url:i.jumpUrl,fail:function(e){"navigateTo:fail webview count limit exceed"===e.errMsg&&wx.redirectTo({url:i.jumpUrl})}})},swiperChange:function(e){this.setData({currentIndex:e.detail.current})}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/brandspace/components/block-equity/index.js'});require("factory-package/pages/brandspace/components/block-equity/index.js");$gwx12_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_32 || [];
function gz$gwx12_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'tops']],[3,'length']])
Z([[6],[[7],[3,'bottoms']],[3,'length']])
Z([3,'bindScrollToLower'])
Z([3,'bindScrollToUpper'])
Z([3,'scroll__view'])
Z([1,true])
Z(z[5])
Z([1,false])
Z([[7],[3,'bottoms']])
Z([3,'index'])
Z([3,'jumpClick'])
Z([3,'live__list__item'])
Z([[7],[3,'item']])
Z([3,'living__statusbox live__list__item__statusbox flex-row-center'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'liveStatus']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'liveStatus']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'liveStatus']],[1,2]])
Z(z[14])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_32=true;
var x=['./factory-package/pages/brandspace/components/block-lives/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_32_1()
var hSJ=_v()
_(r,hSJ)
if(_oz(z,0,e,s,gg)){hSJ.wxVkey=1
}
var oTJ=_v()
_(r,oTJ)
if(_oz(z,1,e,s,gg)){oTJ.wxVkey=1
var cUJ=_mz(z,'scroll-view',['bindscrolltolower',2,'bindscrolltoupper',1,'class',2,'enhanced',3,'scrollX',4,'showScrollbar',5],[],e,s,gg)
var oVJ=_v()
_(cUJ,oVJ)
var lWJ=function(tYJ,aXJ,eZJ,gg){
var o2J=_mz(z,'view',['bindtap',10,'class',1,'data-item',2],[],tYJ,aXJ,gg)
var x3J=_n('view')
_rz(z,x3J,'class',13,tYJ,aXJ,gg)
var o4J=_v()
_(x3J,o4J)
if(_oz(z,14,tYJ,aXJ,gg)){o4J.wxVkey=1
}
var f5J=_v()
_(x3J,f5J)
if(_oz(z,15,tYJ,aXJ,gg)){f5J.wxVkey=1
}
var c6J=_v()
_(x3J,c6J)
if(_oz(z,16,tYJ,aXJ,gg)){c6J.wxVkey=1
}
var h7J=_v()
_(x3J,h7J)
if(_oz(z,17,tYJ,aXJ,gg)){h7J.wxVkey=1
}
o4J.wxXCkey=1
f5J.wxXCkey=1
c6J.wxXCkey=1
h7J.wxXCkey=1
_(o2J,x3J)
_(eZJ,o2J)
return eZJ
}
oVJ.wxXCkey=2
_2z(z,8,lWJ,e,s,gg,oVJ,'item','index','index')
_(oTJ,cUJ)
}
hSJ.wxXCkey=1
oTJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandspace/components/block-lives/index.wxml'] = [$gwx12_XC_32, './factory-package/pages/brandspace/components/block-lives/index.wxml'];else __wxAppCode__['factory-package/pages/brandspace/components/block-lives/index.wxml'] = $gwx12_XC_32( './factory-package/pages/brandspace/components/block-lives/index.wxml' );
	;__wxRoute = "factory-package/pages/brandspace/components/block-lives/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandspace/components/block-lives/index.js";define("factory-package/pages/brandspace/components/block-lives/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../../utils/debounce"))&&e.__esModule?e:{default:e};Component({properties:{tops:{type:Array,value:[]},bottoms:{type:Array,value:[]}},data:{scrollBoxContent:"after"},methods:{bindScrollToUpper:function(){this.setData({scrollBoxContent:"after"})},bindScrollToLower:function(){console.log("scroll"),this.setData({scrollBoxContent:"before"})},jumpClick:(0,t.default)((function(e){var t=e.currentTarget.dataset.item.jumpUrl;t&&wx.navigateTo({url:t,fail:function(e){"navigateTo:fail webview count limit exceed"===e.errMsg&&wx.redirectTo({url:t})}})}),300)}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/brandspace/components/block-lives/index.js'});require("factory-package/pages/brandspace/components/block-lives/index.js");$gwx12_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_33 || [];
function gz$gwx12_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'topicConfig']])
Z([3,'index'])
Z([3,'topicClick'])
Z([3,'topic__item'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'topic__content'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'isHotTags']],[[2,'==='],[[6],[[7],[3,'item']],[3,'hotTags']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'isHotTags']],[[2,'==='],[[6],[[7],[3,'item']],[3,'hotTags']],[1,1]]],[[2,'<'],[[6],[[7],[3,'item']],[3,'activityStatus']],[1,3]]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_33=true;
var x=['./factory-package/pages/brandspace/components/block-topic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_33_1()
var c9J=_v()
_(r,c9J)
var o0J=function(aBK,lAK,tCK,gg){
var bEK=_mz(z,'view',['bindtap',2,'class',1,'data-index',2,'data-item',3],[],aBK,lAK,gg)
var oFK=_n('view')
_rz(z,oFK,'class',6,aBK,lAK,gg)
var xGK=_v()
_(oFK,xGK)
if(_oz(z,7,aBK,lAK,gg)){xGK.wxVkey=1
}
var oHK=_v()
_(oFK,oHK)
if(_oz(z,8,aBK,lAK,gg)){oHK.wxVkey=1
}
xGK.wxXCkey=1
oHK.wxXCkey=1
_(bEK,oFK)
_(tCK,bEK)
return tCK
}
c9J.wxXCkey=2
_2z(z,0,o0J,e,s,gg,c9J,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandspace/components/block-topic/index.wxml'] = [$gwx12_XC_33, './factory-package/pages/brandspace/components/block-topic/index.wxml'];else __wxAppCode__['factory-package/pages/brandspace/components/block-topic/index.wxml'] = $gwx12_XC_33( './factory-package/pages/brandspace/components/block-topic/index.wxml' );
	;__wxRoute = "factory-package/pages/brandspace/components/block-topic/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandspace/components/block-topic/index.js";define("factory-package/pages/brandspace/components/block-topic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../../utils/debounce"))&&e.__esModule?e:{default:e};Component({properties:{topicConfig:{type:Array,value:[]}},data:{},methods:{topicClick:(0,t.default)((function(e){var t=e.currentTarget.dataset,i=t.item,r=t.index;getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_topic_click",{siteID:r+1}),i.jumpUrl&&wx.navigateTo({url:i.jumpUrl,fail:function(e){"navigateTo:fail webview count limit exceed"===e.errMsg&&wx.redirectTo({url:i.jumpUrl})}})}),300)}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/brandspace/components/block-topic/index.js'});require("factory-package/pages/brandspace/components/block-topic/index.js");$gwx12_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_34 || [];
function gz$gwx12_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'topicSquareConfig']],[3,'length']])
Z([[7],[3,'topicSquareConfig']])
Z([3,'index'])
Z([3,'topicClick'])
Z([a,[3,'hot-article '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'isHotTags']],[[2,'==='],[[6],[[7],[3,'item']],[3,'hotTags']],[1,0]]],[1,'hot-article--ishot'],[1,'']]])
Z([[7],[3,'index']])
Z([3,'hot__top__title'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'isHotTags']],[[2,'==='],[[6],[[7],[3,'item']],[3,'hotTags']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'isHotTags']],[[2,'==='],[[6],[[7],[3,'item']],[3,'hotTags']],[1,1]]],[[2,'<'],[[6],[[7],[3,'item']],[3,'activityStatus']],[1,3]]])
Z([3,'topicDetailClick'])
Z([3,'hot__content'])
Z(z[5])
Z([[6],[[6],[[7],[3,'item']],[3,'topicInfo']],[3,'badgeName']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_34=true;
var x=['./factory-package/pages/brandspace/components/hot-topic-area/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_34_1()
var cJK=_v()
_(r,cJK)
if(_oz(z,0,e,s,gg)){cJK.wxVkey=1
var hKK=_v()
_(cJK,hKK)
var oLK=function(oNK,cMK,lOK,gg){
var tQK=_mz(z,'view',['bindtap',3,'class',1,'data-index',2],[],oNK,cMK,gg)
var eRK=_n('view')
_rz(z,eRK,'class',6,oNK,cMK,gg)
var bSK=_v()
_(eRK,bSK)
if(_oz(z,7,oNK,cMK,gg)){bSK.wxVkey=1
}
var oTK=_v()
_(eRK,oTK)
if(_oz(z,8,oNK,cMK,gg)){oTK.wxVkey=1
}
bSK.wxXCkey=1
oTK.wxXCkey=1
_(tQK,eRK)
var xUK=_mz(z,'view',['catchtap',9,'class',1,'data-index',2],[],oNK,cMK,gg)
var oVK=_v()
_(xUK,oVK)
if(_oz(z,12,oNK,cMK,gg)){oVK.wxVkey=1
}
oVK.wxXCkey=1
_(tQK,xUK)
_(lOK,tQK)
return lOK
}
hKK.wxXCkey=2
_2z(z,1,oLK,e,s,gg,hKK,'item','index','index')
}
cJK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandspace/components/hot-topic-area/index.wxml'] = [$gwx12_XC_34, './factory-package/pages/brandspace/components/hot-topic-area/index.wxml'];else __wxAppCode__['factory-package/pages/brandspace/components/hot-topic-area/index.wxml'] = $gwx12_XC_34( './factory-package/pages/brandspace/components/hot-topic-area/index.wxml' );
	;__wxRoute = "factory-package/pages/brandspace/components/hot-topic-area/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandspace/components/hot-topic-area/index.js";define("factory-package/pages/brandspace/components/hot-topic-area/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,i=(t=require("../../../../../utils/debounce"))&&t.__esModule?t:{default:t};Component({properties:{topicSquareConfig:{type:Array,value:[]}},methods:{topicClick:(0,i.default)((function(t){var i=t.currentTarget.dataset.index,e=this.data.topicSquareConfig,a=e[i],r=a.activityId,o=a.topicInfo,c=a.activityStatus,u=a.isHotTags,n=a.hotTags;if(u&&n&&c<=2){var l=e[i];return l.jumpUrl&&wx.navigateTo({url:l.jumpUrl,fail:function(t){"navigateTo:fail webview count limit exceed"===t.errMsg&&wx.redirectTo({url:l.jumpUrl})}}),!1}wx.navigateTo({url:"/factory-package/pages/topic/index?activityId=".concat(r,"&topicId=").concat(o.topicId)})}),300),topicDetailClick:(0,i.default)((function(t){var i=t.currentTarget.dataset.index,e=this.data.topicSquareConfig[i].topicInfo;e.jumpUrl&&wx.navigateTo({url:e.jumpUrl,fail:function(t){"navigateTo:fail webview count limit exceed"===t.errMsg&&wx.redirectTo({url:e.jumpUrl})}})}),300)}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/brandspace/components/hot-topic-area/index.js'});require("factory-package/pages/brandspace/components/hot-topic-area/index.js");$gwx12_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_35 || [];
function gz$gwx12_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'title']])
Z([a,[3,'space__block '],[[7],[3,'type']]])
Z([[7],[3,'moretitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_35=true;
var x=['./factory-package/pages/brandspace/components/space-block/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_35_1()
var cXK=_v()
_(r,cXK)
if(_oz(z,0,e,s,gg)){cXK.wxVkey=1
var hYK=_n('view')
_rz(z,hYK,'class',1,e,s,gg)
var oZK=_v()
_(hYK,oZK)
if(_oz(z,2,e,s,gg)){oZK.wxVkey=1
}
var c1K=_n('slot')
_(hYK,c1K)
oZK.wxXCkey=1
_(cXK,hYK)
}
cXK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandspace/components/space-block/index.wxml'] = [$gwx12_XC_35, './factory-package/pages/brandspace/components/space-block/index.wxml'];else __wxAppCode__['factory-package/pages/brandspace/components/space-block/index.wxml'] = $gwx12_XC_35( './factory-package/pages/brandspace/components/space-block/index.wxml' );
	;__wxRoute = "factory-package/pages/brandspace/components/space-block/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandspace/components/space-block/index.js";define("factory-package/pages/brandspace/components/space-block/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../../utils/debounce"))&&e.__esModule?e:{default:e};Component({properties:{type:String,title:{type:String,value:""},moretitle:{type:String,value:""}},data:{},methods:{morePageClick:(0,t.default)((function(e){var t=this.data.type,a="";"brands"===t&&(a="/factory-package/pages/brandfans/index",getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_brand_more_click")),"equity"===t&&(a="/factory-package/pages/equity-center/index",getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_equity_more_click")),"topic"===t&&(a="/factory-package/pages/hottopic/index",getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_topic_more_click")),a&&wx.navigateTo({url:a,fail:function(e){"navigateTo:fail webview count limit exceed"===e.errMsg&&wx.redirectTo({url:a})}})}),100)}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/brandspace/components/space-block/index.js'});require("factory-package/pages/brandspace/components/space-block/index.js");$gwx12_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_36 || [];
function gz$gwx12_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'navBackgroundRender']])
Z([[7],[3,'navTitleColorRender']])
Z(z[0])
Z([3,'品牌空间'])
Z([3,'brandspace-container'])
Z([[2,'&&'],[[7],[3,'headConfig']],[[6],[[7],[3,'headConfig']],[3,'length']]])
Z([[2,'>'],[[6],[[7],[3,'headConfig']],[3,'length']],[1,1]])
Z([3,'brandspace__content'])
Z([[6],[[7],[3,'brandPromotionConfig']],[3,'length']])
Z([3,'品牌粉丝榜'])
Z([3,'品牌推荐'])
Z([3,'brands'])
Z([[7],[3,'basicConfig']])
Z([[7],[3,'brandPromotionConfig']])
Z([3,'brandspace__basic'])
Z([[2,'||'],[[6],[[7],[3,'benefitCenterConfig']],[3,'horizontalImageSwitch']],[[6],[[7],[3,'benefitCenterConfig']],[3,'tilesSwitch']]])
Z([3,'查看更多'])
Z([3,'活动专区'])
Z([3,'equity'])
Z(z[13])
Z([[7],[3,'benefitCenterConfig']])
Z([[6],[[7],[3,'topicConfig']],[3,'length']])
Z(z[17])
Z([3,'热门话题'])
Z([3,'topic'])
Z([[2,'&&'],[[7],[3,'topicConfigSwitch']],[[6],[[7],[3,'topicSquareConfig']],[3,'length']]])
Z([3,'topicClick'])
Z([3,'brandspace'])
Z([[7],[3,'topicSquareConfig']])
Z([[7],[3,'topicConfig']])
Z([[2,'||'],[[6],[[7],[3,'feedTopLive1']],[3,'length']],[[6],[[7],[3,'feedTopLive2']],[3,'length']]])
Z([3,'品牌直播精选'])
Z([3,'live'])
Z([[7],[3,'feedTopLive2']])
Z([[7],[3,'feedTopLive1']])
Z([3,'brandspace__feed'])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'==='],[[6],[[7],[3,'feedList']],[3,'length']],[1,0]]])
Z([3,'暂无数据'])
Z([[6],[[7],[3,'feedList']],[3,'length']])
Z(z[39])
Z([[7],[3,'feedList']])
Z([3,'index'])
Z([3,'xxlCardClick'])
Z(z[0])
Z([[7],[3,'item']])
Z([[2,'>'],[[6],[[7],[3,'feedList']],[3,'length']],[1,0]])
Z([[7],[3,'pageEnd']])
Z([3,'loginSuccess'])
Z([3,'appLogin'])
Z([3,'1000'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_36=true;
var x=['./factory-package/pages/brandspace/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_36_1()
var l3K=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'title',3],[],e,s,gg)
_(r,l3K)
var a4K=_n('view')
_rz(z,a4K,'class',5,e,s,gg)
var t5K=_v()
_(a4K,t5K)
if(_oz(z,6,e,s,gg)){t5K.wxVkey=1
var e6K=_v()
_(t5K,e6K)
if(_oz(z,7,e,s,gg)){e6K.wxVkey=1
}
e6K.wxXCkey=1
}
var b7K=_n('view')
_rz(z,b7K,'class',8,e,s,gg)
var o8K=_v()
_(b7K,o8K)
if(_oz(z,9,e,s,gg)){o8K.wxVkey=1
var x9K=_mz(z,'space-block',['moretitle',10,'title',1,'type',2],[],e,s,gg)
var o0K=_mz(z,'block-brands',['basicConfig',13,'brandPromotionConfig',1],[],e,s,gg)
_(x9K,o0K)
_(o8K,x9K)
}
var fAL=_n('view')
_rz(z,fAL,'class',15,e,s,gg)
var cBL=_v()
_(fAL,cBL)
if(_oz(z,16,e,s,gg)){cBL.wxVkey=1
var cEL=_mz(z,'space-block',['moretitle',17,'title',1,'type',2],[],e,s,gg)
var oFL=_mz(z,'block-equity',['basicConfig',20,'benefitCenterConfig',1],[],e,s,gg)
_(cEL,oFL)
_(cBL,cEL)
}
var hCL=_v()
_(fAL,hCL)
if(_oz(z,22,e,s,gg)){hCL.wxVkey=1
var lGL=_mz(z,'space-block',['moretitle',23,'title',1,'type',2],[],e,s,gg)
var aHL=_n('view')
var tIL=_v()
_(aHL,tIL)
if(_oz(z,26,e,s,gg)){tIL.wxVkey=1
var eJL=_mz(z,'hot-topic-area',['bind:jump',27,'page',1,'topicSquareConfig',2],[],e,s,gg)
_(tIL,eJL)
}
var bKL=_n('block-topic')
_rz(z,bKL,'topicConfig',30,e,s,gg)
_(aHL,bKL)
tIL.wxXCkey=1
tIL.wxXCkey=3
_(lGL,aHL)
_(hCL,lGL)
}
var oDL=_v()
_(fAL,oDL)
if(_oz(z,31,e,s,gg)){oDL.wxVkey=1
var oLL=_mz(z,'space-block',['title',32,'type',1],[],e,s,gg)
var xML=_mz(z,'block-lives',['bottoms',34,'tops',1],[],e,s,gg)
_(oLL,xML)
_(oDL,oLL)
}
cBL.wxXCkey=1
cBL.wxXCkey=3
hCL.wxXCkey=1
hCL.wxXCkey=3
oDL.wxXCkey=1
oDL.wxXCkey=3
_(b7K,fAL)
var oNL=_n('view')
_rz(z,oNL,'class',36,e,s,gg)
var fOL=_v()
_(oNL,fOL)
if(_oz(z,37,e,s,gg)){fOL.wxVkey=1
var cSL=_n('app-nodata')
_rz(z,cSL,'text',38,e,s,gg)
_(fOL,cSL)
}
var cPL=_v()
_(oNL,cPL)
if(_oz(z,39,e,s,gg)){cPL.wxVkey=1
}
var hQL=_v()
_(oNL,hQL)
if(_oz(z,40,e,s,gg)){hQL.wxVkey=1
var oTL=_v()
_(hQL,oTL)
var lUL=function(tWL,aVL,eXL,gg){
var oZL=_mz(z,'list-card',['bind:click',43,'customtap',1,'itemdata',2],[],tWL,aVL,gg)
_(eXL,oZL)
return eXL
}
oTL.wxXCkey=4
_2z(z,41,lUL,e,s,gg,oTL,'item','index','index')
}
var oRL=_v()
_(oNL,oRL)
if(_oz(z,46,e,s,gg)){oRL.wxVkey=1
var x1L=_n('app-load-more')
_rz(z,x1L,'loadEnd',47,e,s,gg)
_(oRL,x1L)
}
fOL.wxXCkey=1
fOL.wxXCkey=3
cPL.wxXCkey=1
hQL.wxXCkey=1
hQL.wxXCkey=3
oRL.wxXCkey=1
oRL.wxXCkey=3
_(b7K,oNL)
o8K.wxXCkey=1
o8K.wxXCkey=3
_(a4K,b7K)
t5K.wxXCkey=1
_(r,a4K)
var o2L=_mz(z,'app-user-login',['bind:success',48,'id',1,'zIndex',2],[],e,s,gg)
_(r,o2L)
var f3L=_n('app-privacy-setting')
_rz(z,f3L,'id',51,e,s,gg)
_(r,f3L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandspace/index.wxml'] = [$gwx12_XC_36, './factory-package/pages/brandspace/index.wxml'];else __wxAppCode__['factory-package/pages/brandspace/index.wxml'] = $gwx12_XC_36( './factory-package/pages/brandspace/index.wxml' );
	;__wxRoute = "factory-package/pages/brandspace/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandspace/index.js";define("factory-package/pages/brandspace/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray");require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=g(require("../../../utils/debounce")),i=g(require("../../../service/user")),o=g(require("../../utils/util")),c=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var n=f(t);if(n&&n.has(e))return n.get(e);var r={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var o=a?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(r,i,o):r[i]=e[i]}r.default=e,n&&n.set(e,r);return r}(require("../../utils/api")),u=require("../../utils/ImageCommon.js"),l=require("../../utils/handleApiUrlToMini"),s=require("../../utils/handleListItem"),p=g(require("../../helper/scrollChangeNavigation"));function f(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,n=new WeakMap;return(f=function(e){return e?n:t})(e)}function g(e){return e&&e.__esModule?e:{default:e}}Page({behaviors:[p.default],data:{swiperAutoPlay:!1,swiperCurrent:0,headConfig:null,basicConfig:null,brandPromotionConfig:[],benefitCenterConfig:null,topicConfig:[],topicSquareConfig:[],feedTopLive1:[],feedTopLive2:[],feedList:[],contentIds:"",pageIndex:1,pageSize:5,pageEnd:!1},onLoad:function(e){var t=this;return r(n().mark((function r(){return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return getApp().AH_STAT.Event.stat("evt","pv","auto_factory_brandspace_pv",e),n.next=3,t.getBaseData();case 3:case"end":return n.stop()}}),r)})))()},onShow:function(){this.data.swiperAutoPlay||this.setData({swiperAutoPlay:!0})},onHide:function(){this.data.swiperAutoPlay&&this.setData({swiperAutoPlay:!1})},onReachBottom:function(){this.getFeedList()},onShareAppMessage:function(){var e=this.data.headConfig;getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_share_click");var t=o.default.setObj2UrlString({sendfrom:"wechat"});return getApp().globalShareAction({title:"品牌空间站",imageUrl:e&&e.length?e[0].coverPicture:"",path:"/".concat(this.route,"?").concat(t)})},loginSuccess:function(){this.getBaseData(-1)},onSwiperChange:function(e){var t=e.detail.current;this.setData({swiperCurrent:t})},swiperClick:(0,a.default)((function(e){var t=e.currentTarget.dataset,n=t.item,r=t.index;if((getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_swiper_click",{siteID:r+1}),[2,3,4,5,6].includes(n.activityType))&&!i.default.getUser())return i.default.appLogin({statArgv:{source:0},nativeUrl:n.jumpUrl}),!1;n.jumpUrl&&wx.navigateTo({url:n.jumpUrl})}),300),topicClick:(0,a.default)((function(e){var t=e.detail,n=t.activityId,r=t.topicId;wx.navigateTo({url:"/factory-package/pages/topic/index?activityId=".concat(n,"&topicId=").concat(r)})}),300),xxlCardClick:(0,a.default)((function(e){var t=e.detail,n=t.jumpUrl,r=t._clickinfo;getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_xxl_card_click",r),n&&wx.navigateTo({url:n,fail:function(e){"navigateTo:fail webview count limit exceed"===e.errMsg&&wx.redirectTo({url:n})}})}),300),getBaseData:function(){var e=arguments,a=this;return r(n().mark((function o(){var s,p,f,g,d,h,m,v,C,b,y,w,I,U,j;return n().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return s=e.length>0&&void 0!==e[0]?e[0]:0,o.prev=1,p=i.default.getUser(),o.next=5,c.getOpenBrandHomeData({authorization:p?p.session:""});case 5:if(!(f=o.sent).returncode){o.next=8;break}throw f;case 8:g=f.result,d=g.headConfig,h=g.basicConfig,m=g.topicConfig,v=g.benefitCenterConfig,C=g.brandPromotionConfig,(b=JSON.parse(JSON.stringify(h))).backgroundColor&&(y=b.backgroundColor.split(",").map((function(e,t){return"".concat(e," ").concat(t?"34%":"0%")})),b.backgroundColor=y.join(",")),w=(d||[]).map((function(e){return e.coverPicture=u.ImageCommon.ConvartImage(e.coverPicture,"750X0_"),e.jumpUrl=(0,l.handleUrl2Path)(e.h5Url),1===e.activityType&&(e.jumpUrl=(0,l.getContentCollectPath)(e.activityId)),[2,3,4,5,6].includes(e.activityType)&&(e.jumpUrl=(0,l.getActivityH5MiniPath)(e.h5Url)),e})).filter((function(e){return e.jumpUrl})),console.log("renderHeadConfig"),console.log(w),I=(C||[]).map((function(e){return e.logo=u.ImageCommon.ConvartImage(e.logo,"64X64_"),e.jumpUrl=(0,l.handleUrl2Path)(e.mUrl),e})),U=(m||[]).map((function(e){return e.jumpUrl=(0,l.handleUrl2Path)(e.h5Url),e.topicInfo&&(e.topicInfo.jumpUrl=(0,l.handleUrl2Path)(e.topicInfo.appUrl)),e})).filter((function(e){return e.jumpUrl})),j=U.filter((function(e){return 1===e.topSwitch&&e.topicInfo})).map((function(e){return e.hotFlag=e.hotFlags,e})),v.horizontalImageSwitch=!1,v.horizontalImageSwitch&&(v.horizontalImageConfig=v.horizontalImageConfig.map((function(e){return e.jumpUrl=(0,l.handleUrl2Path)(e.h5Url),1===e.activityType&&(e.jumpUrl=(0,l.getContentCollectPath)(e.activityId)),[2,3,4,5,6].includes(e.activityType)&&(e.jumpUrl=(0,l.getActivityH5MiniPath)(e.h5Url)),e})).filter((function(e){return e.jumpUrl}))),v.tilesSwitch&&(v.tilesConfig=v.tilesConfig.map((function(e){return e.jumpUrl=(0,l.handleUrl2Path)(e.h5Url),1===e.activityType&&(e.jumpUrl=(0,l.getContentCollectPath)(e.activityId)),[2,3,4,5,6].includes(e.activityType)&&(e.jumpUrl=(0,l.getActivityH5MiniPath)(e.h5Url)),e})).filter((function(e){return e.jumpUrl}))),v.horizontalImageSwitch=v.horizontalImageSwitch&&v.horizontalImageConfig.length,v.tilesSwitch=v.tilesSwitch&&v.tilesConfig.length,a.setData(t(t({},f.result),{},{benefitCenterConfig:v,basicConfig:b,headConfig:w,brandPromotionConfig:I,topicConfig:U.filter((function(e){return!j.map((function(e){return e.id})).includes(e.id)})),topicSquareConfig:j}),r(n().mark((function e(){return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!(s>=0)){e.next=5;break}return e.next=3,a.getFeedBlock();case 3:return e.next=5,a.getFeedList();case 5:case"end":return e.stop()}}),e)})))),o.next=28;break;case 25:o.prev=25,o.t0=o.catch(1),console.log(o.t0);case 28:case"end":return o.stop()}}),o,null,[[1,25]])})))()},getFeedBlock:function(){var e=this;return r(n().mark((function t(){var r,a,i;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,c.getOpenContentBrandHomeLive();case 3:if((r=t.sent).result){t.next=6;break}throw r;case 6:a=r.result.map((function(e){return(0,s.handleLiveItem)(e)})).map((function(e){return e.avator=u.ImageCommon.ConvartImage(e.avator,"44X44_c40_"),e.images=e.images.map((function(e){return u.ImageCommon.ConvartImage(e,"260X146_c43_")})),e})).filter((function(e){return e.jumpUrl})),i=a.filter((function(e){return 1===e.liveStatus})).filter((function(e,t){return 0===t})).map((function(e){return e.images=e.images.map((function(e){return u.ImageCommon.ConvartImage(e,"700X0_")})),e})),e.setData({feedTopLive1:i,feedTopLive2:a.filter((function(e){return!i.length||e.objectid!==i[0].objectid}))}),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(0),console.log(t.t0);case 14:case"end":return t.stop()}}),t,null,[[0,11]])})))()},getFeedList:function(){var t=this;return r(n().mark((function r(){var a,i,o,u,l,p,f,g,d,h;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(a=t.data,i=a.feedList,o=a.contentIds,u=a.pageIndex,l=a.pageSize,!a.pageEnd){n.next=3;break}return n.abrupt("return");case 3:return n.prev=3,n.next=6,c.getOpenContentBrandHomeList({contentIds:o,pageIndex:u,pageSize:l});case 6:p=n.sent,f=p.result,g=f.list,d=f.pages,t.data.contentIds=g.map((function(e){return e.sourceContentId})).toString(),h=(g||[]).map((function(e){return(0,s.handleBackgroundItem)(e)})).filter((function(e){return e})),t.setData({feedList:[].concat(e(i),e(h)),pageIndex:d===u?u:u+1,pageEnd:d===u}),n.next=17;break;case 13:n.prev=13,n.t0=n.catch(3),t.data.contentIds="",console.log(n.t0);case 17:case"end":return n.stop()}}),r,null,[[3,13]])})))()}});
},{isPage:true,isComponent:true,currentFile:'factory-package/pages/brandspace/index.js'});require("factory-package/pages/brandspace/index.js");$gwx12_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_37 || [];
function gz$gwx12_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon__right flex-column-center'])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'receiveStatus']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'receiveStatus']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'receiveStatus']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_37=true;
var x=['./factory-package/pages/equity-center/components/coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_37_1()
var h5L=_n('view')
_rz(z,h5L,'class',0,e,s,gg)
var o6L=_v()
_(h5L,o6L)
if(_oz(z,1,e,s,gg)){o6L.wxVkey=1
}
var c7L=_v()
_(h5L,c7L)
if(_oz(z,2,e,s,gg)){c7L.wxVkey=1
}
var o8L=_v()
_(h5L,o8L)
if(_oz(z,3,e,s,gg)){o8L.wxVkey=1
}
o6L.wxXCkey=1
c7L.wxXCkey=1
o8L.wxXCkey=1
_(r,h5L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/equity-center/components/coupon/index.wxml'] = [$gwx12_XC_37, './factory-package/pages/equity-center/components/coupon/index.wxml'];else __wxAppCode__['factory-package/pages/equity-center/components/coupon/index.wxml'] = $gwx12_XC_37( './factory-package/pages/equity-center/components/coupon/index.wxml' );
	;__wxRoute = "factory-package/pages/equity-center/components/coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/equity-center/components/coupon/index.js";define("factory-package/pages/equity-center/components/coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{itemdata:{type:Object,value:null}},data:{},methods:{buttonClick:function(){this.triggerEvent("click")}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/equity-center/components/coupon/index.js'});require("factory-package/pages/equity-center/components/coupon/index.js");$gwx12_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_38 || [];
function gz$gwx12_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'popupShow']])
Z([3,'layer'])
Z([[2,'==='],[[7],[3,'popupShow']],[1,1]])
Z([[2,'==='],[[7],[3,'popupShow']],[1,2]])
Z([3,'layer__content__coupon'])
Z([3,'rights__title'])
Z([[2,'==='],[[6],[[7],[3,'successInfo']],[3,'couponType']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'successInfo']],[3,'couponType']],[1,12]])
Z([[6],[[7],[3,'successInfo']],[3,'ruleText']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_38=true;
var x=['./factory-package/pages/equity-center/components/receive-coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_38_1()
var a0L=_v()
_(r,a0L)
if(_oz(z,0,e,s,gg)){a0L.wxVkey=1
var tAM=_n('popup-overlay')
var eBM=_n('view')
_rz(z,eBM,'class',1,e,s,gg)
var bCM=_v()
_(eBM,bCM)
if(_oz(z,2,e,s,gg)){bCM.wxVkey=1
}
var oDM=_v()
_(eBM,oDM)
if(_oz(z,3,e,s,gg)){oDM.wxVkey=1
var xEM=_n('view')
_rz(z,xEM,'class',4,e,s,gg)
var fGM=_n('view')
_rz(z,fGM,'class',5,e,s,gg)
var cHM=_v()
_(fGM,cHM)
if(_oz(z,6,e,s,gg)){cHM.wxVkey=1
}
var hIM=_v()
_(fGM,hIM)
if(_oz(z,7,e,s,gg)){hIM.wxVkey=1
}
cHM.wxXCkey=1
hIM.wxXCkey=1
_(xEM,fGM)
var oFM=_v()
_(xEM,oFM)
if(_oz(z,8,e,s,gg)){oFM.wxVkey=1
}
oFM.wxXCkey=1
_(oDM,xEM)
}
bCM.wxXCkey=1
oDM.wxXCkey=1
_(tAM,eBM)
_(a0L,tAM)
}
a0L.wxXCkey=1
a0L.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/equity-center/components/receive-coupon/index.wxml'] = [$gwx12_XC_38, './factory-package/pages/equity-center/components/receive-coupon/index.wxml'];else __wxAppCode__['factory-package/pages/equity-center/components/receive-coupon/index.wxml'] = $gwx12_XC_38( './factory-package/pages/equity-center/components/receive-coupon/index.wxml' );
	;__wxRoute = "factory-package/pages/equity-center/components/receive-coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/equity-center/components/receive-coupon/index.js";define("factory-package/pages/equity-center/components/receive-coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=i(require("../../../../../utils/debounce")),a=i(require("../../../../../service/user")),o=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=u(t);if(r&&r.has(e))return r.get(e);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if("default"!==o&&Object.prototype.hasOwnProperty.call(e,o)){var i=a?Object.getOwnPropertyDescriptor(e,o):null;i&&(i.get||i.set)?Object.defineProperty(n,o,i):n[o]=e[o]}n.default=e,r&&r.set(e,n);return n}(require("../../../../utils/api"));function u(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(u=function(e){return e?r:t})(e)}function i(e){return e&&e.__esModule?e:{default:e}}Component({properties:{},data:{popupShow:0,activityObj:null,successInfo:null},methods:{showClick:function(e){this.setData({popupShow:1,activityObj:e,successInfo:null})},cancelReveiveClick:function(){this.setData({popupShow:0,activityObj:null,successInfo:null})},followReveiveClick:(0,n.default)((function(){var e=this.data.activityObj.factoryUserId;this.setFollow(e)}),300),toBrandHomeClick:(0,n.default)((function(){var e=this.data.activityObj.factoryUserId;this.cancelReveiveClick(),wx.navigateTo({url:"/factory-package/pages/brandhome/index?brandUserId=".concat(e)})}),300),setFollow:function(e){var n=this;return r(t().mark((function r(){var u,i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(u=a.default.getUser()){t.next=4;break}return a.default.appLogin({statArgv:{source:0}}),t.abrupt("return",!1);case 4:return t.prev=4,t.next=7,o.setUserAttentionAdd({userId:e,authorization:u.session,autohomeua:getApp().globalData.autohomeua});case 7:if((i=t.sent).result){t.next=10;break}throw i;case 10:n.receiveCoupon(),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(4),console.error(t.t0);case 16:case"end":return t.stop()}}),r,null,[[4,13]])})))()},receiveCoupon:function(){var n=this;return r(t().mark((function r(){var u,i,s,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return u=n.data.activityObj,wx.showLoading(),t.prev=2,i=a.default.getUser(),t.next=6,o.receiveCoupon(e(e({},u),{},{appId:"rights",autohomeua:getApp().globalData.autohomeua,pcpopclub:i.session,authorization:i.session}));case 6:if((s=t.sent).result.length){t.next=9;break}throw s;case 9:wx.hideLoading(),c=s.result[0],n.triggerEvent("success"),n.setData({successInfo:c,popupShow:2}),t.next=20;break;case 15:t.prev=15,t.t0=t.catch(2),console.error(t.t0),wx.hideLoading(),t.t0.returncode&&wx.showToast({icon:"none",duration:2e3,title:t.t0.message});case 20:case"end":return t.stop()}}),r,null,[[2,15]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/equity-center/components/receive-coupon/index.js'});require("factory-package/pages/equity-center/components/receive-coupon/index.js");$gwx12_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_39 || [];
function gz$gwx12_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'权益中心'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'swiperList']],[3,'length']]],[[2,'!'],[[6],[[7],[3,'couponList']],[3,'length']]]],[[2,'!'],[[6],[[7],[3,'activityList']],[3,'length']]]])
Z([3,'container'])
Z([[6],[[7],[3,'swiperList']],[3,'length']])
Z([[6],[[7],[3,'couponList']],[3,'length']])
Z([[7],[3,'couponList']])
Z([3,'index'])
Z([3,'receiveCouponClick'])
Z([[7],[3,'item']])
Z(z[14])
Z([[6],[[7],[3,'activityList']],[3,'length']])
Z([3,'receiveCouponSuccess'])
Z([3,'activityCoupon'])
Z([3,'loginSuccess'])
Z([3,'appLogin'])
Z([3,'1000'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_39=true;
var x=['./factory-package/pages/equity-center/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_39_1()
var cKM=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,cKM)
var oLM=_mz(z,'page-loading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,oLM)
var lMM=_n('view')
_rz(z,lMM,'hidden',6,e,s,gg)
var aNM=_v()
_(lMM,aNM)
if(_oz(z,7,e,s,gg)){aNM.wxVkey=1
var tOM=_n('app-nodata')
_(aNM,tOM)
}
var ePM=_n('view')
_rz(z,ePM,'class',8,e,s,gg)
var bQM=_v()
_(ePM,bQM)
if(_oz(z,9,e,s,gg)){bQM.wxVkey=1
}
var oRM=_v()
_(ePM,oRM)
if(_oz(z,10,e,s,gg)){oRM.wxVkey=1
var oTM=_v()
_(oRM,oTM)
var fUM=function(hWM,cVM,oXM,gg){
var oZM=_mz(z,'coupon',['bind:click',13,'data-item',1,'itemdata',2],[],hWM,cVM,gg)
_(oXM,oZM)
return oXM
}
oTM.wxXCkey=4
_2z(z,11,fUM,e,s,gg,oTM,'item','index','index')
}
var xSM=_v()
_(ePM,xSM)
if(_oz(z,16,e,s,gg)){xSM.wxVkey=1
}
bQM.wxXCkey=1
oRM.wxXCkey=1
oRM.wxXCkey=3
xSM.wxXCkey=1
_(lMM,ePM)
aNM.wxXCkey=1
aNM.wxXCkey=3
_(r,lMM)
var l1M=_mz(z,'receive-coupon',['bind:success',17,'id',1],[],e,s,gg)
_(r,l1M)
var a2M=_mz(z,'app-user-login',['bind:success',19,'id',1,'zIndex',2],[],e,s,gg)
_(r,a2M)
var t3M=_n('app-privacy-setting')
_rz(z,t3M,'id',22,e,s,gg)
_(r,t3M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/equity-center/index.wxml'] = [$gwx12_XC_39, './factory-package/pages/equity-center/index.wxml'];else __wxAppCode__['factory-package/pages/equity-center/index.wxml'] = $gwx12_XC_39( './factory-package/pages/equity-center/index.wxml' );
	;__wxRoute = "factory-package/pages/equity-center/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/equity-center/index.js";define("factory-package/pages/equity-center/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=o(require("../../../utils/debounce")),i=o(require("../../../service/user")),n=function(t,e){if(!e&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var r=u(e);if(r&&r.has(t))return r.get(t);var i={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var a in t)if("default"!==a&&Object.prototype.hasOwnProperty.call(t,a)){var o=n?Object.getOwnPropertyDescriptor(t,a):null;o&&(o.get||o.set)?Object.defineProperty(i,a,o):i[a]=t[a]}i.default=t,r&&r.set(t,i);return i}(require("../../utils/api")),a=require("../../utils/handleApiUrlToMini");function u(t){if("function"!=typeof WeakMap)return null;var e=new WeakMap,r=new WeakMap;return(u=function(t){return t?r:e})(t)}function o(t){return t&&t.__esModule?t:{default:t}}Page({data:{networkAwait:!0,networkFailed:!1,swiperList:[],swiperAutoPlay:!1,swiperCurrent:0,couponList:[],activityList:[]},onLoad:function(t){getApp().AH_STAT.Event.stat("evt","pv","auto_factory_equitycenter_pv",t),this.getEquityBanner(),this.getEquityCoupon()},onReady:function(){this.setData({networkAwait:!1})},onShow:function(){this.data.swiperAutoPlay||this.setData({swiperAutoPlay:!0})},onHide:function(){this.data.swiperAutoPlay&&this.setData({swiperAutoPlay:!1})},onShareAppMessage:function(){return{title:"权益中心",path:"/".concat(this.route)}},onSwiperChange:function(t){var e=t.detail.current;this.setData({swiperCurrent:e})},swiperClick:(0,r.default)((function(t){var e=t.currentTarget.dataset,r=e.item,n=e.index;if((getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_equitycenter_swiper_click",{siteID:n+1}),r.jumpUrl.indexOf("/h5/index")>0)&&!i.default.getUser())return i.default.appLogin({statArgv:{source:0},nativeUrl:r.jumpUrl}),!1;r.jumpUrl&&wx.navigateTo({url:r.jumpUrl,fail:function(t){"navigateTo:fail webview count limit exceed"===t.errMsg&&wx.redirectTo({url:r.jumpUrl})}})}),300),receiveCouponClick:(0,r.default)((function(t){if(!i.default.getUser())return i.default.appLogin({statArgv:{source:0}}),!1;var e=t.currentTarget.dataset.item,r=this.selectComponent("#activityCoupon");r&&r.showClick({activityId:e.activityId,activityName:e.activityName,factoryId:e.factoryId,factoryName:e.factoryName,displayArea:e.displayArea,packetId:e.redPacketKey,num:e.fixedAmount,factoryUserId:e.factoryUserId})}),300),receiveCouponSuccess:function(){this.getEquityCoupon()},activityClick:(0,r.default)((function(t){var e=i.default.getUser(),r=t.currentTarget.dataset.item;if(!e)return i.default.appLogin({statArgv:{source:0},nativeUrl:r.jumpUrl}),!1;r.jumpUrl&&wx.navigateTo({url:r.jumpUrl,fail:function(t){"navigateTo:fail webview count limit exceed"===t.errMsg&&wx.redirectTo({url:r.jumpUrl})}})}),300),getEquityBanner:function(){var r=this;return e(t().mark((function e(){var i,u,o,c,s,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,n.getOpenBrandHomeRightsBanner();case 3:i=t.sent,u=i.result,o=u.brandActivityConfig,c=u.headConfig,s=o.map((function(t){return t.jumpUrl=(0,a.handleUrl2Path)(t.h5Url),1===t.activityType&&(t.jumpUrl=(0,a.getContentCollectPath)(t.activityId)),[2,3,4,5,6].includes(t.activityType)&&(t.jumpUrl=(0,a.getActivityH5MiniPath)(t.h5Url)),t})).filter((function(t){return t.jumpUrl})),l=c.map((function(t){return t.jumpUrl=(0,a.handleUrl2Path)(t.h5Url),1===t.activityType&&(t.jumpUrl=(0,a.getContentCollectPath)(t.activityId)),[2,3,4,5,6].includes(t.activityType)&&(t.jumpUrl=(0,a.getActivityH5MiniPath)(t.h5Url)),t})).filter((function(t){return t.jumpUrl})),r.setData({activityList:s,swiperList:l}),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(0),console.error(t.t0);case 13:case"end":return t.stop()}}),e,null,[[0,10]])})))()},getEquityCoupon:function(){var r=this;return e(t().mark((function e(){var a,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,a=i.default.getUser(),t.next=4,n.getOpenBrandHomeRightsCoupon({authorization:a?a.session:""});case 4:u=t.sent,r.setData({couponList:u.result||[]}),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0),console.error(t.t0);case 11:case"end":return t.stop()}}),e,null,[[0,8]])})))()}});
},{isPage:true,isComponent:true,currentFile:'factory-package/pages/equity-center/index.js'});require("factory-package/pages/equity-center/index.js");$gwx12_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_40 || [];
function gz$gwx12_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([[7],[3,'seriesName']])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[7],[3,'isNoData']])
Z([[8],'wxParseData',[[6],[[7],[3,'article']],[3,'nodes']]])
Z([3,'wxParse'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_40=true;
var x=['./factory-package/pages/garagedetail/index.wxml','../../wxParse/wxParse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_40_1()
var b5M=e_[x[0]].i
_ai(b5M,x[1],e_,x[0],1,1)
var o6M=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,o6M)
var x7M=_mz(z,'page-loading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,x7M)
var o8M=_n('view')
_rz(z,o8M,'hidden',6,e,s,gg)
var f9M=_v()
_(o8M,f9M)
if(_oz(z,7,e,s,gg)){f9M.wxVkey=1
var c0M=_n('app-nodata')
_(f9M,c0M)
}
else{f9M.wxVkey=2
var hAN=_v()
_(f9M,hAN)
var oBN=_oz(z,9,e,s,gg)
var cCN=_gd(x[0],oBN,e_,d_)
if(cCN){
var oDN=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
hAN.wxXCkey=3
cCN(oDN,oDN,hAN,gg)
gg.f=cur_globalf
}
else _w(oBN,x[0],5,207)
}
f9M.wxXCkey=1
f9M.wxXCkey=3
_(r,o8M)
var lEN=_n('app-privacy-setting')
_rz(z,lEN,'id',10,e,s,gg)
_(r,lEN)
b5M.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/garagedetail/index.wxml'] = [$gwx12_XC_40, './factory-package/pages/garagedetail/index.wxml'];else __wxAppCode__['factory-package/pages/garagedetail/index.wxml'] = $gwx12_XC_40( './factory-package/pages/garagedetail/index.wxml' );
	;__wxRoute = "factory-package/pages/garagedetail/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/garagedetail/index.js";define("factory-package/pages/garagedetail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=u(require("../../../utils/debounce")),n=u(require("../../wxParse/wxParse.js")),i=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=d(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var s=n?Object.getOwnPropertyDescriptor(e,i):null;s&&(s.get||s.set)?Object.defineProperty(a,i,s):a[i]=e[i]}a.default=e,r&&r.set(e,a);return a}(require("../../utils/api")),s=u(require("../../utils/util")),o=require("../../utils/constLinkIds");function d(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(d=function(e){return e?r:t})(e)}function u(e){return e&&e.__esModule?e:{default:e}}Page({data:{brandId:0,factoryId:0,seriesId:0,seriesName:"",seriesPic:"",networkAwait:!0,networkFailed:!1,isNoData:!1},onLoad:function(e){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_factory_garagedetail_pv",e),this.setData({brandId:e.brandId,factoryId:e.factoryId,seriesId:e.seriesId},(function(){t.getSeriesDetail()}))},onReload:function(){var e=this;return r(t().mark((function r(){var a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a=e.options,e.setData({brandId:a.brandId||0,factoryId:a.factoryId||0,seriesId:a.seriesId||0,networkAwait:!0,networkFailed:!1},(function(){e.getSeriesDetail()}));case 2:case"end":return t.stop()}}),r)})))()},getSeriesDetail:function(){var a=this;return r(t().mark((function r(){var s,d,u,c,l,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=a.data,d=s.brandId,u=s.factoryId,c=s.seriesId,t.prev=1,t.next=4,i.getOpenSeriesDetail({seriesId:c});case 4:if((l=t.sent).result){t.next=7;break}throw l;case 7:if(f=l.result.seriesDetail){t.next=11;break}return a.setData({isNoData:!0,networkAwait:!1}),t.abrupt("return");case 11:n.default.wxParse("article","html",f,a,0),a.setData(e(e({},l.result),{},{brandId:d||l.result.brandId,factoryId:u||l.result.factoryId,networkAwait:!1})),getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{brandid:d,factoryid:u,seriesid:c,linkid:o.FACTORY_GARAGEINDEX_DETAIL_LINKID}),t.next=20;break;case 16:t.prev=16,t.t0=t.catch(1),console.error(t.t0),a.setData({networkAwait:!1,networkFailed:!0});case 20:case"end":return t.stop()}}),r,null,[[1,16]])})))()},yysjTap:(0,a.default)((function(e){var t=this.data,r=t.brandId,a=t.factoryId,n=t.seriesId;getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{brandid:r,factoryid:a,seriesid:n,linkid:o.FACTORY_GARAGEINDEX_DETAIL_LINKID});var i=s.default.setObj2UrlString({brandId:r,factoryId:a,seriesId:n,linkId:o.FACTORY_GARAGEINDEX_DETAIL_LINKID});wx.navigateTo({url:"/factory-package/pages/test-drive/index?".concat(i)})}),300),configTap:(0,a.default)((function(e){var t=this.data.seriesId;wx.navigateTo({url:"/car-package/pages/series-config/index?seriesid=".concat(t)})}),300)});
},{isPage:true,isComponent:true,currentFile:'factory-package/pages/garagedetail/index.js'});require("factory-package/pages/garagedetail/index.js");$gwx12_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_41 || [];
function gz$gwx12_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'主推车系'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[7],[3,'currentKey']])
Z([3,'onTabChange'])
Z([3,'#111E36'])
Z([[7],[3,'tabList']])
Z([1,false])
Z([3,'content__list'])
Z([[7],[3,'seriesInfo']])
Z([3,'index'])
Z([3,'clickSeriesItem'])
Z([3,'content__list__item'])
Z([[7],[3,'item']])
Z(z[17])
Z([[2,'==='],[[6],[[7],[3,'seriesInfo']],[3,'length']],[1,0]])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_41=true;
var x=['./factory-package/pages/garageindex/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_41_1()
var tGN=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,tGN)
var eHN=_mz(z,'page-loading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,eHN)
var bIN=_n('view')
_rz(z,bIN,'hidden',6,e,s,gg)
var oJN=_mz(z,'app-tab-list',['slide',-1,'activeTab',7,'bind:switch',1,'tabActiveTextColor',2,'tabs',3,'underline',4],[],e,s,gg)
_(bIN,oJN)
var xKN=_n('view')
_rz(z,xKN,'class',12,e,s,gg)
var fMN=_v()
_(xKN,fMN)
var cNN=function(oPN,hON,cQN,gg){
var lSN=_mz(z,'view',['bindtap',15,'class',1,'data-item',2],[],oPN,hON,gg)
var aTN=_n('series-card')
_rz(z,aTN,'item',18,oPN,hON,gg)
_(lSN,aTN)
_(cQN,lSN)
return cQN
}
fMN.wxXCkey=4
_2z(z,13,cNN,e,s,gg,fMN,'item','index','index')
var oLN=_v()
_(xKN,oLN)
if(_oz(z,19,e,s,gg)){oLN.wxVkey=1
var tUN=_n('app-nodata')
_(oLN,tUN)
}
oLN.wxXCkey=1
oLN.wxXCkey=3
_(bIN,xKN)
_(r,bIN)
var eVN=_n('app-privacy-setting')
_rz(z,eVN,'id',20,e,s,gg)
_(r,eVN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/garageindex/index.wxml'] = [$gwx12_XC_41, './factory-package/pages/garageindex/index.wxml'];else __wxAppCode__['factory-package/pages/garageindex/index.wxml'] = $gwx12_XC_41( './factory-package/pages/garageindex/index.wxml' );
	;__wxRoute = "factory-package/pages/garageindex/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/garageindex/index.js";define("factory-package/pages/garageindex/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=o(require("../../../utils/debounce")),a=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=s(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var o=n?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(a,i,o):a[i]=e[i]}a.default=e,r&&r.set(e,a);return a}(require("../../utils/api")),n=o(require("../../utils/util")),i=require("../../utils/constLinkIds");function s(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(s=function(e){return e?r:t})(e)}function o(e){return e&&e.__esModule?e:{default:e}}Page({data:{navigationBarHeight:getApp().globalData.navigationBarHeight,swiperCurrent:0,tabList:[],currentKey:"",swiperList:[],networkAwait:!0,networkFailed:!1},onLoad:function(e){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_factory_garageindex_pv",e);var r=e.brandId,a=e.factoryId;this.setData({brandId:r,factoryId:a},(function(){t.pageBaseData()}))},onReload:function(){var r=this;return t(e().mark((function t(){var a,n,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a=r.options,n=a.brandId,i=a.factoryId,r.setData({brandId:n,factoryId:i,networkAwait:!0,networkFailed:!1},(function(){r.pageBaseData()}));case 2:case"end":return e.stop()}}),t)})))()},onTabChange:(0,r.default)((function(r){var a=this,n=r.detail.obj.key;this.setData({currentKey:n},t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.seriesList();case 2:case"end":return e.stop()}}),t)}))))}),300),onSwiperChange:function(e){var t=e.detail.current;this.swiperItemShow(t),this.setData({swiperCurrent:t})},swiperItemShow:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,t=this.data,r=t.brandId,a=t.factoryId;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{position:e,brandid:r,factoryid:a,linkid:i.FACTORY_GARAGEINDEX_LINKID})},clickSeriesItem:(0,r.default)((function(e){var t=e.currentTarget.dataset.item,r=this.data,a=r.brandId,i=r.factoryId,s=n.default.setObj2UrlString({brandId:a,factoryId:i,seriesId:t.seriesId||t.eventContent});wx.navigateTo({url:"/factory-package/pages/garagedetail/index?".concat(s)})}),300),yysjTap:(0,r.default)((function(e){var t=e.currentTarget.dataset.item,r=this.data,a=r.brandId,s=r.factoryId,o=r.swiperCurrent;getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{position:o,brandid:a,factoryid:s,linkid:i.FACTORY_GARAGEINDEX_LINKID});var c=n.default.setObj2UrlString({brandId:a,factoryId:s,seriesId:t.seriesId||t.eventContent,linkId:i.FACTORY_GARAGEINDEX_LINKID});wx.navigateTo({url:"/factory-package/pages/test-drive/index?".concat(c)})}),300),pageBaseData:function(){var r=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.getImgList();case 2:return e.next=4,r.getSeriesTypeList();case 4:case"end":return e.stop()}}),t)})))()},getImgList:function(){var r=this;return t(e().mark((function t(){var n,i,s,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.data,i=n.brandId,s=n.factoryId,e.prev=1,e.next=4,a.getOpenMainPageImgList({brandId:i,factoryId:s});case 4:if((o=e.sent).result){e.next=7;break}throw o;case 7:r.setData({swiperList:o.result.items.filter((function(e){return 4===e.eventType}))},(function(){r.swiperItemShow()})),e.next=14;break;case 10:e.prev=10,e.t0=e.catch(1),console.error(e.t0),r.setData({networkAwait:!1,networkFailed:!0});case 14:case"end":return e.stop()}}),t,null,[[1,10]])})))()},getSeriesTypeList:function(){var r=this;return t(e().mark((function n(){var i,s,o,c;return e().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return i=r.data,s=i.brandId,o=i.factoryId,n.prev=1,n.next=4,a.getOpenSeriesLoveLevelTypeList({brandId:s,factoryId:o});case 4:(c=n.sent).result.map((function(e){e.tabName=e.typeName,e.key=e.id})),r.setData({tabList:c.result,currentKey:c.result[0].id},t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.seriesList();case 2:case"end":return e.stop()}}),t)})))),n.next=12;break;case 9:n.prev=9,n.t0=n.catch(1),console.log(n.t0);case 12:case"end":return n.stop()}}),n,null,[[1,9]])})))()},seriesList:function(){var r=this;return t(e().mark((function t(){var n,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.data.currentKey,e.prev=1,e.next=4,a.getOpenSeriesLoveLevelTypeDetailList({levelTypeId:n});case 4:(i=e.sent).result.map((function(e){var t=Math.floor(parseFloat(e.minprice))/1e4,r=Math.floor(parseFloat(e.maxprice))/1e4;e.seriesPrice="".concat(t,"-").concat(r,"万")})),r.setData({seriesInfo:i.result,networkAwait:!1,networkFailed:!1}),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(1),console.log("error",e.t0);case 12:case"end":return e.stop()}}),t,null,[[1,9]])})))()}});
},{isPage:true,isComponent:true,currentFile:'factory-package/pages/garageindex/index.js'});require("factory-package/pages/garageindex/index.js");$gwx12_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_42 || [];
function gz$gwx12_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'jumpClick'])
Z([3,'card'])
Z([3,'card__title ellipsis2'])
Z([[6],[[7],[3,'itemdata']],[3,'isRefine']])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'activityStatus']],[1,2]])
Z([3,'card__branduser flex-row-between'])
Z([3,'brandUserClick'])
Z([3,'branduser__info flex-row-center'])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'factoryBrandUserInfo']],[3,'approveBrand']])
Z([3,'branduser__follow'])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'isFollow']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'isFollow']],[1,1]])
Z([[6],[[7],[3,'itemdata']],[3,'badgeIcon']])
Z([3,'footer__operate__right'])
Z([[6],[[7],[3,'itemdata']],[3,'replyCount']])
Z([[6],[[7],[3,'itemdata']],[3,'likeCount']])
Z([[6],[[7],[3,'itemdata']],[3,'viewCount']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_42=true;
var x=['./factory-package/pages/hottopic/components/topic-list-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_42_1()
var oXN=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oZN=_n('view')
_rz(z,oZN,'class',2,e,s,gg)
var f1N=_v()
_(oZN,f1N)
if(_oz(z,3,e,s,gg)){f1N.wxVkey=1
}
var c2N=_v()
_(oZN,c2N)
if(_oz(z,4,e,s,gg)){c2N.wxVkey=1
}
f1N.wxXCkey=1
c2N.wxXCkey=1
_(oXN,oZN)
var h3N=_n('view')
_rz(z,h3N,'class',5,e,s,gg)
var o4N=_mz(z,'view',['catchtap',6,'class',1],[],e,s,gg)
var c5N=_v()
_(o4N,c5N)
if(_oz(z,8,e,s,gg)){c5N.wxVkey=1
}
c5N.wxXCkey=1
_(h3N,o4N)
var o6N=_n('view')
_rz(z,o6N,'class',9,e,s,gg)
var l7N=_v()
_(o6N,l7N)
if(_oz(z,10,e,s,gg)){l7N.wxVkey=1
}
var a8N=_v()
_(o6N,a8N)
if(_oz(z,11,e,s,gg)){a8N.wxVkey=1
}
l7N.wxXCkey=1
a8N.wxXCkey=1
_(h3N,o6N)
_(oXN,h3N)
var xYN=_v()
_(oXN,xYN)
if(_oz(z,12,e,s,gg)){xYN.wxVkey=1
}
var t9N=_n('view')
_rz(z,t9N,'class',13,e,s,gg)
var e0N=_v()
_(t9N,e0N)
if(_oz(z,14,e,s,gg)){e0N.wxVkey=1
}
var bAO=_v()
_(t9N,bAO)
if(_oz(z,15,e,s,gg)){bAO.wxVkey=1
}
var oBO=_v()
_(t9N,oBO)
if(_oz(z,16,e,s,gg)){oBO.wxVkey=1
}
e0N.wxXCkey=1
bAO.wxXCkey=1
oBO.wxXCkey=1
_(oXN,t9N)
xYN.wxXCkey=1
_(r,oXN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/hottopic/components/topic-list-card/index.wxml'] = [$gwx12_XC_42, './factory-package/pages/hottopic/components/topic-list-card/index.wxml'];else __wxAppCode__['factory-package/pages/hottopic/components/topic-list-card/index.wxml'] = $gwx12_XC_42( './factory-package/pages/hottopic/components/topic-list-card/index.wxml' );
	;__wxRoute = "factory-package/pages/hottopic/components/topic-list-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/hottopic/components/topic-list-card/index.js";define("factory-package/pages/hottopic/components/topic-list-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a,t=(a=require("../../../../../utils/debounce"))&&a.__esModule?a:{default:a};Component({properties:{itemdata:{type:Object,value:null}},data:{avatarDefault:"",defaultImgUrl:"https://x.autoimg.cn/news/miniprogram/touxiang2.png",operateList:[{icon:"https://z.autoimg.cn/miniprogram_service/wxapp/brand/camp/icon-reply.png",value:"222"},{icon:"https://z.autoimg.cn/miniprogram_service/wxapp/brand/camp/icon-like.png",value:"222"},{icon:"https://z.autoimg.cn/miniprogram_service/wxapp/brand/camp/icon-preview.png",value:"222"}]},methods:{avatarError:function(){this.setData({avatarDefault:this.data.defaultImgUrl})},brandUserClick:(0,t.default)((function(){var a=this.data.itemdata.factoryUserId;wx.navigateTo({url:"/factory-package/pages/brandhome/index?brandUserId=".concat(a)})}),300),jumpClick:(0,t.default)((function(){var a=this.data.itemdata,t=a.topicId,e=a.activityId,i=a.activityStatus,c=a.factoryUserId,r=a.factoryBrandUserInfo.factoryId;2!==i?wx.navigateTo({url:"/factory-package/pages/topic/index?activityId=".concat(e,"&topicId=").concat(t,"&brandUserId=").concat(r)}):wx.navigateTo({url:"/factory-package/pages/activity/content-collect/index?activityId=".concat(e,"&factoryUserId=").concat(c,"&factoryId=").concat(r)})}),300),followClick:function(){var a=this.data.itemdata.factoryUserId;this.triggerEvent("follow",a)}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/hottopic/components/topic-list-card/index.js'});require("factory-package/pages/hottopic/components/topic-list-card/index.js");$gwx12_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_43 || [];
function gz$gwx12_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'navBackgroundRender']])
Z([[7],[3,'navTitleColorRender']])
Z(z[0])
Z([3,'全部话题'])
Z([3,'container'])
Z([[6],[[7],[3,'swiperList']],[3,'length']])
Z([3,'content__list'])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'==='],[[6],[[7],[3,'pageList']],[3,'length']],[1,0]]])
Z([3,'暂无数据'])
Z([[7],[3,'pageList']])
Z([3,'index'])
Z([3,'followClick'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'pageList']],[3,'length']])
Z([[7],[3,'pageEnd']])
Z([3,'loginSuccess'])
Z([3,'appLogin'])
Z([3,'1000'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_43=true;
var x=['./factory-package/pages/hottopic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_43_1()
var oDO=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'title',3],[],e,s,gg)
_(r,oDO)
var fEO=_n('view')
_rz(z,fEO,'class',5,e,s,gg)
var cFO=_v()
_(fEO,cFO)
if(_oz(z,6,e,s,gg)){cFO.wxVkey=1
}
var hGO=_n('view')
_rz(z,hGO,'class',7,e,s,gg)
var oHO=_v()
_(hGO,oHO)
if(_oz(z,8,e,s,gg)){oHO.wxVkey=1
var oJO=_n('app-nodata')
_rz(z,oJO,'text',9,e,s,gg)
_(oHO,oJO)
}
var lKO=_v()
_(hGO,lKO)
var aLO=function(eNO,tMO,bOO,gg){
var xQO=_mz(z,'topic-list-card',['bind:follow',12,'itemdata',1],[],eNO,tMO,gg)
_(bOO,xQO)
return bOO
}
lKO.wxXCkey=4
_2z(z,10,aLO,e,s,gg,lKO,'item','index','index')
var cIO=_v()
_(hGO,cIO)
if(_oz(z,14,e,s,gg)){cIO.wxVkey=1
var oRO=_n('app-load-more')
_rz(z,oRO,'loadEnd',15,e,s,gg)
_(cIO,oRO)
}
oHO.wxXCkey=1
oHO.wxXCkey=3
cIO.wxXCkey=1
cIO.wxXCkey=3
_(fEO,hGO)
cFO.wxXCkey=1
_(r,fEO)
var fSO=_mz(z,'app-user-login',['bind:success',16,'id',1,'zIndex',2],[],e,s,gg)
_(r,fSO)
var cTO=_n('app-privacy-setting')
_rz(z,cTO,'id',19,e,s,gg)
_(r,cTO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/hottopic/index.wxml'] = [$gwx12_XC_43, './factory-package/pages/hottopic/index.wxml'];else __wxAppCode__['factory-package/pages/hottopic/index.wxml'] = $gwx12_XC_43( './factory-package/pages/hottopic/index.wxml' );
	;__wxRoute = "factory-package/pages/hottopic/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/hottopic/index.js";define("factory-package/pages/hottopic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray");require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=c(require("../../../utils/debounce")),n=c(require("../../../service/user")),i=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=o(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var s=n?Object.getOwnPropertyDescriptor(e,i):null;s&&(s.get||s.set)?Object.defineProperty(a,i,s):a[i]=e[i]}a.default=e,r&&r.set(e,a);return a}(require("../../utils/api")),s=require("../../utils/handleApiUrlToMini"),u=c(require("../../helper/scrollChangeNavigation"));function o(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(o=function(e){return e?r:t})(e)}function c(e){return e&&e.__esModule?e:{default:e}}Page({behaviors:[u.default],data:{swiperList:[],swiperAutoPlay:!1,swiperCurrent:0,brandId:-1,brandName:"",pageIndex:1,pageSize:10,pageList:[],pageEnd:!1},onLoad:function(e){getApp().AH_STAT.Event.stat("evt","pv","auto_factory_hottopic_pv",e),this.getPageSWiper(),this.getPageList()},onShow:function(){var e=this;this.data.swiperAutoPlay||this.setData({swiperAutoPlay:!0});var t=this.data,r=t.brandId,a=t.selectBrand;a&&a.brandId!==r&&this.setData({brandId:a.brandId<0?0:a.brandId,brandName:a.brandId<0?"":a.brandName,selectBrandId:0,pageIndex:1,pageList:[],pageEnd:!1},(function(){e.getPageList()}))},onHide:function(){this.data.swiperAutoPlay&&this.setData({swiperAutoPlay:!1})},onReachBottom:function(){this.getPageList()},onSwiperChange:function(e){var t=e.detail.current;this.setData({swiperCurrent:t})},swiperClick:(0,a.default)((function(e){var t=e.currentTarget.dataset,r=t.item,a=t.index;getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_hottopic_swiper_click",{siteID:a+1}),r.jumpUrl&&wx.navigateTo({url:r.jumpUrl})}),300),clickSelectBrand:(0,a.default)((function(e){wx.navigateTo({url:"/factory-package/pages/select-brand/index"})}),300),followClick:(0,a.default)((function(e){this.setFollow(e.detail)}),300),setFollow:function(e){var a=this;return r(t().mark((function r(){var s,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s=n.default.getUser()){t.next=4;break}return n.default.appLogin({statArgv:{source:0}}),t.abrupt("return",!1);case 4:return u=a.data.pageList,t.prev=5,t.next=8,i.setUserAttentionAdd({userId:e,authorization:s.session,autohomeua:getApp().globalData.autohomeua});case 8:t.sent.result&&a.setData({pageList:u.map((function(t){return t.factoryUserId===e&&(t.isFollow=1),t}))}),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(5),console.error(t.t0);case 15:case"end":return t.stop()}}),r,null,[[5,12]])})))()},getPageSWiper:function(){var e=this;return r(t().mark((function r(){var a,n,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,i.getOpenMainPageHotTopic({previewOrSave:1});case 3:a=t.sent,n=a.result.config,u=(n||[]).filter((function(e){return[2,3].includes(e.type)})).map((function(e){return e.jumpUrl=(0,s.getContentCollectPath)(e.activityId),e})).filter((function(e){return e})),e.setData({swiperList:u}),t.next=11;break;case 9:t.prev=9,t.t0=t.catch(0);case 11:case"end":return t.stop()}}),r,null,[[0,9]])})))()},getPageList:function(){var a=this;return r(t().mark((function r(){var n,s,u,o,c,p,l,d,f,g,h;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=a.data,s=n.brandId,u=n.pageIndex,o=n.pageSize,c=n.pageList,!n.pageEnd){t.next=3;break}return t.abrupt("return");case 3:return t.prev=3,t.next=6,i.getOpenMainSearchHotTopicList({factoryId:s>0?s:0,brandId:s>0?s:0,pageNum:u,pageSize:o});case 6:return p=t.sent,l=p.result,d=l.list,f=l.total,t.next=10,a.getBrandUserState(d);case 10:g=t.sent,g=[].concat(e(c),e(g)),h=g.length===f,a.setData({pageList:g,pageIndex:h?u:u+1,pageEnd:h}),t.next=20;break;case 16:t.prev=16,t.t0=t.catch(3),console.error(t.t0),1===u&&a.setData({pageList:[],pageEnd:!0});case 20:case"end":return t.stop()}}),r,null,[[3,16]])})))()},getBrandUserState:function(a){return r(t().mark((function r(){var s,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s=n.default.getUser()){t.next=3;break}return t.abrupt("return",a.map((function(e){return e.isFollow=0,e})));case 3:return t.prev=3,t.next=6,i.getUserAttentionStates({userIds:e(new Set(a.map((function(e){return e.factoryUserId})))).join(","),authorization:s.session});case 6:u=t.sent,a=a.map((function(e){e.isFollow=0;var t=(u.result||[]).filter((function(t){return t.userId===e.factoryUserId}));return t.length&&(e.isFollow=t[0].isFollow),e})),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(3),console.error(t.t0);case 13:return t.abrupt("return",a);case 14:case"end":return t.stop()}}),r,null,[[3,10]])})))()}});
},{isPage:true,isComponent:true,currentFile:'factory-package/pages/hottopic/index.js'});require("factory-package/pages/hottopic/index.js");$gwx12_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_44 || [];
function gz$gwx12_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'品牌选择'])
Z([3,'reloadData'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_44=true;
var x=['./factory-package/pages/select-brand/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_44_1()
var oVO=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,oVO)
var cWO=_mz(z,'pageLoading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,cWO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/select-brand/index.wxml'] = [$gwx12_XC_44, './factory-package/pages/select-brand/index.wxml'];else __wxAppCode__['factory-package/pages/select-brand/index.wxml'] = $gwx12_XC_44( './factory-package/pages/select-brand/index.wxml' );
	;__wxRoute = "factory-package/pages/select-brand/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/select-brand/index.js";define("factory-package/pages/select-brand/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../@babel/runtime/helpers/defineProperty"),a=function(t,e){if(!e&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var r=u(e);if(r&&r.has(t))return r.get(t);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in t)if("default"!==o&&Object.prototype.hasOwnProperty.call(t,o)){var i=a?Object.getOwnPropertyDescriptor(t,o):null;i&&(i.get||i.set)?Object.defineProperty(n,o,i):n[o]=t[o]}n.default=t,r&&r.set(t,n);return n}(require("../../utils/api")),o=c(require("../../../utils/debounce.js")),i=c(require("../../../utils/throttle"));function c(t){return t&&t.__esModule?t:{default:t}}function u(t){if("function"!=typeof WeakMap)return null;var e=new WeakMap,r=new WeakMap;return(u=function(t){return t?r:e})(t)}var l=getApp(),s=l.AH_STAT,h=l.globalData.isIphoneX,f="";Page({data:n(n({isIphoneX:h,networkAwait:!0,networkFailed:!1,list:[],current:"A",alphabet:[],touching:!1,_tops:[],_anchorHeight:0,_anchorItemH:0,_anchorItemW:0,_anchorTop:0,selectedBrand:[]},"networkFailed",!1),"networkAwait",!0),onLoad:function(t){s.Event.stat("evt","pv","auto_mini_tools_select_brand_pv",t),f="",this.__scrollTo=(0,i.default)(this._scrollTo,100,{}),this.__onScroll=(0,i.default)(this._onScroll,100,{})},onReady:function(){this.getBaseData()},onReload:function(){var t=this;this.setData({networkAwait:!0,networkFailed:!1},(function(){t.getBaseData()}))},onScroll:function(t){this.data.touching||this.__onScroll(t)},_onScroll:function(t){var e=0;try{e=t.detail.scrollTop}catch(t){}var r=this.data,n=r._tops,a=r.alphabet,o=e,i="";if(o<n[0])i=a[0];else for(var c=0,u=n.length;c<u-1;c++)o>=n[c]&&o<n[c+1]&&(i=a[c]);i||(i=a[a.length-1]),i!=r.current&&this.setData({current:i})},intoViewStart:function(t){f&&clearTimeout(f),this.__scrollTo(t)},_scrollTo:function(t){var e=this.data;this.data.touching=!0;var r=t.changedTouches[0].clientY;if(!(r<=e._anchorTop||r>=e._anchorTop+e._anchorHeight)){var n=Math.floor((r-e._anchorTop)/e._anchorItemH),a=e.alphabet[n];a!=e.current&&this.setData({current:a,intoView:a,touching:!0})}},intoViewEnd:function(){var t=this;f=setTimeout((function(){clearTimeout(f),t.data.touching=!1,t.setData({touching:!1})}),500)},checkAll:(0,o.default)((function(t){var e=getCurrentPages();e[e.length-2].setData({selectBrand:{brandId:-1,brandName:""}},(function(){wx.navigateBack()}))}),300),checkBrand:(0,o.default)((function(t){var e=t.currentTarget.dataset.item,r=getCurrentPages();r[r.length-2].setData({selectBrand:{brandId:e.id,brandName:e.name}},(function(){wx.navigateBack()}))}),300),getBaseData:function(){var n=this;return r(t().mark((function r(){var o,i,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,a.getOpenHomeCarBrandList();case 3:if((o=t.sent).result){t.next=6;break}throw o;case 6:i=o.result,c=e(new Set(i.map((function(t){return t.bfirstletter})))),n.setData({list:c.map((function(t){return{firstletter:t,branditems:i.filter((function(e){return e.bfirstletter===t}))}})),alphabet:c,current:c[0],networkAwait:!1},(function(){var t=n,e=wx.createSelectorQuery();e.selectAll(".letter__item").boundingClientRect((function(e){var r=e.map((function(t){return t.top}));t.data._tops=r})).exec(),e.select(".anchor-list").boundingClientRect((function(e){t.data._anchorHeight=e.height,t.data._anchorItemH=e.height/t.data.alphabet.length,t.data._anchorItemW=e.width,t.data._anchorTop=e.top})).exec()})),t.next=15;break;case 11:t.prev=11,t.t0=t.catch(0),console.error(t.t0),n.setData({networkAwait:!1,networkFailed:!0});case 15:case"end":return t.stop()}}),r,null,[[0,11]])})))()}});
},{isPage:true,isComponent:true,currentFile:'factory-package/pages/select-brand/index.js'});require("factory-package/pages/select-brand/index.js");$gwx12_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_45 || [];
function gz$gwx12_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'container flex-column-between'])
Z([1,true])
Z(z[4])
Z([3,'服务网点'])
Z([3,'selectCity'])
Z([3,'location flex-row-between'])
Z([[6],[[7],[3,'cityInfo']],[3,'cityid']])
Z([3,'onReachBottom'])
Z([3,'scroll__view'])
Z(z[4])
Z([3,'scroll__view__block'])
Z([[6],[[7],[3,'dealer']],[3,'list']])
Z([3,'index'])
Z([3,'inquiryClick'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'list'])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'dealer']],[3,'list']],[3,'length']],[1,0]],[[6],[[7],[3,'dealer']],[3,'pageEnd']]])
Z([3,'暂无服务网点信息'])
Z([3,'已到底部，去看看其他内容'])
Z([[6],[[7],[3,'dealer']],[3,'pageEnd']])
Z([3,'switchCity'])
Z([3,'selectCityId'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_45=true;
var x=['./factory-package/pages/servicenet/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_45_1()
var lYO=_mz(z,'page-loading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,lYO)
var aZO=_n('view')
_rz(z,aZO,'class',3,e,s,gg)
var t1O=_mz(z,'app-navigation',['back',4,'home',1,'title',2],[],e,s,gg)
_(aZO,t1O)
var e2O=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var b3O=_v()
_(e2O,b3O)
if(_oz(z,9,e,s,gg)){b3O.wxVkey=1
}
b3O.wxXCkey=1
_(aZO,e2O)
var o4O=_mz(z,'scroll-view',['bindscrolltolower',10,'class',1,'scrollY',2],[],e,s,gg)
var x5O=_n('view')
_rz(z,x5O,'class',13,e,s,gg)
var f7O=_v()
_(x5O,f7O)
var c8O=function(o0O,h9O,cAP,gg){
var lCP=_mz(z,'outlets-card',['bind:inquiry',16,'data-index',1,'item',2,'pageName',3],[],o0O,h9O,gg)
_(cAP,lCP)
return cAP
}
f7O.wxXCkey=4
_2z(z,14,c8O,e,s,gg,f7O,'item','index','index')
var o6O=_v()
_(x5O,o6O)
if(_oz(z,20,e,s,gg)){o6O.wxVkey=1
var aDP=_n('listNodata')
_rz(z,aDP,'text',21,e,s,gg)
_(o6O,aDP)
}
else{o6O.wxVkey=2
var tEP=_mz(z,'app-load-more',['endText',22,'loadEnd',1],[],e,s,gg)
_(o6O,tEP)
}
o6O.wxXCkey=1
o6O.wxXCkey=3
o6O.wxXCkey=3
_(o4O,x5O)
_(aZO,o4O)
_(r,aZO)
var eFP=_mz(z,'select-city',['bind:select',24,'id',1],[],e,s,gg)
_(r,eFP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/servicenet/index.wxml'] = [$gwx12_XC_45, './factory-package/pages/servicenet/index.wxml'];else __wxAppCode__['factory-package/pages/servicenet/index.wxml'] = $gwx12_XC_45( './factory-package/pages/servicenet/index.wxml' );
	;__wxRoute = "factory-package/pages/servicenet/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/servicenet/index.js";define("factory-package/pages/servicenet/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=d(require("../../../service/location")),n=d(require("../../../utils/debounce")),i=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=s(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var o=n?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(a,i,o):a[i]=e[i]}a.default=e,r&&r.set(e,a);return a}(require("../../utils/api")),o=d(require("../../utils/util")),c=require("../../utils/constLinkIds");function s(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(s=function(e){return e?r:t})(e)}function d(e){return e&&e.__esModule?e:{default:e}}Page({data:{brandId:0,factoryId:0,dealer:{list:[],pageIndex:1,pageSize:5,pageEnd:!1},networkAwait:!0,networkFailed:!1},onLoad:function(e){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_factory_servicenet_pv",e);var r=e.brandId,a=e.factoryId;this.setData({brandId:r,factoryId:a},(function(){t.getLocation()}))},onReload:function(){var e=this,t=this.options,r=t.brandId,a=t.factoryId;this.setData({brandId:r,factoryId:a,networkAwait:!0,networkFailed:!1},(function(){e.getLocation()}))},onReachBottom:function(e){var a=this,n=this.data.dealer,i=n.pageEnd,o=n.pageIndex;i||this.setData({"dealer.pageEnd":!1,"dealer.pageIndex":o+1},r(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.DealerNetwork();case 2:case"end":return e.stop()}}),e)}))))},selectCity:(0,n.default)((function(e){getApp().AH_STAT.Event.stat("evt","click","auto_factory_servicenet_selcity_click"),this.selectComponent("#selectCityId").showLayer()}),300),switchCity:(0,n.default)((function(e){var a=this,n=e.detail;this.setData({"cityInfo.cityid":n.homeCityId,"cityInfo.cityname":n.cityName},r(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a.selectComponent("#selectCityId").hideLayer(),e.next=3,a.DealerNetwork(0);case 3:case"end":return e.stop()}}),e)}))))}),300),inquiryClick:(0,n.default)((function(e){var t=e.currentTarget.dataset.index,r=this.data,a=r.brandId,n=r.factoryId;getApp().AH_STAT.Event.stat("evt","click","auto_factory_servicenet_drive_click"),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{position:t,brandid:a,factoryid:n,linkid:c.FACTORY_HOME_BEAN_SERVICE_LINKID});var i=o.default.setObj2UrlString({brandId:a,factoryId:n,linkId:c.FACTORY_HOME_BEAN_SERVICE_LINKID});wx.navigateTo({url:"/factory-package/pages/test-drive/index?".concat(i)})}),300),getLocation:function(){var e=this;return r(t().mark((function n(){var i;return t().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,a.default.getArea();case 2:i=n.sent,e.setData({cityInfo:i},r(t().mark((function r(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.DealerNetwork(0);case 2:case"end":return t.stop()}}),r)}))));case 4:case"end":return n.stop()}}),n)})))()},DealerNetwork:function(){var a=arguments,n=this;return r(t().mark((function r(){var o,c,s,d,u,l,f,p,v,y,I,_,h,g;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=a.length>0&&void 0!==a[0]?a[0]:1,c=n.data,s=c.brandId,d=c.factoryId,u=c.cityInfo,l=u.cityid,f=u.latitude,p=u.longitude,v=c.dealer,y=v.list,I=v.pageIndex,_=v.pageSize,o||n.setData({"dealer.pageIndex":1,"dealer.list":[],"dealer.pageEnd":!1}),t.prev=3,t.next=6,i.getOpenSeriesDealerList({brandId:s,factoryId:d,cityId:l||110100,lon:p,lat:f,pageIndex:I,pageSize:_});case 6:h=t.sent,(g=h.result.list).map((function(e){e.distance=e.distance>1e3?"999km+":e.distance.toFixed(2)+"km"})),n.setData({"dealer.list":[].concat(e(n.data.dealer.list),e(g)),"dealer.pageEnd":g.length<_,networkFailed:!1},(function(){n.serviceObserverInquiry()})),t.next=16;break;case 12:t.prev=12,t.t0=t.catch(3),console.log("error",t.t0),n.setData({"dealer.list":y,"dealer.pageEnd":!0,networkFailed:!0});case 16:return t.prev=16,n.setData({networkAwait:!1}),t.finish(16);case 19:case"end":return t.stop()}}),r,null,[[3,12,16,19]])})))()},serviceObserverInquiry:function(){var e=this.data,t=e.brandId,r=e.factoryId;this.__observerCard&&this.__observerCard.disconnect(),this.__observerCard=wx.createIntersectionObserver(this,{observeAll:!0}),this.__observerCard.relativeToViewport({top:-80,bottom:-80}).observe(".inquiry__observer",(function(e){if(0!=e.intersectionRatio){var a=e.dataset.index;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{position:a,brandid:t,factoryid:r,linkid:c.FACTORY_HOME_BEAN_SERVICE_LINKID})}}))}});
},{isPage:true,isComponent:true,currentFile:'factory-package/pages/servicenet/index.js'});require("factory-package/pages/servicenet/index.js");$gwx12_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_46 || [];
function gz$gwx12_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([1,true])
Z(z[1])
Z([3,'预约试驾'])
Z([3,'minimum__submit__cinsth'])
Z([[7],[3,'submitName']])
Z([3,'minimum__submit__cin'])
Z([[7],[3,'submitPhone']])
Z(z[7])
Z([[7],[3,'isCodeBoxShow']])
Z([3,'selSeriesSuccessClick'])
Z([[7],[3,'brandId']])
Z([[7],[3,'factoryId']])
Z([3,'factorySelSeries'])
Z([3,'selCitySuccessClick'])
Z([3,'factorySelCity'])
Z([3,'selDealerSuccessClick'])
Z([[7],[3,'cityInfo']])
Z(z[12])
Z([[7],[3,'factoryUserId']])
Z([3,'factorySelDealer'])
Z([[7],[3,'seriesId']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_46=true;
var x=['./factory-package/pages/test-drive/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_46_1()
var oHP=_n('view')
_rz(z,oHP,'class',0,e,s,gg)
var xIP=_mz(z,'app-navigation',['back',1,'home',1,'title',2],[],e,s,gg)
_(oHP,xIP)
var oJP=_n('view')
_rz(z,oJP,'class',4,e,s,gg)
var fKP=_v()
_(oJP,fKP)
if(_oz(z,5,e,s,gg)){fKP.wxVkey=1
}
var hMP=_n('view')
_rz(z,hMP,'class',6,e,s,gg)
var oNP=_v()
_(hMP,oNP)
if(_oz(z,7,e,s,gg)){oNP.wxVkey=1
var oPP=_n('app-inquiry-safe')
_(oNP,oPP)
}
var cOP=_v()
_(hMP,cOP)
if(_oz(z,8,e,s,gg)){cOP.wxVkey=1
}
oNP.wxXCkey=1
oNP.wxXCkey=3
cOP.wxXCkey=1
_(oJP,hMP)
var cLP=_v()
_(oJP,cLP)
if(_oz(z,9,e,s,gg)){cLP.wxVkey=1
}
fKP.wxXCkey=1
cLP.wxXCkey=1
_(oHP,oJP)
_(r,oHP)
var lQP=_mz(z,'select-series',['bind:series',10,'brandId',1,'factoryId',2,'id',3],[],e,s,gg)
_(r,lQP)
var aRP=_mz(z,'select-city',['bind:select',14,'id',1],[],e,s,gg)
_(r,aRP)
var tSP=_mz(z,'select-dealers',['bind:dealer',16,'cityInfo',1,'factoryId',2,'factoryUserId',3,'id',4,'seriesId',5],[],e,s,gg)
_(r,tSP)
var eTP=_n('app-privacy-setting')
_rz(z,eTP,'id',22,e,s,gg)
_(r,eTP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/test-drive/index.wxml'] = [$gwx12_XC_46, './factory-package/pages/test-drive/index.wxml'];else __wxAppCode__['factory-package/pages/test-drive/index.wxml'] = $gwx12_XC_46( './factory-package/pages/test-drive/index.wxml' );
	;__wxRoute = "factory-package/pages/test-drive/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/test-drive/index.js";define("factory-package/pages/test-drive/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=r(require("../../helper/inquiry")),e=r(require("../../../utils/util")),a=require("../../utils/constLinkIds");function r(t){return t&&t.__esModule?t:{default:t}}Page({behaviors:[t.default],data:{},onLoad:function(t){t.linkId=t.linkId||a.FACTORY_DEFAULT_LINKID,getApp().AH_STAT.Event.stat("evt","pv","auto_factory_testdrive_pv",t),this.getPageData(t)},onShareAppMessage:function(){var t=this.data,a=t.linkId,r=t.seriesId,i=t.brandId,n=t.factoryId;return{title:"预约试驾",imageUrl:t.carInfo.carImage,path:"/".concat(this.route).concat(e.default.setQueryParam({linkId:a,brandId:i,seriesId:r,factoryId:n}))}}});
},{isPage:true,isComponent:true,currentFile:'factory-package/pages/test-drive/index.js'});require("factory-package/pages/test-drive/index.js");$gwx12_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_47 || [];
function gz$gwx12_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'navBackgroundRender']])
Z([[7],[3,'navTitleColorRender']])
Z(z[0])
Z([3,'话题详情'])
Z([3,'container'])
Z([a,[3,'padding-top: '],[[7],[3,'navigationBarHeight']],[3,'px;']])
Z([3,'header flex-column-between'])
Z([[7],[3,'hotFlag']])
Z([[2,'||'],[[7],[3,'participateNumber']],[[7],[3,'viewCount']]])
Z([3,'content__list'])
Z([[7],[3,'pageList']])
Z([3,'index'])
Z([3,'feedListClick'])
Z(z[0])
Z([[7],[3,'item']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'pageList']],[3,'length']],[1,0]],[[7],[3,'pageEnd']]])
Z([3,'暂无数据'])
Z([[2,'!=='],[[6],[[7],[3,'pageList']],[3,'length']],[1,0]])
Z([[7],[3,'pageEnd']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_47=true;
var x=['./factory-package/pages/topic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_47_1()
var oVP=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'title',3],[],e,s,gg)
_(r,oVP)
var xWP=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oXP=_n('view')
_rz(z,oXP,'class',7,e,s,gg)
var fYP=_v()
_(oXP,fYP)
if(_oz(z,8,e,s,gg)){fYP.wxVkey=1
}
var cZP=_v()
_(oXP,cZP)
if(_oz(z,9,e,s,gg)){cZP.wxVkey=1
}
fYP.wxXCkey=1
cZP.wxXCkey=1
_(xWP,oXP)
var h1P=_n('view')
_rz(z,h1P,'class',10,e,s,gg)
var o4P=_v()
_(h1P,o4P)
var l5P=function(t7P,a6P,e8P,gg){
var o0P=_mz(z,'list-card',['bind:click',13,'customtap',1,'itemdata',2],[],t7P,a6P,gg)
_(e8P,o0P)
return e8P
}
o4P.wxXCkey=4
_2z(z,11,l5P,e,s,gg,o4P,'item','index','index')
var o2P=_v()
_(h1P,o2P)
if(_oz(z,16,e,s,gg)){o2P.wxVkey=1
var xAQ=_n('app-nodata')
_rz(z,xAQ,'text',17,e,s,gg)
_(o2P,xAQ)
}
var c3P=_v()
_(h1P,c3P)
if(_oz(z,18,e,s,gg)){c3P.wxVkey=1
var oBQ=_n('app-load-more')
_rz(z,oBQ,'loadEnd',19,e,s,gg)
_(c3P,oBQ)
}
o2P.wxXCkey=1
o2P.wxXCkey=3
c3P.wxXCkey=1
c3P.wxXCkey=3
_(xWP,h1P)
_(r,xWP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/topic/index.wxml'] = [$gwx12_XC_47, './factory-package/pages/topic/index.wxml'];else __wxAppCode__['factory-package/pages/topic/index.wxml'] = $gwx12_XC_47( './factory-package/pages/topic/index.wxml' );
	;__wxRoute = "factory-package/pages/topic/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/topic/index.js";define("factory-package/pages/topic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=u(require("../../../utils/debounce")),i=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var a=c(t);if(a&&a.has(e))return a.get(e);var r={},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if("default"!==n&&Object.prototype.hasOwnProperty.call(e,n)){var o=i?Object.getOwnPropertyDescriptor(e,n):null;o&&(o.get||o.set)?Object.defineProperty(r,n,o):r[n]=e[n]}r.default=e,a&&a.set(e,r);return r}(require("../../utils/api")),n=require("../../utils/handleListItem"),o=u(require("../../helper/scrollChangeNavigation"));function c(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(c=function(e){return e?a:t})(e)}function u(e){return e&&e.__esModule?e:{default:e}}Page({behaviors:[o.default],data:{navigationBarHeight:getApp().globalData.navigationBarHeight,topicId:0,brandUserId:0,activityId:0,activityName:"",hotFlag:0,participateNumber:0,viewCount:0,_pageLoading:!1,pageIndex:1,pageSize:10,pageList:[],pageEnd:!1},onLoad:function(e){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_factory_topic_pv",e),this.setData({activityId:e.activityId||0,topicId:e.topicId||0,brandUserId:e.brandUserId||0},(function(){t.getBaseData(),t.getListByTopic()}))},onReachBottom:function(){this.data._pageLoading||this.data.pageEnd||this.getListByTopic()},feedListClick:(0,r.default)((function(e){var t=e.detail,a=t.jumpUrl,r=t.objectid;getApp().AH_STAT.Event.stat("evt","click","auto_ps_homepage_httiezi_click",{objectid:r}),a&&wx.navigateTo({url:a,fail:function(e){"navigateTo:fail webview count limit exceed"===e.errMsg&&wx.redirectTo({url:a})}})}),300),getBaseData:function(){var e=this;return a(t().mark((function a(){var r,n,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data.activityId,t.prev=1,t.next=4,i.getOpenMainPageTopicCounts({activityId:r});case 4:if((n=t.sent).result){t.next=7;break}throw n;case 7:o=n.result,e.setData({activityName:o.activityName,hotFlag:o.hotFlag,participateNumber:o.participateNumber,viewCount:o.viewCount}),t.next=13;break;case 11:t.prev=11,t.t0=t.catch(1);case 13:case"end":return t.stop()}}),a,null,[[1,11]])})))()},getListByTopic:function(){var r=this;return a(t().mark((function a(){var o,c,u,p,s,d,l,g,v,f,h,b,y;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=r.data,c=o.topicId,u=o.activityId,p=o.pageIndex,s=o.pageSize,d=o.pageList,r.data._pageLoading=!0,t.prev=2,t.next=5,i.getOpenActivityContentList({topicId:c,activityId:u,pageIndex:p,pageSize:s});case 5:if((l=t.sent).result){t.next=8;break}throw l;case 8:g=l.result,v=g.list,f=g.pages,h=(v||[]).map((function(e){return(0,n.handleBBSItem)(e)})),b=[].concat(e(d),e(h)),y=p===f,r.setData({pageList:b,pageEnd:y,pageIndex:y?p:p+1}),t.next=19;break;case 15:t.prev=15,t.t0=t.catch(2),console.error(t.t0),1===p&&r.setData({pageList:[],pageEnd:!0});case 19:return t.prev=19,r.data._pageLoading=!1,t.finish(19);case 22:case"end":return t.stop()}}),a,null,[[2,15,19,22]])})))()}});
},{isPage:true,isComponent:true,currentFile:'factory-package/pages/topic/index.js'});require("factory-package/pages/topic/index.js");$gwx12_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_48 || [];
function gz$gwx12_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'navBackgroundRender']])
Z([[7],[3,'navTitleColorRender']])
Z(z[0])
Z([[7],[3,'pageNoData']])
Z([[7],[3,'pageNoDataMessage']])
Z([[7],[3,'videoData']])
Z([[6],[[7],[3,'videoData']],[3,'isPlayEnd']])
Z([[6],[[6],[[7],[3,'recommend']],[3,'list']],[3,'length']])
Z([3,'conten__box'])
Z([[6],[[7],[3,'memberInfo']],[3,'brandUserId']])
Z([[7],[3,'contentType']])
Z([3,'authorId'])
Z(z[0])
Z([[7],[3,'memberInfo']])
Z([[7],[3,'objectid']])
Z([[8],'wxParseData',[[6],[[7],[3,'article']],[3,'nodes']]])
Z([3,'wxParse'])
Z([[6],[[7],[3,'realtimeData']],[3,'viewCount']])
Z([[6],[[7],[3,'memberInfo']],[3,'isShowNickname']])
Z(z[8])
Z([3,'recommend__list'])
Z([[6],[[7],[3,'recommend']],[3,'list']])
Z([3,'index'])
Z([3,'detailRecommendClick'])
Z(z[0])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[2,'!'],[[6],[[7],[3,'recommend']],[3,'pageEnd']]])
Z([[7],[3,'spacePopInfo']])
Z([3,'getRedpack'])
Z(z[29])
Z(z[11])
Z([3,'followPop'])
Z([3,'inquiryClick'])
Z([3,'likeClick'])
Z([[7],[3,'realtimeData']])
Z([3,'appInquiryId'])
Z([3,'selCitySuccessClick'])
Z([3,'factorySelCity'])
Z([3,'loginSuccess'])
Z([3,'appLogin'])
Z([3,'1000'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_48=true;
var x=['./factory-package/pages/video-detail/index.wxml','../../wxParse/wxParse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_48_1()
var cDQ=e_[x[0]].i
_ai(cDQ,x[1],e_,x[0],3,2)
var oFQ=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2],[],e,s,gg)
_(r,oFQ)
var hEQ=_v()
_(r,hEQ)
if(_oz(z,4,e,s,gg)){hEQ.wxVkey=1
var cGQ=_n('page-nodata')
_rz(z,cGQ,'text',5,e,s,gg)
_(hEQ,cGQ)
}
else{hEQ.wxVkey=2
var oHQ=_v()
_(hEQ,oHQ)
if(_oz(z,6,e,s,gg)){oHQ.wxVkey=1
var tKQ=_v()
_(oHQ,tKQ)
if(_oz(z,7,e,s,gg)){tKQ.wxVkey=1
var eLQ=_v()
_(tKQ,eLQ)
if(_oz(z,8,e,s,gg)){eLQ.wxVkey=1
}
eLQ.wxXCkey=1
}
tKQ.wxXCkey=1
}
var bMQ=_n('view')
_rz(z,bMQ,'class',9,e,s,gg)
var oNQ=_v()
_(bMQ,oNQ)
if(_oz(z,10,e,s,gg)){oNQ.wxVkey=1
var fQQ=_mz(z,'article-author',['contentType',11,'id',1,'isVideo',2,'memberInfo',3,'objectid',4],[],e,s,gg)
_(oNQ,fQQ)
}
var cRQ=_v()
_(bMQ,cRQ)
var hSQ=_oz(z,17,e,s,gg)
var oTQ=_gd(x[0],hSQ,e_,d_)
if(oTQ){
var cUQ=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
cRQ.wxXCkey=3
oTQ(cUQ,cUQ,cRQ,gg)
gg.f=cur_globalf
}
else _w(hSQ,x[0],9,1895)
var xOQ=_v()
_(bMQ,xOQ)
if(_oz(z,18,e,s,gg)){xOQ.wxVkey=1
}
var oPQ=_v()
_(bMQ,oPQ)
if(_oz(z,19,e,s,gg)){oPQ.wxVkey=1
}
oNQ.wxXCkey=1
oNQ.wxXCkey=3
xOQ.wxXCkey=1
oPQ.wxXCkey=1
_(hEQ,bMQ)
var lIQ=_v()
_(hEQ,lIQ)
if(_oz(z,20,e,s,gg)){lIQ.wxVkey=1
var oVQ=_n('view')
_rz(z,oVQ,'class',21,e,s,gg)
var aXQ=_v()
_(oVQ,aXQ)
var tYQ=function(b1Q,eZQ,o2Q,gg){
var o4Q=_mz(z,'list-card',['bind:click',24,'customtap',1,'data-index',2,'itemdata',3],[],b1Q,eZQ,gg)
_(o2Q,o4Q)
return o2Q
}
aXQ.wxXCkey=4
_2z(z,22,tYQ,e,s,gg,aXQ,'item','index','index')
var lWQ=_v()
_(oVQ,lWQ)
if(_oz(z,28,e,s,gg)){lWQ.wxVkey=1
}
lWQ.wxXCkey=1
_(lIQ,oVQ)
}
var aJQ=_v()
_(hEQ,aJQ)
if(_oz(z,29,e,s,gg)){aJQ.wxVkey=1
var f5Q=_mz(z,'follow-pop',['bind:getRedpack',30,'brandInfo',1,'contentType',2,'id',3],[],e,s,gg)
_(aJQ,f5Q)
}
var c6Q=_mz(z,'operate-area',['bind:inquiry',34,'bind:like',1,'realtimeData',2],[],e,s,gg)
_(hEQ,c6Q)
var h7Q=_n('app-inquiry-factory')
_rz(z,h7Q,'id',37,e,s,gg)
_(hEQ,h7Q)
var o8Q=_mz(z,'select-city',['bind:select',38,'id',1],[],e,s,gg)
_(hEQ,o8Q)
var c9Q=_mz(z,'app-user-login',['bind:success',40,'id',1,'zIndex',2],[],e,s,gg)
_(hEQ,c9Q)
oHQ.wxXCkey=1
lIQ.wxXCkey=1
lIQ.wxXCkey=3
aJQ.wxXCkey=1
aJQ.wxXCkey=3
}
var o0Q=_n('app-privacy-setting')
_rz(z,o0Q,'id',43,e,s,gg)
_(r,o0Q)
hEQ.wxXCkey=1
hEQ.wxXCkey=3
hEQ.wxXCkey=3
cDQ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/video-detail/index.wxml'] = [$gwx12_XC_48, './factory-package/pages/video-detail/index.wxml'];else __wxAppCode__['factory-package/pages/video-detail/index.wxml'] = $gwx12_XC_48( './factory-package/pages/video-detail/index.wxml' );
	;__wxRoute = "factory-package/pages/video-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/video-detail/index.js";define("factory-package/pages/video-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=f(require("../../../requests/request")),r=f(require("../../utils/util")),n=f(require("../../../utils/debounce")),i=f(require("../../wxParse/wxParse.js")),o=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var a=p(t);if(a&&a.has(e))return a.get(e);var r={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var o=n?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(r,i,o):r[i]=e[i]}r.default=e,a&&a.set(e,r);return r}(require("../../utils/api")),s=require("../../../service/handleVideoPlay.js"),c=f(require("../../helper/contentLike")),d=f(require("../../helper/contentRecommend")),l=f(require("../../helper/scrollChangeNavigation")),u=require("../../utils/constLinkIds");function p(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(p=function(e){return e?a:t})(e)}function f(e){return e&&e.__esModule?e:{default:e}}Page({behaviors:[c.default,d.default,l.default],data:{pageNoData:!1,pageNoDataMessage:"",objectid:0,contentType:0,articleCover:"",articleTitle:"",videoData:null,article:null,memberInfo:null,realtimeData:null,relatedSeries:null,recommend:{list:[],lastId:0,pageSize:6,pageEnd:!1}},onLoad:function(e){var t=this;e.objectid=e.objectid||e.contentId;var a=e.objectid;getApp().AH_STAT.Event.stat("evt","pv","auto_factory_video_pv",e),this.setData({factoryUserId:e.factoryUserId||0,objectid:a},(function(){t.getDeatil()}))},onShareAppMessage:function(){var e=this.data,t=e.objectid,a=e.articleTitle,r=e.articleCover,n=e.relatedSeries,i=n?n.factoryUserId:0;return{title:a,imageUrl:r,path:"/factory-package/pages/video-detail/index?objectid=".concat(t,"&factoryUserId=").concat(i)}},loginSuccess:function(){this.selectComponent("#authorId").getUserFollowStatus(),this.handleLikeDataReturn();var e=getCurrentPages();e[e.length-1].selectComponent("#followPop").getInquiryConfigs()},getRedpack:function(){this.selectComponent("#authorId").getUserFollowStatus()},recommendItemClick:(0,n.default)((function(){var e=this.data,t=e.objectid,a=e.contentType,r=e.recommend.list,n=r[0].jumpUrl;if(n){var i="";7===a&&(i="auto_zy_houtaishiping_nextvideo_click"),[3,5].includes(a)&&(i="auto_3gcshiping_nextvideo_click"),getApp().AH_STAT.Event.stat("evt","click",i,{recobjectid:r[0].objectid,objectid:t}),wx.navigateTo({url:n,fail:function(e){"navigateTo:fail webview count limit exceed"===e.errMsg&&wx.redirectTo({url:n})}})}}),300),playClick:(0,n.default)((function(e){var t=this;this.setData({"videoData.isPlayEnd":!1},(function(){t._playClick()}))})),replayClick:(0,n.default)((function(){var e=this;this.setData({"videoData.isPlayed":!0,"videoData.isPlayEnd":!1},(function(){e._playClick()}))}),300),pauseClick:(0,n.default)((function(){this.videoContext.pause()}),300),_playClick:function(){var a=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!a.videoContext){e.next=3;break}return a.videoContext.play(),e.abrupt("return");case 3:return e.next=5,(0,s.handleVideoPlay)();case 5:e.sent?(a.setData({"videoData.isPlayed":!0}),a.videoContext=wx.createVideoContext("videoObj")):wx.showModal({title:"提示",content:"您正在使用非wifi网络，播放将会产生流量费用",success:function(e){e.confirm&&((0,s.setPlayStatus)(),a.setData({"videoData.isPlayed":!0}),a.videoContext=wx.createVideoContext("videoObj"))}});case 7:case"end":return e.stop()}}),t)})))()},playEndClick:(0,n.default)((function(e){this.setData({"videoData.isPlayed":!1,"videoData.isPlayEnd":!0})}),300),inquiryClick:(0,n.default)((function(){var e=this.data,t=e.objectid,a=e.relatedSeries;a?(getApp().AH_STAT.Event.stat("evt","click","auto_zy_houtaishipin_dijia_click",{seriesid:a.seriesId,objectid:t}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{brandid:a.brandId,factoryid:a.factoryId,seriesid:a.seriesId,linkid:u.FACTORY_BACKGROUND_VIDEO_LINKID}),this.selectComponent("#appInquiryId").showClick({brandId:a.brandId,factoryId:a.factoryId,seriesId:a.seriesId,linkId:u.FACTORY_BACKGROUND_VIDEO_LINKID})):console.error("没有车系信息")}),300),getDeatil:function(){var a=this;return t(e().mark((function t(){var n,s,c,d,l,p,f,v,I,h,y,b,m,g;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a.data.objectid,e.prev=1,e.next=4,o.getOpenContentDetail({contentId:n});case 4:s=e.sent,c=s.result,d=c.author,l=c.publishDate,p=c.realtimeData,f=c.title,v=c.coverPic,I=c.contentType,h=c.series,y=c.brandUser,b=c.video,a.getVideoInfo(b.videoId),m=r.default.viewCountFormat(y.fansCount),g={brandId:y.brandId,factoryId:y.factoryId,brandUserId:y.userId,avatar:y.headImage,nickname:y.nickName,bottomDetail:"".concat(m,"粉丝 · ").concat(r.default.handlePublishTime(l)," · 发布于北京"),isBlueVip:y.approveBrand,isShowUserName:[2,4].includes(I),userName:d.userName},a.setData({contentType:I,memberInfo:g,realtimeData:p,articleTitle:f,articleCover:v,relatedSeries:{brandId:h.brandId,factoryId:h.factoryId,factoryUserId:y.userId,seriesId:h.seriesId},spacePopInfo:{approveBrand:y.approveBrand,headImage:y.headImage,nickName:y.nickName,brandId:h.brandId,factoryId:h.factoryId,seriesId:h.seriesId,linkId:u.FACTORY_VIDEO_POPUP_LINKID}},(function(){i.default.wxParse("article","html",b.des,a,0),a.handleOtherDataReturn(s.result)})),e.next=16;break;case 12:e.prev=12,e.t0=e.catch(1),console.error(e.t0),a.setData({pageNoData:!0,pageNoDataMessage:e.t0.message});case 16:case"end":return e.stop()}}),t,null,[[1,12]])})))()},getVideoInfo:function(r){var n=this;return t(e().mark((function i(){var o,c;return e().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return i.prev=0,i.next=3,a.default.getVideoSrc({data:{mid:r}});case 3:if((o=i.sent)&&o.mediainfos.length){i.next=6;break}throw o;case 6:c=o.mediainfos[0],n.setData({videoData:{isPause:!1,cover:c.img,copies:c.copies}},t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,s.handleVideoPlay)();case 2:e.sent&&n.playClick();case 4:case"end":return e.stop()}}),t)})))),i.next=13;break;case 10:i.prev=10,i.t0=i.catch(0),console.error(i.t0);case 13:case"end":return i.stop()}}),i,null,[[0,10]])})))()},handleOtherDataReturn:function(a){var r=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,o.addOpenContentViewCount({contentType:a.contentType,contentId:a.contentId});case 3:e.next=7;break;case 5:e.prev=5,e.t0=e.catch(0);case 7:return e.next=9,r.handleLikeDataReturn();case 9:return e.next=11,r.getRecommendList();case 11:a.series&&a.series.seriesId&&getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{brandid:a.series.brandId,factoryid:a.series.factoryId,seriesid:a.series.seriesId,linkid:u.FACTORY_BACKGROUND_VIDEO_LINKID});case 12:case"end":return e.stop()}}),t,null,[[0,5]])})))()}});
},{isPage:true,isComponent:true,currentFile:'factory-package/pages/video-detail/index.js'});require("factory-package/pages/video-detail/index.js");