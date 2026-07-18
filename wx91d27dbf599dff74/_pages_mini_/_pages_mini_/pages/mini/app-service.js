var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/mini/components/add-cart/add-cart',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini/components/ask-doctor/ask-doctor',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini/components/collectBtn/collectBtn',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini/components/comment/comment',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini/components/coupon/coupon',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini/components/empty/empty',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini/components/focus-slide/focus-slide',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini/components/go-buy/go-buy',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini/components/loading/loading',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini/components/mini-list/mini-list',{"component":true,"usingComponents":{"comment":"../../components/comment/comment","price":"../../components/price/price","title":"../../components/title/title","coupon":"../../components/coupon/coupon","shop-floor":"../../components/shop-floor/shop-floor","add-cart":"../../components/add-cart/add-cart","go-buy":"../../components/go-buy/go-buy","sku-layer":"../../components/sku-layer/sku-layer","focus-slide":"../../components/focus-slide/focus-slide","empty":"../../components/empty/empty","collectBtn":"../../components//collectBtn/collectBtn","short-video":"../../components/short-video/short-video","store-good":"../store-good/store-good","ask-doctor":"../ask-doctor/ask-doctor"}});__wxCodeSpace__.addComponentStaticConfig('pages/mini/components/price/price',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini/components/product-card/product-card',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini/components/shop-floor/shop-floor',{"component":true,"usingComponents":{"price":"../price/price","coupon":"../coupon/coupon","shop-header":"../shop-header/shop-header","product-card":"../product-card/product-card"}});__wxCodeSpace__.addComponentStaticConfig('pages/mini/components/shop-header/shop-header',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini/components/short-video/short-video',{"component":true,"usingComponents":{"focus-slide":"../../components/focus-slide/focus-slide","price":"../../components/price/price","title":"../../components/title/title"}});__wxCodeSpace__.addComponentStaticConfig('pages/mini/components/sku-layer/sku-added-service/sku-added-service',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini/components/sku-layer/sku-layer',{"component":true,"usingComponents":{"sku-added-service":"./sku-added-service/sku-added-service","taro-sku-layer":"../../../common-components/taro-sku-layer/components/commodity-attributes-layer/index"},"componentPlaceholder":{"taro-sku-layer":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/mini/components/store-good/store-good',{"component":true,"usingComponents":{"product-card":"../product-card/product-card"}});__wxCodeSpace__.addComponentStaticConfig('pages/mini/components/title/title',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini/mini',{"navigationBarTitleText":"京东购物","navigationStyle":"custom","navigationBarTextStyle":"white","usingComponents":{"nav-bar":"../../components/nav-bar/nav-bar","sku-layer":"./components/sku-layer/sku-layer","empty":"./components/empty/empty","mini-list":"./components/mini-list/mini-list","loading":"./components/loading/loading","little-horn":"../common-components/little-horn/little-horn","privacy-popup":"../../components/privacyPopup/privacyPopup"},"componentPlaceholder":{"little-horn":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addTemplateDependencies("pages/mini/components/sku-layer/sku-layer",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/mini/mini",["common/toast/toast","pages/mini/common/toast-coupon/toast-coupon"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28 || [];
function gz$gwx28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_1)return __WXML_GLOBAL__.ops_cached.$gwx28_1
__WXML_GLOBAL__.ops_cached.$gwx28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toast-coupon'])
Z([[7],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_1);return __WXML_GLOBAL__.ops_cached.$gwx28_1
}
__WXML_GLOBAL__.ops_set.$gwx28=z;
__WXML_GLOBAL__.ops_init.$gwx28=true;
var nv_require=function(){var nnm={"p_./pages/mini/common/js/wxs/action-type.wxs":np_0,"p_./pages/mini/common/js/wxs/is-bad-price.wxs":np_1,"p_./pages/mini/common/js/wxs/is-checked.wxs":np_2,"p_./pages/mini/common/js/wxs/set-btn-info.wxs":np_3,"p_./pages/mini/common/js/wxs/set-btn-width.wxs":np_4,"p_./pages/mini/common/js/wxs/set-image-style.wxs":np_5,"p_./pages/mini/common/js/wxs/set-price-mark.wxs":np_6,"p_./pages/mini/common/js/wxs/set-price.wxs":np_7,"p_./pages/mini/common/js/wxs/slice-arr.wxs":np_8,"p_./pages/mini/common/wxs/is-bad-price.wxs":np_9,"p_./pages/mini/common/wxs/set-image-style.wxs":np_10,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/mini/common/js/wxs/action-type.wxs'] = nv_require("p_./pages/mini/common/js/wxs/action-type.wxs");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_action){var nv_map = ({"nv_addcart":"onAddToCart","nv_go_detail":"onGoDetail","nv_ecard":"onAddToCart","nv_buy":"onGotoBuy","nv_yuyue_buy_a":"onGotoBuy","nv_yuyue_buy_b":"onGotoBuy","nv_jx_buy":"onGotoBuy","nv_jx_tuan":"onStartTuan","nv_qptest_tuan":"onStartTuan","nv_newer_single":"onStartTuan","nv_jx_yinliu":"onHandleKlDownload","nv_wtuan_invite":"onWtuanInvite","nv_wtuan_join":"onJoinTuan","nv_virtual_tuan":"onJoinTuan","nv_friend_tuan":"onJoinTuan","nv_yuyue":"onSubscribe","nv_yuyue_addr":"onSubscribeAddr","nv_dingjin":"onBook","nv_yushou_qk":"onBook","nv_goto_jdhealth":"onGotoJdhealth","nv_loc_choose":"onChooseShop","nv_subscribe_car":"onSubscribeCar","nv_look_like":"onLookLike","nv_arrival":"onArrivalNotice","nv_plus":"onPlusZxGouOpenPlus","nv_photo_chongyin":"onGotoChongyin","nv_customize":"onGotoCustom","nv_regularbuy":"onRegularBuy","nv_live_miaosha":"onLiveSeckill",});return(nv_map[((nt_0=(nv_action),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])});return nv_module.nv_exports;}

f_['./pages/mini/common/js/wxs/is-bad-price.wxs'] = nv_require("p_./pages/mini/common/js/wxs/is-bad-price.wxs");
function np_1(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_price){if (typeof nv_price == 'string'){nv_price = nv_price.nv_replace(nv_getRegExp('^¥'),'')};var nv_fPrice = nv_parseFloat(nv_price);if (nv_isNaN(nv_fPrice) || nv_fPrice < 0)return(true);;return(false)});return nv_module.nv_exports;}

f_['./pages/mini/common/js/wxs/is-checked.wxs'] = nv_require("p_./pages/mini/common/js/wxs/is-checked.wxs");
function np_2(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_list,nv_id){return(nv_list.nv_indexOf(nv_id) > -1)});return nv_module.nv_exports;}

f_['./pages/mini/common/js/wxs/set-btn-info.wxs'] = nv_require("p_./pages/mini/common/js/wxs/set-btn-info.wxs");
function np_3(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_info){var nv_result = ({nv_text:'',nv_price:nv_info || '',});if (nv_info && nv_info.nv_indexOf('¥') > 0){var nv_arr = nv_info.nv_split('¥');nv_result.nv_text = nv_arr[(0)];nv_result.nv_price = '¥' + nv_arr[(1)]};return(nv_result)});return nv_module.nv_exports;}

f_['./pages/mini/common/js/wxs/set-btn-width.wxs'] = nv_require("p_./pages/mini/common/js/wxs/set-btn-width.wxs");
function np_4(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_buttonInfo){if (nv_buttonInfo && nv_buttonInfo.nv_main && nv_buttonInfo.nv_main.nv_show && nv_buttonInfo.nv_main.nv_action == 'jx_buy')return('flex_big');;return('')});return nv_module.nv_exports;}

f_['./pages/mini/common/js/wxs/set-image-style.wxs'] = nv_require("p_./pages/mini/common/js/wxs/set-image-style.wxs");
function np_5(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_imgUrl,nv_opt){nv_opt = nv_opt || ({});var nv_usePx = nv_opt.nv_usePx;var nv_widthFixed = nv_opt.nv_width;var nv_heightFixed = nv_opt.nv_height;var nv_width = '';var nv_height = '';var nv_style = '';var nv_jfsImgExp = nv_getRegExp('jfs/');var nv_itemImgExp = nv_getRegExp('com/n\x5cd{1,2}/');var nv_jfsImg = nv_jfsImgExp.nv_test(nv_imgUrl);var nv_itemImg = nv_itemImgExp.nv_test(nv_imgUrl);var nv_imgSizeExp = '';var nv_regArr = [];if (nv_jfsImg){nv_imgSizeExp = nv_getRegExp('/s(\x5cd{1,3})x(\x5cd{1,3})_jfs/');nv_regArr = nv_imgSizeExp.nv_exec(nv_imgUrl) || []} else if (nv_itemImg){nv_imgSizeExp = nv_getRegExp('com/n\x5cd{1,2}/s(\x5cd{1,3})x(\x5cd{1,3})');nv_regArr = nv_imgSizeExp.nv_exec(nv_imgUrl) || []};if (nv_regArr.nv_length > 2){nv_width = nv_regArr[(1)] || '';nv_height = nv_regArr[(2)] || '';if (nv_widthFixed && nv_heightFixed){nv_width = nv_widthFixed;nv_height = nv_heightFixed} else if (nv_widthFixed){nv_height = nv_widthFixed / nv_width * nv_height;nv_width = nv_widthFixed} else if (nv_heightFixed){nv_width = nv_heightFixed / nv_height * nv_width;nv_height = nv_heightFixed};if (nv_width && nv_height){var nv_unit = 'rpx';if (nv_usePx){nv_unit = 'px';nv_width = nv_width * 1 / 2;nv_height = nv_height * 1 / 2};nv_width += nv_unit;nv_height += nv_unit;nv_style = 'width:' + nv_width + ';height:' + nv_height + ';'}};return(nv_style)});return nv_module.nv_exports;}

f_['./pages/mini/common/js/wxs/set-price-mark.wxs'] = nv_require("p_./pages/mini/common/js/wxs/set-price-mark.wxs");
function np_6(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_priceStr){var nv_markExp = nv_getRegExp('^¥((\x5cd|\x5c.)+)');var nv_mark = '';var nv_price = nv_priceStr;if (nv_markExp.nv_test(nv_priceStr)){nv_mark = '¥';var nv_regArr = nv_markExp.nv_exec(nv_priceStr) || [];nv_price = nv_regArr[(1)]};return(({nv_mark:nv_mark,nv_price:nv_price,}))});return nv_module.nv_exports;}

f_['./pages/mini/common/js/wxs/set-price.wxs'] = nv_require("p_./pages/mini/common/js/wxs/set-price.wxs");
function np_7(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_price,nv_decimalPlaces){var nv_fPrice = nv_parseFloat(nv_price);if (nv_isNaN(nv_fPrice)){return(({nv_whole:nv_price,nv_int:nv_price,nv_decimal:'',}))};if (typeof nv_decimalPlaces == 'undefined'){nv_decimalPlaces = 2};var nv_sPrice = nv_fPrice.nv_toFixed(nv_decimalPlaces);var nv_aPrice = nv_sPrice.nv_split('.');return(({nv_whole:nv_sPrice,nv_int:nv_aPrice[(0)],nv_decimal:nv_aPrice[(1)] || '',nv_float:nv_fPrice,}))});return nv_module.nv_exports;}

f_['./pages/mini/common/js/wxs/slice-arr.wxs'] = nv_require("p_./pages/mini/common/js/wxs/slice-arr.wxs");
function np_8(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_arr,nv_start,nv_end){return(nv_arr.nv_slice(nv_start,nv_end))});return nv_module.nv_exports;}

f_['./pages/mini/common/wxs/is-bad-price.wxs'] = nv_require("p_./pages/mini/common/wxs/is-bad-price.wxs");
function np_9(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_price){if (typeof nv_price == 'string'){nv_price = nv_price.nv_replace(nv_getRegExp('^¥'),'')};var nv_fPrice = nv_parseFloat(nv_price);if (nv_isNaN(nv_fPrice) || nv_fPrice < 0)return(true);;return(false)});return nv_module.nv_exports;}

f_['./pages/mini/common/wxs/set-image-style.wxs'] = nv_require("p_./pages/mini/common/wxs/set-image-style.wxs");
function np_10(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_imgUrl,nv_opt){nv_opt = nv_opt || ({});var nv_usePx = nv_opt.nv_usePx;var nv_widthFixed = nv_opt.nv_width;var nv_heightFixed = nv_opt.nv_height;var nv_width = '';var nv_height = '';var nv_style = '';var nv_jfsImgExp = nv_getRegExp('jfs/');var nv_itemImgExp = nv_getRegExp('com/n\x5cd{1,2}/');var nv_jfsImg = nv_jfsImgExp.nv_test(nv_imgUrl);var nv_itemImg = nv_itemImgExp.nv_test(nv_imgUrl);var nv_imgSizeExp = '';var nv_regArr = [];if (nv_jfsImg){nv_imgSizeExp = nv_getRegExp('/s(\x5cd{1,3})x(\x5cd{1,3})_jfs/');nv_regArr = nv_imgSizeExp.nv_exec(nv_imgUrl) || []} else if (nv_itemImg){nv_imgSizeExp = nv_getRegExp('com/n\x5cd{1,2}/s(\x5cd{1,3})x(\x5cd{1,3})');nv_regArr = nv_imgSizeExp.nv_exec(nv_imgUrl) || []};if (nv_regArr.nv_length > 2){nv_width = nv_regArr[(1)] || '';nv_height = nv_regArr[(2)] || '';if (nv_widthFixed && nv_heightFixed){nv_width = nv_widthFixed;nv_height = nv_heightFixed} else if (nv_widthFixed){nv_height = nv_widthFixed / nv_width * nv_height;nv_width = nv_widthFixed} else if (nv_heightFixed){nv_width = nv_heightFixed / nv_height * nv_width;nv_height = nv_heightFixed};if (nv_width && nv_height){var nv_unit = 'rpx';if (nv_usePx){nv_unit = 'px';nv_width = nv_width * 1 / 2;nv_height = nv_height * 1 / 2};nv_width += nv_unit;nv_height += nv_unit;nv_style = 'width:' + nv_width + ';height:' + nv_height + ';'}};return(nv_style)});return nv_module.nv_exports;}

f_['./pages/mini/components/add-cart/add-cart.wxml']={};
f_['./pages/mini/components/add-cart/add-cart.wxml']['actionType'] =f_['./pages/mini/common/js/wxs/action-type.wxs'] || nv_require("p_./pages/mini/common/js/wxs/action-type.wxs");
f_['./pages/mini/components/add-cart/add-cart.wxml']['actionType']();

f_['./pages/mini/components/go-buy/go-buy.wxml']={};
f_['./pages/mini/components/go-buy/go-buy.wxml']['actionType'] =f_['./pages/mini/common/js/wxs/action-type.wxs'] || nv_require("p_./pages/mini/common/js/wxs/action-type.wxs");
f_['./pages/mini/components/go-buy/go-buy.wxml']['actionType']();
f_['./pages/mini/components/go-buy/go-buy.wxml']['setBtnWidth'] =f_['./pages/mini/common/js/wxs/set-btn-width.wxs'] || nv_require("p_./pages/mini/common/js/wxs/set-btn-width.wxs");
f_['./pages/mini/components/go-buy/go-buy.wxml']['setBtnWidth']();

f_['./pages/mini/components/price/price.wxml']={};
f_['./pages/mini/components/price/price.wxml']['imgStyle'] =f_['./pages/mini/common/wxs/set-image-style.wxs'] || nv_require("p_./pages/mini/common/wxs/set-image-style.wxs");
f_['./pages/mini/components/price/price.wxml']['imgStyle']();
f_['./pages/mini/components/price/price.wxml']['isBadPrice'] =f_['./pages/mini/common/wxs/is-bad-price.wxs'] || nv_require("p_./pages/mini/common/wxs/is-bad-price.wxs");
f_['./pages/mini/components/price/price.wxml']['isBadPrice']();
f_['./pages/mini/components/price/price.wxml']['price'] =f_['./common/wxs/price.wxs'] || nv_require("p_./common/wxs/price.wxs");
f_['./pages/mini/components/price/price.wxml']['price']();

f_['./pages/mini/components/product-card/product-card.wxml']={};
f_['./pages/mini/components/product-card/product-card.wxml']['isBadPrice'] =f_['./pages/mini/common/wxs/is-bad-price.wxs'] || nv_require("p_./pages/mini/common/wxs/is-bad-price.wxs");
f_['./pages/mini/components/product-card/product-card.wxml']['isBadPrice']();

f_['./pages/mini/components/sku-layer/sku-added-service/sku-added-service.wxml']={};
f_['./pages/mini/components/sku-layer/sku-added-service/sku-added-service.wxml']['isChecked'] =f_['./pages/mini/common/js/wxs/is-checked.wxs'] || nv_require("p_./pages/mini/common/js/wxs/is-checked.wxs");
f_['./pages/mini/components/sku-layer/sku-added-service/sku-added-service.wxml']['isChecked']();
f_['./pages/mini/components/sku-layer/sku-added-service/sku-added-service.wxml']['setPrice'] =f_['./pages/mini/common/js/wxs/set-price.wxs'] || nv_require("p_./pages/mini/common/js/wxs/set-price.wxs");
f_['./pages/mini/components/sku-layer/sku-added-service/sku-added-service.wxml']['setPrice']();

f_['./pages/mini/components/sku-layer/sku-layer.wxml']={};
f_['./pages/mini/components/sku-layer/sku-layer.wxml']['setPrice'] =f_['./pages/mini/common/js/wxs/set-price.wxs'] || nv_require("p_./pages/mini/common/js/wxs/set-price.wxs");
f_['./pages/mini/components/sku-layer/sku-layer.wxml']['setPrice']();
f_['./pages/mini/components/sku-layer/sku-layer.wxml']['sliceArr'] =f_['./pages/mini/common/js/wxs/slice-arr.wxs'] || nv_require("p_./pages/mini/common/js/wxs/slice-arr.wxs");
f_['./pages/mini/components/sku-layer/sku-layer.wxml']['sliceArr']();
f_['./pages/mini/components/sku-layer/sku-layer.wxml']['actionType'] =f_['./pages/mini/common/js/wxs/action-type.wxs'] || nv_require("p_./pages/mini/common/js/wxs/action-type.wxs");
f_['./pages/mini/components/sku-layer/sku-layer.wxml']['actionType']();
f_['./pages/mini/components/sku-layer/sku-layer.wxml']['imgStyle'] =f_['./pages/mini/common/js/wxs/set-image-style.wxs'] || nv_require("p_./pages/mini/common/js/wxs/set-image-style.wxs");
f_['./pages/mini/components/sku-layer/sku-layer.wxml']['imgStyle']();
f_['./pages/mini/components/sku-layer/sku-layer.wxml']['setPriceMark'] =f_['./pages/mini/common/js/wxs/set-price-mark.wxs'] || nv_require("p_./pages/mini/common/js/wxs/set-price-mark.wxs");
f_['./pages/mini/components/sku-layer/sku-layer.wxml']['setPriceMark']();
f_['./pages/mini/components/sku-layer/sku-layer.wxml']['isBadPrice'] =f_['./pages/mini/common/js/wxs/is-bad-price.wxs'] || nv_require("p_./pages/mini/common/js/wxs/is-bad-price.wxs");
f_['./pages/mini/components/sku-layer/sku-layer.wxml']['isBadPrice']();
f_['./pages/mini/components/sku-layer/sku-layer.wxml']['setBtnInfo'] =f_['./pages/mini/common/js/wxs/set-btn-info.wxs'] || nv_require("p_./pages/mini/common/js/wxs/set-btn-info.wxs");
f_['./pages/mini/components/sku-layer/sku-layer.wxml']['setBtnInfo']();
f_['./pages/mini/components/sku-layer/sku-layer.wxml']['setBtnWidth'] =f_['./pages/mini/common/js/wxs/set-btn-width.wxs'] || nv_require("p_./pages/mini/common/js/wxs/set-btn-width.wxs");
f_['./pages/mini/components/sku-layer/sku-layer.wxml']['setBtnWidth']();

f_['./pages/mini/components/title/title.wxml']={};
f_['./pages/mini/components/title/title.wxml']['imgStyle'] =f_['./pages/mini/common/wxs/set-image-style.wxs'] || nv_require("p_./pages/mini/common/wxs/set-image-style.wxs");
f_['./pages/mini/components/title/title.wxml']['imgStyle']();

var x=['./pages/mini/common/toast-coupon/toast-coupon.wxml'];d_[x[0]]={}
d_[x[0]]["toast-coupon"]=function(e,s,r,gg){
var z=gz$gwx28_1()
var b=x[0]+':toast-coupon'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mini/common/toast-coupon/toast-coupon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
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
var z=gz$gwx28_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/common/toast-coupon/toast-coupon.wxml'] = [$gwx28, './pages/mini/common/toast-coupon/toast-coupon.wxml'];else __wxAppCode__['pages/mini/common/toast-coupon/toast-coupon.wxml'] = $gwx28( './pages/mini/common/toast-coupon/toast-coupon.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini/common/constants/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.apiUrlMap={skuLayerInfo:"https://wqitem.jd.com/itemv3/wxalayer",verifyAuthUser:"https://wq.jd.com/vipplus/VerifyAuthUser",switchPin:"https://wq.jd.com/pinbind/switchAccount",obtainfterDiscountCoupons:"https://wq.jd.com/pdc/sxst/multidraw",queryPinStatus:"https://wq.jd.com/pinbind/QueryPinStatus",addCart:"https://wq.jd.com/deal/mshopcart/addcmdy",addCardList:"https://wqjsf.jd.com/giftcardsoaCartService/addCart"};
},{isPage:false,isComponent:false,currentFile:'pages/mini/common/constants/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini/common/constants/ump-config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e={BIZ_MINI:1963,BIZ_ID:1963,skuLayerInfo:1,obtainfterDiscountCoupons:2,addCart:3};exports.default=e;
},{isPage:false,isComponent:false,currentFile:'pages/mini/common/constants/ump-config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini/common/constants/ump-helper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.umpHelper=exports.BIZ_ID=void 0;var e=function(e){return e&&e.__esModule?e:{default:e}}(require("@biz/ump-helper")),r=require("../../../../common/fe_report/usability.js"),t=exports.BIZ_ID=1963;exports.umpHelper=new e.default(t,{umpFn:function(e){(0,r.umpBiz)(e)},pageOperations:{miniDetailViewed:4},exceptionOperations:{empty:300}});
},{isPage:false,isComponent:false,currentFile:'pages/mini/common/constants/ump-helper.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini/common/grayscale/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t="develop"===getApp().env?"https://beta-api.m.jd.com/client.action":"https://api.m.jd.com/client.action";exports.baseApi=t;exports.FUCTIONID_MAP={"/itemv3/wxalayer":{functionId:"mini_detail_switch",templateId:"mini_fp_01"},"/pdc/sxst/multidraw":{functionId:"mini_detail_batch_draw_coupon"},"/deal/mshopcart/addcmdy":{functionId:"deal_mshopcart_addCmdy"}},exports.FASTEN_ID={mini_detail_switch:"1811d",deal_mshopcart_addCmdy:"d23de"},exports.DEVICE_MARK=["mini_detail_switch","deal_mshopcart_addCmdy"];
},{isPage:false,isComponent:false,currentFile:'pages/mini/common/grayscale/const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini/common/grayscale/data.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.changeData={_grayList:["/deal/mshopcart/addcmdy","/pdc/sxst/multidraw","/itemv3/wxalayer"],get grayList(){return this._grayList},set grayList(t){this._grayList=t}};
},{isPage:false,isComponent:false,currentFile:'pages/mini/common/grayscale/data.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini/common/js/base/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.cancelCollection=exports.collection=exports.mainDetail=void 0;var e=require("./const.js"),o=e.baseUrl+"/mini/ware/general/primary/info",r=e.baseUrl+"/mini/ware/event/favCommAdd",i=e.baseUrl+"/mini/ware/event/favCommDel";exports.mainDetail=o,exports.collection=r,exports.cancelCollection=i;
},{isPage:false,isComponent:false,currentFile:'pages/mini/common/js/base/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini/common/js/base/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e="develop"===getApp().env?"https://beta-api.m.jd.com":"https://api.m.jd.com";exports.baseUrl=e;
},{isPage:false,isComponent:false,currentFile:'pages/mini/common/js/base/const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini/common/js/base/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.cancelCollectionData=exports.collectionData=exports.detail=void 0;var e=Object.assign||function(e){for(var o=1;o<arguments.length;o++){var t=arguments[o];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},o=require("../../../../../common/request/request.js"),t=require("../../../../../common/user_info.js"),i=require("./api.js"),n=require("../../../../../common/visitkey"),r="1963",a={PRIMARYINFO:6,FAVCOMMMADD:7,FAVCOMMDEL:8},c=getApp();exports.detail=function(){var d=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},s={templateId:"mini_fp_01",source:"wxaitem",platform:2,locationId:(0,t.getAddress)().areaId,clientType:getApp().webpSupport?"pg_android":"pg_apple",SDKVersion:c&&c.systemInfo&&c.systemInfo.SDKVersion,clientPageId:"W_jdgwxcx_MiniDetail_Home"};return new Promise(function(t,p){o.request.get({url:i.mainDetail,data:{functionId:"mini_detail_primary",appid:"wx_mini_detail",uuid:(0,n.checkVisitKey)(),body:JSON.stringify(e({},s,d)),loginType:11,xAPIScval2:c&&c.appType||"wx"},ump:{bizId:r,opId:a.PRIMARYINFO,errBizId:r,errOpId:a.PRIMARYINFO,reportHook:function(e){return-1!==[0,800].indexOf(+e.code)?{code:0,message:e.message}:{code:e.code,message:e.message+" & echo="+e.echo}}},channel:"http-direct",eidReport:!0,color:!0,verifyCode:"1811d"}).then(function(e){var o=e.body;0==o.code||800==o.code?t(o):p(o)}).catch(function(e){var o=e.code;e.message,p(o)})})},exports.collectionData=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise(function(d,s){o.request.get({url:i.collection,data:{functionId:"mini_detail_fav_comm_add",appid:"wx_mini_detail",uuid:(0,n.checkVisitKey)(),loginType:11,body:JSON.stringify(e({},t)),xAPIScval2:c&&c.appType||"wx"},ump:{bizId:r,opId:a.FAVCOMMMADD,errBizId:r,errOpId:a.FAVCOMMMADD,reportHook:function(e){return-1!==[0,2,302].indexOf(+e.code)?{code:0,message:e.message}:{code:e.code,message:e.message}}},channel:"http-direct"}).then(function(e){var o=e.body;d(o)}).catch(function(e){var o=e.code;e.message,s(o)})})},exports.cancelCollectionData=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise(function(d,s){o.request.get({url:i.cancelCollection,data:{functionId:"mini_detail_fav_comm_del",appid:"wx_mini_detail",loginType:11,uuid:(0,n.checkVisitKey)(),body:JSON.stringify(e({},t)),xAPIScval2:c&&c.appType||"wx"},ump:{bizId:r,opId:a.FAVCOMMDEL,errBizId:r,errOpId:a.FAVCOMMDEL,reportHook:function(e){return-1!==[0].indexOf(+e.code)?{code:0,message:e.message}:{code:e.code,message:e.message}}},channel:"http-direct"}).then(function(e){var o=e.body;d(o)}).catch(function(e){var o=e.code;e.message,s(o)})})},console.log("mainDetail",i.mainDetail,o.request);
},{isPage:false,isComponent:false,currentFile:'pages/mini/common/js/base/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini/common/js/base/report-const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.DETAILCLICK="W_jdgwxcx_MiniDetail_DetailClick",exports.VIEDOCLICK="W_jdgwxcx_MiniDetail_ViedoClick",exports.COMMENTCLICK="W_jdgwxcx_MiniDetail_CommentClick",exports.TOPCARCLICK="W_jdgwxcx_MiniDetail_TopCarClick",exports.PICTURECLICK="W_jdgwxcx_MiniDetail_PictureClick",exports.INTOSHOP="W_jdgwxcx_MiniDetail_IntoShop",exports.COLLECTIONCLICK="W_jdgwxcx_MiniDetail_CollectionClick",exports.SHOPCARTCLICK="W_jdgwxcx_MiniDetail_ShopCartClick",exports.BUYCLICK="W_jdgwxcx_MiniDetail_BuyClick",exports.SHOPCLICK="W_jdgwxcx_MiniDetail_ShopClick",exports.PAGE_ID="W_jdgwxcx_MiniDetail_Home",exports.VIEDOEXPO="W_jdgwxcx_MiniDetail_ViedoExpo",exports.COMMENTEXPO="W_jdgwxcx_MiniDetail_CommentExpo",exports.BUTTONEXPO="W_jdgwxcx_MiniDetail_ButtonExpo",exports.SHOPGOODS="W_jdgwxcx_MiniDetail_ShopGoods",exports.SHOPGOODSEXPO="W_jdgwxcx_MiniDetail_ShopGoodsExpo",exports.HOMEEXPO="W_jdgwxcx_MiniDetail_HomeExpo",exports.ASKDOCTORCLICK="W_jdgwxcx_MiniDetail_AskDoctorClick",exports.ASKDOCTOR="W_jdgwxcx_MiniDetail_AskDocor";
},{isPage:false,isComponent:false,currentFile:'pages/mini/common/js/base/report-const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini/common/js/behaviors/popup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../../../../common/global_config");exports.default=Behavior({behaviors:[],properties:{popupLayerObj:Object,source:String},data:{isShowPopup:!1,isShowPopupAnim:!1,showTaroSkuLayer:!1},observers:{popupLayerObj:function(e){this.observeFlagChange(e&&e.show)}},methods:{observeFlagChange:function(e){var o=this;e?this.configSwitch().then(function(e){e?(o.dealParams(),o.setData({showTaroSkuLayer:!0,isShowPopup:!1,isShowPopupAnim:!1})):(o.setData({isShowPopup:!0,showTaroSkuLayer:!1}),o.$setTimeout(function(){o.setData({isShowPopupAnim:!0})},100))}).catch(function(e){o.setData({isShowPopup:!0,showTaroSkuLayer:!1}),o.$setTimeout(function(){o.setData({isShowPopupAnim:!0})},100)}):(this.setData({isShowPopupAnim:!1,showTaroSkuLayer:!1}),this.$setTimeout(function(){o.setData({isShowPopup:!1})},100))},onCloseLayer:function(){this.triggerEvent("onCloseLayer")},configSwitch:function(){var o=this.properties.source,t=this.properties.token;if(o&&t){var s=(0,e.getGlobalConfig)(),i=s&&s.cart&&s.cart.switch&&s.cart.switch.skuLayer||{},r=i&&Object.keys(i)||[];return r.length>0&&r.indexOf(o)>-1&&!Number(i[o])?Promise.resolve(!1):Promise.resolve(!0)}return Promise.resolve(!1)}}});
},{isPage:false,isComponent:false,currentFile:'pages/mini/common/js/behaviors/popup.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini/common/js/handler/action.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}function i(e,t){var i=t||{},r=i.svcplus,n=void 0===r?[]:r,u=i.ycServices,s=void 0===u?[]:u,o=i.extServices,a=void 0===o?[]:o,c={};if(s.length){var d=e.isVirtualSuit||e.isSuit?e.itemId||"":"",l=s.map(function(t){return[t.sku,"","","","",e.skuId,d,e.isVirtualSuit?"suitType:1":""].join(",")}).join("$");l&&Object.assign(c,{yccommlist:l})}if(a.length){var p=a.map(function(t){return[t.sku,"",e.buyNum||1,e.skuId,1===e.polyType?7:8,e.skuId,0==e.pid?"":e.pid,0].join(",")}).join("$");p&&Object.assign(c,{ybcommlist:p})}if(n.length){var f=e.isVirtualSuit||e.isSuit?e.itemId||"":"",m=n.map(function(t){return[t.sku,"","","","",e.skuId,f,e.isVirtualSuit?"suitType:1":""].join(",")}).join("$");m&&Object.assign(c,{jdhscommlist:m})}return c}function r(e,t){var n=(0,c.getUserAddressID)();return new s.default(function(s,c){var f={},m=void 0;e.isRelated?m=e.skuid:e.sku?m=e.sku:t.skuId&&(m=t.skuId);var h=[m,e.shopid||"",e.buyNum||1,e.isRelated?"":m,e.isRelated?4:1,0,0];e.str&&h.push(e.str),e.services&&(f=i({skuId:m,polyType:e.isRelated?4:1,isSuit:!!e.isRelated},e.services));var v=u({scene:2,reg:1,type:e.type||0,commlist:h.join(","),locationid:n.split("_").slice(0,3).join("-"),t:Math.random()},f);d.get("3c_shop","").then(function(i){var n=i.id||"";n&&(v.shopid=n),p.addCart(v).then(function(i){var n=i.errId,u="";if("0"==n){var d=1*i.cart.mainSkuNum;l.ENV.isPingouXcx||o.default.JD.cookie.set("cartNum",d,43200),s(d)}else"8968"==n?u="商品数量最大超过200":"8969"==n?u=i.errMsg||"加入失败，您的购物车已满":"13"==n?a.doLogin().then(function(){r(e,t).then(function(e){s(e)}).catch(function(e){var t=e.code,i=e.message;c({code:t,message:i})})}).catch(function(e,t){c({message:"用户未登录",code:13})}):u="添加失败，请稍后再试";u&&c({message:u,code:n})}).catch(function(e){var t=e.code,i=e.message;c({code:t,message:i})})})})}function n(){return p.verifyAuthUrl().then(function(e){return 0==e.retcode?s.default.resolve(e):s.default.reject({code:e.retcode})}).catch(function(e){var t=e.code,i=e.message;return s.default.reject({code:t,message:i})})}Object.defineProperty(exports,"__esModule",{value:!0});var u=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var r in i)Object.prototype.hasOwnProperty.call(i,r)&&(e[r]=i[r])}return e};exports.getServicesCommList=i,exports.addCart=r,exports.getTuanStatus=function(e){var t=e.skuId,i=e.activeId,r=e.tuanId,n=e.nickname,u=e.headUrl,a=e.isNewerSingleTuan,c=e.isCpsNoTuan;return f?s.default.reject({isHold:!0}):(f=!0,new s.default(function(e,s){if(!t)return f=!1,void s();var d={client_id:100,sku_id:t,tuan_id:r||0,active_id:i||0,nickname:n||"",headUrl:u||"",isCpsNoTuan:c||0,orderId:0,jointype:0,platform:l.ENV.isQQXCX?11:l.ENV.isPingouXcx?9:4,callback:"getTuanStatusCb",app_id:getApp().appId||0};a&&(d.isNewerSingleTuan=a);var m=o.default.JD.cookie.get("item_orderchannel");m&&(m=JSON.parse(m)).cubeinvite&&m.cubeinvite.value&&(d=Object.assign(d,{from:"cubeinvite_"+m.cubeinvite.value})),p.pingouTuanStatus(d).then(function(t){0==t.iRet?(f=!1,e(t)):(f=!1,s({}))}).catch(function(e){var t=e.code,i=e.message;f=!1,s({code:t,message:i})})}))},exports.getNewerTuanSwitch=function(){return p.getNewerTuanSwitch().then(function(e){return"1"==((0,l.getProp)(e,"data.0")||{}).riskSwitch})},exports.initSuit=function(e){var t={promoteArray:[],promotePacks:[]};return p.suitInfo({skuId:e.skuId,jdCategory:e.jdCategory}).then(function(i){var r=i;if(!r||!r.suit||200!=r.suit.status||!r.suit.data)return t;var n=(e.curSelectedText||"").split("，"),u={name:"优惠套装",title:"",content:[]},s=[],o=0,a={type:0,sku:e.skuId,name:e.skuName,num:1,img:(0,l.getProp)(e,"focusImages.0")||"",choose:n.join(" "),link:"",finalPrice:e.jdPrice},c=r.suit.data.packList,d={},p={},f={},m=[],h={},v={};if(!c||!c.length)return t;for(var g=0,k=c.length;g<k;g++)if(1!=(p=c[g]).suitType&&(p.packPrice=p.packPrice||{},f={},m=[],d=p.poolList,o=Math.max(o,p.baseSuitDiscount),f.reid=p.packId,f.price=p.packPromotionPrice.toFixed(2),f.dis=p.baseSuitDiscount.toFixed(2),f.mprice=(p.baseSuitDiscount+p.packPromotionPrice).toFixed(2),f.item=[a],!(f.dis<=0||f.price<=0||f.mprice<=0))){m.push(p.packId),m.push(e.skuId);for(var j=d.length,y=0;y<j;y++)if(1==(h=d[y]||{}).selectState){var I=(h.colorList||[]).filter(function(e){return e&&e.skuId}),S=I.length;if(!(S<1)){v=I[0],m.push(v.skuId),v.imgUrl="https://img14.360buyimg.com/n4/"+v.skuPicUrl;for(var b,P=[],x=0,N=h.saleNames.length;x<N;x++)b=h.saleNames[x],P.push(v[b]);f.item.push({type:1,sku:v.skuId,link:"",name:v.skuName,choose:P.join(" "),img:v.imgUrl,num:h.num,finalPrice:v.finalPrice,canChoose:S>1})}}f.cartid=m.join("_"),s.push(f)}return s.length<=0?t:(u.title="该商品有"+s.length+"款优惠套装",u.content=s,t.promoteArray=[u],t.promotePacks=r.suit.data,t)}).catch(function(e){return t})},exports.verifyAuth=function(){return p.verifyAuthUser().then(function(e){return-1==e.retcode?s.default.reject({message:"系统错误"}):1!=e.status&&0==e.retcode||2==e.retcode||4==e.retcode?n().then(function(t){return 0==t.retcode&&(/^https:/.test(t.redirect)?e.url=t.redirect:/^http:/.test(t.redirect)?e.url=t.redirect.replace(/^http:/,"https:"):e.url="https:"+t.redirect),s.default.resolve(e)}).catch(function(t){return s.default.resolve(e)}):s.default.resolve(e)})},exports.verifyAuthUrl=n;var s=t(require("../../../../../libs/promise.min.js")),o=t(require("../../../../../common/wxcontext.js")),a=e(require("../../../../../common/login/loginv1")),c=require("../../../../../common/userinfo_wqvue"),d=e(require("../../../../../common/localStorage.js")),l=require("../util/util.js"),p=e(require("../model/base-model.js")),f=!1;
},{isPage:false,isComponent:false,currentFile:'pages/mini/common/js/handler/action.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini/common/js/handler/organize.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){var n={index:[],text:[],skuList:[]};return(arguments.length>1&&void 0!==arguments[1]?arguments[1]:[]).forEach(function(u){u.buttons&&u.buttons.forEach(function(u,o){(u.skuList&&u.skuList.findIndex(function(n){return n==t}))>-1&&(n.index.push(o),n.text.push(u.text),n.skuList.push(u.skuList))})}),n}function n(t){return t&&t.length?1==t.length?t[0]:t.reduce(function(t,n){var u=new Set(n);return t.filter(function(t){return u.has(t)})}):[]}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getCurrentSelect=t,exports.getChoosedSku=function(t){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],u=[];n.forEach(function(n,o){n.buttons&&n.buttons.forEach(function(n){n.text==t[o]&&(u=u.concat(n.skuList))})});var o={};u.forEach(function(t){o[t]?o[t]+=1:o[t]=1});for(var e in o)if(o[e]==n.length)return e},exports.getPropSkuMap=function(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],u={};return n[0]&&n[0].buttons&&n[0].buttons.forEach(function(o){o&&o.skuList&&o.skuList.forEach(function(o){var e=t(o,n).text;u[e.join("，")]=o})}),u},exports.handlePropsDisabled=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],u=arguments[1];t.forEach(function(o,e){var i=[];u&&u.skuList&&u.skuList.forEach(function(t,n){n!=e&&i.push(t)});var r=n(i);o.buttons&&o.buttons.map(function(o,i){1==t.length?o.disabled=!1:u.index[e]==i?o.disabled=!1:n([r,o.skuList]).length>0?o.disabled=!1:o.disabled=!0})})},exports.getIsTuanOfFriend=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];if(1!=t.length)return!1;var n=t[0]||{},u=n.tuanId,o=n.activeId,e=getCurrentPages(),i=e[e.length-1];if(i&&i.$query){var r=i.$query,s=r.activeid,a=r.tuanid;if(s&&a&&(""+s).trim()==o&&(""+a).trim()==u)return!0}return!1},exports.formatCoupons=function(t){var n=t[0],u=void 0,o=["京券","东券","运费券"];if(u=211==n.labelTxt||212==n.labelTxt?"京享礼金券":2===n.couponKind||3===n.couponKind?"店铺"+o[n.couponType]:o[n.couponType],"3"==n.couponStyle){if(n.discountValue&&n.discountValue.info&&n.discountValue.info.length)return n.discountValue.info.length>1?n.discountValue.info.sort(function(t,n){return t.discountp-n.discountp}).map(function(t){return t.discountp}).join("/")+"折":"满"+n.discountValue.info[0].quota+"享"+n.discountValue.info[0].discountp+"折"}else{if(n.quotaYuan>0&&2!=n.couponType)return"满"+n.quotaYuan+"减"+n.discountYuan;if(0==n.quotaYuan||2==n.couponType)return n.discountYuan+"元"+u}return""};
},{isPage:false,isComponent:false,currentFile:'pages/mini/common/js/handler/organize.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini/common/js/handler/user-info-action.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}function n(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:521194460,t={isDefault:!1,isPerfect:!1,isBind:!1,isSwitch:!1,url:""};return i.queryPinStatus(e).then(function(e){if(e&&0===e.errcode){var n=e.state;t.isDefault=1===n||2===n,t.isPerfect=1===n,t.isBind=2===n||4===n,t.isSwitch=3===n&&1===e.defaultFlag,t.url=e.url,t.json=e}return t}).catch(function(e){var t=e.code,n=e.message;return s.default.reject({code:t,message:n})})}function o(e,t){return i.switchPin({expectPin:(0,r.base64encode)(encodeURIComponent(e)),rurl:t}).then(function(e){return 0==e.retcode?s.default.resolve({code:0,message:"切换成功"}):s.default.reject({code:e.retcode,message:e.errmsg})}).catch(function(e){var t=e.code,n=e.message;return s.default.reject({code:t,message:n})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getPinStatus=n,exports.checkPinStatus=function(e){var t=e.loginText||"您当前登录的是临时账号，为了您的资产安全，请先登录京东账号",i=e.switchText||"您当前登录的是临时账号，为了您的资产安全，先切换至您的京东账号",r=e.sceneId||(a.ENV.isPingouXcx?"711394781":"521194460"),d=e.pageUrl||"/pages/item/detail/detail",f=e.skuId,m=e.instance||this;return new s.default(function(e,s){n().then(function(n){var p=n.json,g=void 0===p?{}:p;1==g.defaultFlag?1==g.state||2==g.state||4==g.state?c.default.showModal({title:"温馨提示",content:t,showCancel:!0,confirmText:"去登录",confirmColor:"#E93B3D",success:function(e){e.confirm&&((0,a.gotoUrl)(m,{url:"/pages/my_pages/accountv2/index",params:{returnUrl:encodeURIComponent("/pages/item/detail/detail?sku="+f+"&sourceType='wx-miniProd'&pageId="+l.PAGE_ID+"&bbtf=1"),sceneid:r,ptag:(a.ENV.isPingouXcx,"138268.6.21"),navBackType:"navigateBack"}}),console.log("去登录跳转商详参数",encodeURIComponent("/pages/item/detail/detail?sku="+f+"&sourceType='wx-miniProd'&pageId="+l.PAGE_ID+"&bbtf=1")))},fail:function(){s({status:!1})}}):3==g.state&&c.default.showModal({title:"温馨提示",content:i,showCancel:!0,confirmText:"去切换",confirmColor:"#E93B3D",success:function(t){if(t.confirm){var n=g.pinList.find(function(e){return 0==e.defaultFlag}),s=n?n.pin:"",i=d+"?sku="+f+"&sourceType='wx-miniProd'&pageId="+l.PAGE_ID+"&bbtf=1";console.log("切换账号跳转商详参数",i),o(s,i).then(function(t){e({status:!0,pin:s})}).catch(function(e){u.show({icon:"none",content:e&&e.message||"切换失败，请稍后重试",page:m})})}},fail:function(){s({status:!1})}}):e({status:!0,pin:g.pin||""})}).catch(function(e){s({status:!1,message:e.message||""})})})};var s=t(require("../../../../../libs/promise.min.js")),i=e(require("../model/base-model.js")),r=require("../../../../../common/base64/base64"),a=require("../util/util.js"),c=t(require("../../../../../common/wxcontext")),u=e(require("../../../../../common/toast/toast.js")),l=require("../base/report-const");
},{isPage:false,isComponent:false,currentFile:'pages/mini/common/js/handler/user-info-action.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini/common/js/model/base-model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e){return(0,i.default)({api:"awardcoupon",param:{seqno:e,t:(new Date).getTime()},isNeedLogin:!0,returnCode:"retcode",loginCode:"2"},{reportHook:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.retcode,r=e.msg,n=void 0===r?"":r;return n=n.replace(",","，"),{code:t,message:n}}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})}function r(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],o=arguments[1],i=!(arguments.length>2&&void 0!==arguments[2])||arguments[2],d=[],c=[],s=[];e.forEach(function(e){var t=e.roleId,r=e.encryptedKey,n=e.token,o=e.activeName,a=e.level,i=e.from,u=e.couponValue;if(o&&a)d.push({active:o,level:a,couponkey:r,couponKey:r,token:n});else if("butie"==i)s.push({seqno:r,couponValue:u});else{try{""!=n&&void 0!=n&&null!=n||console.log("主接口下发的roleId、encryptedKey、token参数有空值")}catch(e){}""==n||void 0==n||null==n||c.push({ruleid:1*t,couponkey:r,ruleId:1*t,couponKey:r,token:n})}});var l=[],f={success:!1,successList:[],failList:[]};return d.length||c.length?l.push(n({activeinfo:d,couponinfo:c,skuid:o})):l.push(u.default.resolve()),s.length&&l.push(t(s[0].seqno)),u.default.all(l).then(function(t){var n=a(t,2),u=n[0],d=(u=void 0===u?{}:u).body,c=n[1];if(i&&(d&&2==d.ret||c&&2==c.retcode))return p.doLogin({loginColor:{biz:"golden-trade"}}).then(function(){console.log("登陆态打通方法执行了"),r(e,o,!1)});if(d){var l=d.ret,m=d.coupon,g=void 0===m?[]:m,v=d.active,h=void 0===v?[]:v;f.success=0===l,g.forEach(function(t){var r=0===t.ret;e.forEach(function(e,n){e.encryptedKey===t.couponKey&&f[r?"successList":"failList"].push({desc:e.couponValue,index:n})})}),h.forEach(function(t){var r=0===t.ret&&t.bingolevel>0;e.forEach(function(e,n){e.encryptedKey===t.couponKey&&f[r?"successList":"failList"].push({desc:e.couponValue,index:n})})})}return c&&(f.success=f.success||0==c.retcode,f[f.success?"successList":"failList"].push({desc:s[0].couponValue,index:0})),f},function(e){e.code,e.msg;return u.default.resolve(f)})}function n(e){var t=e.activeinfo,r=e.couponinfo,n=e.skuid,o={url:l.apiUrlMap.obtainfterDiscountCoupons,method:"POST",data:{source:"shangxiang",isPg:1,skuId:n,activeInfo:JSON.stringify(t),couponInfo:JSON.stringify(r)},ump:{key:"wq.webmonitor.wxapp_fe.mimi.api_obtainfterDiscountCoupons",bizId:"1963",opId:"2",errBizId:"1963",errOpId:"5",reportHook:function(e){var t=Number(e.ret);return[0,2,101,103,104,147,761,1e3,2001].indexOf(t)>=0?{code:0,message:"成功"}:{code:t,message:"异常"}}},channel:"http-direct"};return(0,f.request)(o)}function o(e){if(0==e.length)return"";var t=e.replace(/&amp;/g,"&");return t=t.replace(/&lt;/g,"<"),t=t.replace(/&gt;/g,">"),t=t.replace(/&nbsp;/g," "),t=t.replace(/&#39;/g,"'"),t=t.replace(/&quot;/g,'"'),t=t.replace(/&hellip;/g,"..."),t=t.replace(/&ldquo;/g,'"'),t=t.replace(/&rdquo;/g,'"'),t=t.replace(/&cap;/g,"∩")}Object.defineProperty(exports,"__esModule",{value:!0});var a=function(){function e(e,t){var r=[],n=!0,o=!1,a=void 0;try{for(var i,u=e[Symbol.iterator]();!(n=(i=u.next()).done)&&(r.push(i.value),!t||r.length!==t);n=!0);}catch(e){o=!0,a=e}finally{try{!n&&u.return&&u.return()}finally{if(o)throw a}}return r}return function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}();exports.getItemInfo=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.scval,r=e.sku,n=e.url,o=e.isInit,a=e.key,l=e.locShopId,f=e.fckr,m=e.isFromSkuLayer,v=e.readCache,h=e.urlParams,y=e.shareid,C=e.video_talent_id,b=e.video_exclusive_id,x=e.video_promotion_id;if(n){var I=(0,d.createURL)((n.indexOf("https:")<0?"https:"+n:n).replace("&areaid=&","&"),{datatype:"1",areaid:(0,c.getAddress)().areaId});return(0,i.default)({apiUrl:I}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})}var j={sku:r,scval:t,callback:"skuInfoCB",source:"wxaitem",client:getApp().webpSupport?"pg_android":"pg_apple",areaid:(0,c.getAddress)().areaId,fckr:f,video_talent_id:C,video_exclusive_id:b,video_promotion_id:x,clientPageId:"W_jdgwxcx_MiniDetail_Home"};l&&(j.locShopId=l),a&&(j.key=encodeURIComponent(a)),!o&&m&&(j.isSwitchSku="1");var k=getCurrentPages(),L=k[k.length-1]||{},w=h||L.$query;if(w){var S=w.activeid,_=w.tuanid,N=w.topLiveId,D=w.shareid,T=w.liveMSTuanId,A=w.video_talent_id,q=w.video_exclusive_id,P=w.video_promotion_id;A&&q&&P&&(j.video_talent_id=A,j.video_exclusive_id=q,j.video_promotion_id=P),S&&_&&(j.activeid=S,j.tuanid=_),N&&o&&(j.topLiveId=N),T&&(j.liveMSTuanId=T),o&&D&&(j.shareid=D)}y&&(j.shareid=y);var F=w&&w.token,O=s.default.JD.cookie.get("wxsearch_token");if(getApp().isWXSearchScene&&(F||O)&&(j.wxsearchflag=1),o){var M=getApp().systemInfo;j.device_type=M.model}if(v&&g&&g[r]){var U=g[r];return g={},U}m||(j._frompt=1);var R=function(){return(0,i.default)({api:m?"skuLayerInfo":"itemInfo",param:j,isNeedLogin:!0,dontLoginBefore:!0,loginFailContinue:!0,returnCode:"domain.bizRetCode",loginCode:"13"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},E=p.getLoginPromise({mode:"silent"}).then(R,R);return g={},m||(g[r]=E),E},exports.itemAddFav=function(e,t){return(0,i.default)({api:"itemAddFav",isNeedLogin:!0,returnCode:"iRet",loginCode:"9999",param:{commId:e,skuId:e,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.itemDelFav=function(e,t){return(0,i.default)({api:"itemDelFav",isNeedLogin:!0,returnCode:"iRet",loginCode:"9999",param:{commId:e,skuId:e,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.activeDraw=function(e){var t=e.active,r=e.level;return(0,i.default)({api:"activeDraw",isNeedLogin:!0,returnCode:"ret",loginCode:"2",param:{ext:"hj:x",active:t,level:r,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.obtainFreeCoupon=function(e){var t=e.sceneid,r=e.key,n=e.roleid,o=e.roleId;return(0,i.default)({api:"obtainFreeCoupon",isNeedLogin:!0,returnCode:"code",loginCode:"600",param:{hj:"x",scene:t,key:r,roleid:n,roleId:o,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.jxNewerActiveDraw=function(e){var t=e.active,r=e.level;return(0,i.default)({api:"jxNewerActiveDraw",isNeedLogin:!0,returnCode:"retcode",loginCode:"2",param:{source:"shangxiang",active:t,level:r,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.obtainjxAppCoupon=function(e){var t=e.active,r=e.level;return(0,i.default)({api:"obtainjxAppCoupon",param:{active:t,level:r,t:(new Date).getTime()},isNeedLogin:!0,returnCode:"retcode",loginCode:"2"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.awardcoupon=t,exports.batchDrawCoupons=r,exports.obtainfterDiscountCoupons=n,exports.verifyAuthUser=function(){return(0,i.default)({api:"verifyAuthUser",isNeedLogin:!0,returnCode:"retcode",loginCode:"13",param:{callback:"verifyAuth"}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.verifyAuthUrl=function(){return(0,i.default)({api:"verifyAuthUrl",isNeedLogin:!0,returnCode:"retcode",loginCode:"13",param:{scene:"weixin",bussinessType:"535",rurl:"/pages/item/detail/detail"}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.switchPin=function(e){var t=e.expectPin,r=e.rurl;return(0,i.default)({api:"switchPin",isNeedLogin:!0,returnCode:"retcode",loginCode:"13",param:{expectPin:t,fromtype:"x",sceneid:"521392394",atk:9,rurl:r,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.queryPinStatus=function(e){return(0,i.default)({api:"queryPinStatus",param:{source:d.ENV.isWxEnv?"2":"1",sceneid:e}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.guessYouLikeNew=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return(0,i.default)({api:"guessYouLikeJd",param:e}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.usedWareRecommend=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e.source=e.source||"WQ",(0,i.default)({api:"usedWareRecommend",param:e}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.specificInfo=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return(0,i.default)({api:"specificInfo",param:e}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.addCart=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e.t=(new Date).getTime(),(0,i.default)({api:"addCart",returnCode:"errId",loginCode:"13",param:e}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.addCardList=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return(0,i.default)({api:"addCardList",noOtherParam:!0,isNeedLogin:!0,noToken:!0,param:e},{},!0).then(function(e){return e.body.success?u.default.resolve(!0):u.default.reject("添加失败，请稍后再试")},function(e){e.code;var t=e.msg;return u.default.reject(t)})},exports.getPpmsData=function(e){var t=null,r=/^(https*:){0,1}\/\/wq.360buyimg.com\/data\/ppms\/js\/ppms.pagev(\d+)\.jsonp$/i;return l.apiUrlMap[e]&&r.test(l.apiUrlMap[e])&&(t="showPageData"+l.apiUrlMap[e].match(r)[2]),(0,i.default)({api:e,param:{call:t||e+"_Cb"},expire:"3m"},{reportHook:function(t){return t.data&&t.data.length?{code:0}:{code:-1,message:"getPpmsData error"+e}}}).then(function(e){var t=e.body;return u.default.resolve(t.data)})},exports.shopAddFav=function(e,t){return(0,i.default)({api:"shopAddFav",isNeedLogin:!0,returnCode:"iRet",loginCode:"9999",param:{venderId:e,shopId:t,callback:"shopAddFav",t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.shopDelFav=function(e,t){return(0,i.default)({api:"shopDelFav",isNeedLogin:!0,returnCode:"iRet",loginCode:"9999",param:{venderId:e,shopId:t,callback:"shopDelFav",t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.getCommentList=function(e,t,r,n,a){var d={version:"v2",sku:r,page:t+1,pagesize:10,sorttype:9==e?6:5,callback:"getCommentList"};return void 0!==e&&9!=e&&Object.assign(d,{score:e}),n&&Object.assign(d,{rid:n}),a&&Object.assign(d,{skucomment:1}),(0,i.default)({api:"getCommentList",param:d}).then(function(e){var t=e&&e.body||{};if("0"===t.errcode){var r={};if((t=t.result||{}).productCommentSummary&&t.comments){r.productCommentSummary=t.productCommentSummary;for(var n=[],a=0,i=t.comments.length;a<i;++a){var d=t.comments[a];d.content=o(d.content),n.push(d)}return r.comments=n,t.hotCommentTagStatistics&&(r.hotCommentTagStatistics=t.hotCommentTagStatistics),r.maxPage=t.maxPage,r}console.log("commentCallback Error:"+t),u.default.reject({code:-1,msg:"评论拉取失败"})}else console.log("commentCallback Error:"+t),u.default.reject({code:-1,msg:"评论拉取失败"})},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.getFoldCommentList=function(e,t,r,n){var o={version:"v2",fold:1,sku:r,page:t+1,pagesize:10,score:e,callback:"getFoldCommentList"};return n&&Object.assign(o,{skucomment:1}),(0,i.default)({api:"getCommentList",param:o}).then(function(e){return e.body.result},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.pingouTuanStatus=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e.t=Math.random(),(0,i.default)({api:"pingouTuanStatus",param:e,isNeedLogin:!0,returnCode:"iRet",loginCode:"2"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.jxLiveTuanStatus=function(e){var t=getCurrentPages()||[],r=((t[t.length-1]||{}).$query||{}).liveMSTuanId,n=void 0===r?"":r,o=(0,c.gUserData)()||{},a=o.wxAvatarUrl,s=o.avatarUrl,l=o.nickName,f=o.wxNickName,p={api:"jxLiveTuanStatus",param:{skuid:e,tuanid:n,headurl:a||s||"https://img12.360buyimg.com/img/s61x61_jfs/t1/102037/37/18162/13875/5e90412dEfdc5a301/95f4cea8639f36ab.png",nickname:f||l||"游客",platform:d.ENV.isPingouXcx?9:4,t:Math.random()},isNeedLogin:!0,returnCode:"ret",loginCode:1003};return m.systemInfo&&"qq"==m.systemInfo.AppPlatform&&(p.platform=11),(0,i.default)(p).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.getNewerTuanSwitch=function(){return(0,i.default)({api:"getNewerTuanSwitch"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.commonRequest=function(e){var t=e.api,r=e.param;return(0,i.default)({api:t,param:r}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.addFamilyList=function(e){return(0,i.default)({api:"addFamilyList",param:{skuId:e,t:(new Date).getTime()},isNeedLogin:!0,returnCode:"errcode",loginCode:"13"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.removeFamilyList=function(e){return(0,i.default)({api:"removeFamilyList",param:{skuId:e,t:(new Date).getTime()},isNeedLogin:!0,returnCode:"errcode",loginCode:"13"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.createTuan=function(e){var t=e.skuId,r=e.activeId,n=e.venderId;return(0,i.default)({api:"createTuan",param:{skuId:t,activeId:r,venderId:n,callback:"gotoTuanCB",t:(new Date).getTime()},isNeedLogin:!0,returnCode:"errno",loginCode:"13"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.getRecommendDaojiaSku=function(e){var t=(0,c.getAddress)(),r=t.coordinate,n=t.areaId,o=r.split(","),a=n.split("_");if(o.length<2||!e)return u.default.reject();var d={longitude:o[0],latitude:o[1],upc:e};return a.length>=2&&(d.cityId=n),(0,i.default)({api:"getRecommendDaojiaSku",param:d}).then(function(e){var t=e.body;return 0==t.errcode?t.result||{}:{}},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.suitInfo=function(e){var t={channel:4,methods:"suitv2",sku:e.skuId,cat:(e.jdCategory||[]).slice(0,3).join(","),area:(0,c.getAddress)().areaId};return(0,i.default)({api:"suitInfo",param:t,encoding:"GBK"},{reportHook:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=0;return e&&e.suit&&200==e.suit.status&&e.suit.data||(t=1),{code:t,message:e.error_msg}}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.getNearLocShop=function(e,t,r){return(0,i.default)({api:"getNearLocShop",param:{shopgroupid:e,longitude:t,latitude:r}}).then(function(e){var t=e.body;if(0==t.errcode&&t.data&&t.data[0]){var r=t.data[0];return{locationid:r.addOneCode&&r.addSecCode?r.addOneCode+"-"+r.addSecCode+"-"+(r.addCode||0):"",id:r.storeId,name:r.storeName,addr:r.storeAddress,phone:r.phone}}return{}},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.getShopListById=function(e){var t=e.venderid,r=e.shopgroupid,n=e.page,o=e.addressid,a=e.level;return(0,i.default)({api:"getShopListById",param:{venderid:t,shopgroupid:r,page:n,pagesize:10,addressid:o,level:a,callback:"getShopListById"}}).then(function(e){var t=e.body;if(0==t.errcode)return t.data},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.shopMemberCard=function(e){return(0,i.default)({api:"shopMemberCard",param:{brandId:e}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.getCustomUrl=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1,r=arguments[2]||{},n=r.svcplus,o=void 0===n?[]:n,a=r.ycServices,d=void 0===a?[]:a,s=r.extServices,l=void 0===s?[]:s;return(0,i.default)({api:"getCustomUrl",param:{skuId:e,skuNum:t,areaid:(0,c.getAddress)().areaId,ycServiceId:d.map(function(e){return e.sku}).join(","),ybServiceId:l.map(function(e){return e.sku}).join(","),homeServiceId:o.map(function(e){return e.sku}).join(","),client:2,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.getWantuanShareId=function(e,t){return(0,i.default)({api:"getWantuanShareId",isNeedLogin:!0,returnCode:"code",loginCode:"99",param:{skuId:e,activityId:t,biz:"item",t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.itemIsReserved=function(e){var t={api:"itemIsReserved",param:{skuId:e,t:Math.random()},isNeedLogin:!0,returnCode:"retCode",loginCode:"13"};return(0,i.default)(t).then(function(e){var t=e.body,r=(void 0===t?{}:t).reData,n=void 0===r?[]:r;return!(!n[0]||!n[0].isyuyue)},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})};var i=e(require("./fetch.js")),u=e(require("../../../../../libs/promise.min.js")),d=require("../util/util.js"),c=require("../../../../../common/userinfo_wqvue"),s=e(require("../../../../../common/wxcontext.js")),l=require("../../constants/api.js"),f=require("./request"),p=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}(require("../../../../../common/login/loginv1")),m=getApp(),g=void 0;
},{isPage:false,isComponent:false,currentFile:'pages/mini/common/js/model/base-model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini/common/js/model/fetch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function r(e){var r=e.api,o=e.apiUrl,t=e.param,i=e.otherOpt,n=void 0===i?{}:i,d=e.encoding,u=e.dataType,l=e.expire,c=e.noToken,s={url:o||a.apiUrlMap[r],data:t,dataType:u||"",expire:l,noToken:c};return d&&(s.encoding=d),p.default[r]&&(s.ump={bizId:p.default.BIZ_MINI,opId:p.default[r],errBizId:p.default.BIZ_MINI,errOpId:2e3+p.default[r]}),s.ump&&n&&n.reportHook&&(s.ump.reportHook=n.reportHook),s}function o(e,r){var o=p.default[e];if(!o||!p.default.BIZ_ID)return!1;(0,l.umpBiz)({bizid:p.default.BIZ_ID,operation:"skuLayerInfo"==e?"51":o,result:r,message:"mini商详"+e+"接口上报：code="+r})}function t(e,a){var p=e.api,l=e.apiUrl,c=e.param,s=void 0===c?{}:c,f=e.dataType,m=e.encoding,g=e.isNeedLogin,v=void 0!==g&&g,I=e.dontLoginBefore,h=void 0!==I&&I,_=e.loginFailContinue,y=void 0!==_&&_,q=e.returnCode,L=void 0===q?"errCode":q,b=e.loginCode,k=void 0===b?"13":b,O=e.expire,T=void 0!==O&&O,B=e.noToken,C=void 0!==B&&B,x=e.noOtherParam,M=void 0!==x&&x,N=v&&!h?n.getLoginPromise():d.default.resolve({}),P=r({api:p,apiUrl:l,param:s,otherOpt:a,encoding:m,dataType:f,expire:T,noToken:C,noOtherParam:M});return N.then(function(){return i.request.get(P).then(function(e){var r=e.body,i=e.header,d={body:r,header:i};if(v&&(0,u.getProp)(r,L)==k)return y?n.doLogin().then(function(){return t({api:p,param:s,isNeedLogin:!1},a,!0)}).catch(function(){return t({api:p,param:s,isNeedLogin:!1},a)}):n.doLogin().then(function(){return t({api:p,param:s,isNeedLogin:!1},a)});var l=!1;return["errCode","errcode","retCode","retcode","ret","errId","iRet","ret_code","resultCode","code"].some(function(e){r&&void 0!==r[e]&&(o(p,r[e]),l=!0)}),l||o(p,0),d})}).catch(function(e){var r=e.code,o=e.message;return console.log(p+"接口获取失败，code:"+r+"，msg:"+o),d.default.reject({code:r,msg:o})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=t;var i=require("./request"),n=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(r[o]=e[o]);return r.default=e,r}(require("../../../../../common/login/loginv1")),a=require("../../constants/api"),d=e(require("../../../../../libs/promise.min")),u=require("../util/util.js"),p=e(require("../../constants/ump-config")),l=require("../../../../../common/fe_report/usability.js");
},{isPage:false,isComponent:false,currentFile:'pages/mini/common/js/model/fetch.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini/common/js/model/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments[1],r=e.url,o=/https:\/\/?([a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,6}/,p=i.changeData.grayList||[],d=r.replace(o,"");if(!(p.indexOf(d)>-1))return(0,a.request)(e,t);if(c.FUCTIONID_MAP[d]){var l=c.baseApi+d,f={platform:2,source:"wxaitem",uuid:(0,s.checkVisitKey)()};if("/commodity/comment/getcommentlist"!==d)for(var y in e.data){var g=e.data;switch(y){case"sku":f.skuId=g[y];break;case"areaid":f.locationId=g[y];break;case"skutype":f.skuType=g[y];break;case"ispinggou":f.isPg=g[y];break;case"device_type":f.deviceType=g[y];break;case"client":f.clientType=g[y];break;default:f[y]=g[y]}}else for(var I in e.data){var v=e.data;f[I]=v[I]}var m={url:l,data:{appid:"wx_mini_detail",loginType:11,uuid:(0,s.checkVisitKey)(),loginWQBiz:"golden-trade",scval:e.data&&e.data.scval||"",xAPIScval2:u&&u.appType||"wx"},channel:"http-direct"};c.FASTEN_ID.hasOwnProperty(c.FUCTIONID_MAP[d].functionId)&&(m.color=!0,m.verifyCode=c.FASTEN_ID[c.FUCTIONID_MAP[d].functionId]),-1!==c.DEVICE_MARK.indexOf(c.FUCTIONID_MAP[d].functionId)&&(m.eidReport=!0),"string"==typeof c.FUCTIONID_MAP[d]?(m.data.functionId=c.FUCTIONID_MAP[d],m.data.body=JSON.stringify(f)):(m.data.functionId=c.FUCTIONID_MAP[d].functionId,m.data.body=JSON.stringify(n({},f,{templateId:c.FUCTIONID_MAP[d].templateId})));for(var T in e)"url"!==T&&"data"!==T&&"channel"!==T&&(m[T]=e[T]);return console.log("mini页面请求接口:",l),new Promise(function(e,r){return(0,a.request)(m,t).then(function(t){e(t)}).catch(function(e){console.log("gray error:",e),r(e)})})}if(c.ROUTER_MAP[d]){var b=c.ROUTER_MAP[d],O=n({},e);return O.url=b,O.channel="http-direct",new Promise(function(r,o){return(0,a.request)(O,t).then(function(e){return r(e)}).catch(function(o){return r((0,a.request)(e,t))})})}console.log(d,"不存在灰度接口，请检查ducc配置")}function t(e,t,r){"function"==typeof t&&(r=t);var n={};return"object"===(void 0===t?"undefined":o(t))?Object.assign(n,{data:t},{url:e}):"string"==typeof e?Object.assign(n,{url:e}):Object.assign(n,e),{options:n,cb:r}}function r(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"GET";return function(o,n,a){var i=t(o,n,a),c=i.options,s=i.cb;return c.method=r,e(c,s)}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.del=exports.put=exports.post=exports.get=exports.request=void 0;var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e},a=require("../../../../../common/request/request"),i=require("../../grayscale/data"),c=require("../../grayscale/const"),s=require("../../../../../common/visitkey"),u=getApp();e.get=r("GET"),e.post=r("POST"),e.put=r("PUT"),e.del=r("DELETE"),exports.request=e;exports.get=r("GET"),exports.post=r("POST"),exports.put=r("PUT"),exports.del=r("DELETE");
},{isPage:false,isComponent:false,currentFile:'pages/mini/common/js/model/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini/common/js/util/report.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,a,r){var o="";if(e&&Object.keys(e).length){var p=e.item,i=e.index,n=e.rec_broker,s=p&&p.floors[0]&&p.floors[0].fData&&p.floors[0].fData.masterVideo&&p.floors[0].fData.masterVideo.videoId||"",d=(0,t.getProp)(p,"domain.data.shopInfo.shopId"),f=9048==(0,t.getProp)(p,"domain.data.tpl")?d:s;o={skuid:(0,t.getProp)(p,"domain.data.skuInfo.skuId"),index:(0,t.formatIndex)(p,i),cid3:(0,t.getProp)(p,"domain.data.skuInfo.category")[2],broker_info:(0,t.getProp)(p,"domain.data.brokerInfo"),rec_broker:n,page:(0,t.getProp)(p,"domain.data.page"),source:(0,t.getProp)(p,"domain.data.source"),card_type:(0,t.getProp)(p,"domain.data.tpl"),titleid:f}}if(a&&Object.keys(a).length)if(!a.eparam&&r)a.eparam=o;else if(a.eparam&&Object.keys(a.eparam).length){for(var m in a)if(a.eparam)for(var l in a.eparam)a.eparam[l]=a.eparam[l];Object.assign(a.eparam,o)}return a}Object.defineProperty(exports,"__esModule",{value:!0}),exports.REPORT=void 0;var a=Object.assign||function(e){for(var a=1;a<arguments.length;a++){var r=arguments[a];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e},r=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../api/JDReport/JDReport")),o=require("../base/report-const"),t=require("./util"),p=r.default.init(),i=a({},p,{click:function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};e(r,t,!(arguments.length>2&&void 0!==arguments[2])||arguments[2]),t&&t.eparam&&(t.eparam=JSON.stringify(t.eparam)),console.log("点击params",t),p.click(a({pageId:o.PAGE_ID},t))},exposure:function(e){e&&e.eparam&&(e.eparam=JSON.stringify(e.eparam)),console.log("曝光params",e),p.exposure(a({pageId:o.PAGE_ID},e))},pv:function(e){e&&e.pparam&&(e.pparam=JSON.stringify(e.pparam)),console.log("pv参数",e),p.pv(a({pageId:o.PAGE_ID},e))}});exports.REPORT=i;
},{isPage:false,isComponent:false,currentFile:'pages/mini/common/js/util/report.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini/common/js/util/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}function r(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"navigateTo",n=arguments.length>3&&void 0!==arguments[3]&&arguments[3],o=r;if(t.cb&&t.cb(),t.url&&t.url.indexOf("pages/pay/index/index")>-1){t.params||(t.params={}),t.params.sourcefrom||(t.params.sourcefrom="miniDetail"),t.params.sourceType="miniDetail";var i=getCurrentPages(),a=i[i.length-1];a&&a._favorablerate>0&&(t.params.favorablerate=a._favorablerate)}e.$goto(t.url,t.params,{method:o,skipSwitchUrl:n})}function n(e,t){var r="";try{r=(t||"").replace(/{#(\w+)#}/g,function(t,r){return 0===e[r]?"0":e[r]||""})}catch(e){console.warn("jsonToTpl fail"+t)}return r}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getDrawCoupon=exports.getEventDataset=exports.onceObserveIn=exports.onceObserveOut=exports.ENV=exports.reporter=void 0;var o=function(){function e(e,t){var r=[],n=!0,o=!1,i=void 0;try{for(var a,c=e[Symbol.iterator]();!(n=(a=c.next()).done)&&(r.push(a.value),!t||r.length!==t);n=!0);}catch(e){o=!0,i=e}finally{try{!n&&c.return&&c.return()}finally{if(o)throw i}}return r}return function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),i="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};exports.addZero=function(e,t){for(var r=0,n=t-(e+"").length;r<n;r++)e="0"+e;return e+""},exports.gotoUrl=r,exports.getScrollTop=function(){var e=a.default.createSelectorQuery();return new u.default(function(t,r){e.selectViewport().scrollOffset(function(e){e?t(e.scrollTop):r()}).exec()})},exports.remainTime=function(e){var t=e,r=function(e){return(1*e<10?"0":"")+e},n=e%60;e=(e-n)/60,n=r(n);var o=e%60;e=(e-o)/60,o=r(o);var i=e%24;e=(e-i)/24,i=r(i);var a=e;return a>0&&(a=r(a)),{day:a,hour:i,min:o,sec:n,limit:t}},exports.getTimeDetail=function(e){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(e<=0)return{days:"00",hours:"00",minutes:"00",seconds:"00",hundredMilliseconds:"0"};var r=t?1e3:1,n=Math.floor(e/(86400*r)),o=e-3600*n*24*r,i=("0"+Math.floor(o/(3600*r))).slice(-2),a=o-3600*i*r,c=("0"+Math.floor(a/(60*r))).slice(-2),s=a-60*c*r,u=("0"+Math.floor(s/r)).slice(-2),l=s-u*r;return{days:n,hours:i,minutes:c,seconds:u,hundredMilliseconds:("0"+Math.floor(l/100)).slice(-1)}},exports.getGray=function(e){e=e||0;var t=a.default.JD.cookie.get("visitkey")||"0",r=a.default.JD.cookie.get("wq_uin"),n=a.default.JD.cookie.get("pin");return r&&~" 455641804 3930618783 4702487425 4068428191 5881223 707062524 3978935903 4702487425 3934950771 4612271440 4154686945 3982814220 3932689101 707062524 4783700082 19511709003 ".indexOf(" "+r+" ")||n&&~" domonmy2002 nathenever 克什米尔inn ethanpi wdNebtbibiNQNwj honghui2724 7548408-86490653 limeivivian herizonyan s1845754433990530 jd_45bafb42d1d58 598941952 349991516_m 63670516-41431690 citrixcai allen616li wy112358132134 189656068-571334 532964875 jd_7b8f8fe3cc2de ".indexOf(" "+n+" ")||parseInt(t.substr(-2),10)<e},exports.htmlDecodeByRegExp=function(e){if(0==e.length)return"";var t=e.replace(/&amp;/g,"&");return t=t.replace(/&lt;/g,"<"),t=t.replace(/&gt;/g,">"),t=t.replace(/&nbsp;/g," "),t=t.replace(/&#39;/g,"'"),t=t.replace(/&quot;/g,'"'),t=t.replace(/&hellip;/g,"..."),t=t.replace(/&ldquo;/g,'"'),t=t.replace(/&rdquo;/g,'"'),t=t.replace(/&cap;/g,"∩"),t=t.replace(/&middot;/g,"·"),t=t.replace(/&deg;/g,"°")},exports.delHtmlTag=function(e){return"string"==typeof e?e.replace(/<[^>]+>/g," "):""},exports.validImgUrl=function(e){var t=/^(http:|https:)?\/\//i;return e&&t.test(e)?e:""},exports.createURL=function(e,t){var r=[];for(var n in t)r.push(n+"="+encodeURIComponent(t[n]));return e+(e.indexOf("?")>-1?"&":"?")+r.join("&")},exports.getProp=function(e,t){if(!e||!t)return e;for(var r=t.split("."),n=e,o="",i=0;i<r.length;i++)if(o=r[i],!(n=n[o]))return n;return n},exports.nextTick=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:function(){},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:100;wx.nextTick?wx.nextTick(e):setTimeout(e,t)},exports.getClientInfo=function(){var e={windowWidth:arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,windowHeight:arguments.length>1&&void 0!==arguments[1]?arguments[1]:0};if("function"==typeof getApp){var t=getApp().systemInfo||e;e.windowWidth=t.windowWidth,e.windowHeight=t.windowHeight}return e},exports.jsonToTpl=n,exports.jsonToTplArr=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",r=[];try{var o=/{#(\w+)#}/g;r=t.split(/({#\w+#})/).filter(function(e){return e}).map(function(t){if(t){var r=0,i=t;return o.test(t)&&(r=1,i=n(e,t)),{type:r,text:i}}})}catch(e){console.warn("jsonToTpl fail"+t)}return r},exports.goBack=function(e){var t=(arguments.length>1&&void 0!==arguments[1]?arguments[1]:{}).delta,n=void 0===t?1:t;(getCurrentPages()||[]).length>1?a.default.navigateBack({delta:n}):e&&r(e,{url:c.getHomePage()})},exports.dottingTest=function(e,t){if(e){if(!t){var r=getCurrentPages()||[];if(!(t=r[r.length-1]))return}var n=l.getServerTime();t._keyTime?console.log("【mini商详】"+e+"，距上一流程耗时"+(n-t._keyTime)+"ms"):console.log("【mini商详】"+e),t._keyTime=n}},exports.object2style=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return Object.entries(e).map(function(e){var t=o(e,2);return t[0]+":"+t[1]}).join(";")},exports.dateFormat=function(e,t){var r=void 0,n={"Y+":t.getFullYear().toString(),"m+":(t.getMonth()+1).toString(),"d+":t.getDate().toString(),"H+":t.getHours().toString(),"M+":t.getMinutes().toString(),"S+":t.getSeconds().toString()};for(var o in n)(r=new RegExp("("+o+")").exec(e))&&(e=e.replace(r[1],1==r[1].length?n[o]:n[o].padStart(r[1].length,"0")));return e},exports.rpxToPx=function(e){return e*f/750},exports.formatIndex=function(e,t){var r=getApp().MINI_MAIN_DATA,n=e.domain&&e.domain.data&&e.domain.data.page,o=0;if(n>1&&r.length)for(var i=0;i<n-1;i++)o+=r[i].length;return o+=+t+1};var a=t(require("../../../../../common/wxcontext")),c=e(require("../../../../../config-api.js")),s=t(require("../../../../../api/Ptag/report_manager_wqvue")),u=t(require("../../../../../libs/promise.min.js")),l=e(require("../../../../../common/fe_helper.js")),d=(exports.reporter={pvExtraData:{sku_id:"",item_type:"",jd_active_flag:""},extraData:{sku_id:"",item_type:"",jd_active_flag:""},setPvExtraData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};Object.assign(this.pvExtraData,e)},setExtraData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};Object.assign(this.extraData,e)},reportDetailPV:function(e,t,r,n,o){var i=arguments.length>5&&void 0!==arguments[5]?arguments[5]:{};try{i=Object.assign({},this.pvExtraData,this.extraData,i),s.default.addDetailPagePv(e,t,r,n,o,i)}catch(e){console.error("PV上报报错了~~"+e)}},reportExposure:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=arguments.length>2&&void 0!==arguments[2]&&arguments[2];try{t=Object.assign({},this.extraData,t),r?s.default.addPtagExposure(e,t):setTimeout(function(){s.default.addPtagExposure(e,t)},200)}catch(e){console.error("曝光上报报错了~~"+e)}},reportClick:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};try{t=Object.assign({},this.extraData,t),s.default.addPtag(e,t)}catch(e){console.error("点击上报报错了~~"+e)}}},exports.ENV={isXcxEnv:a.default.isXCX,isQQXCX:wx.isQQXCX,isPingouXcx:!1,isSpecialXcxEnv:"object"==("undefined"==typeof window?"undefined":i(window))&&window.location&&-1!=a.default.JD.url.getUrlParam("sourceEnd").indexOf("wxapp_"),platform:a.default.isXCX?"function"!=typeof getApp||"android"!==getApp().systemInfo.platform&&!/android/gi.test(getApp().systemInfo.system)?"ios":"android":/android/gi.test(navigator.userAgent)?"android":"ios"},function(e,t){var r=(arguments.length>2&&void 0!==arguments[2]?arguments[2]:{}).viewportObj,n=void 0===r?{}:r,o=arguments[3],i=void 0,a=function(){},c=function(e){"function"==typeof o&&o(e)};i=e.createIntersectionObserver(),a=function(){i&&("function"==typeof i.disconnect&&i.disconnect(),i=null)};try{i.relativeToViewport(n).observe(t,c)}catch(e){c()}return{disconnect:a}}),f=(exports.onceObserveOut=function(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n=arguments[3],o=d(e,t,r,function(e){0===e.intersectionRatio&&("function"==typeof n&&n(),o.disconnect())})},exports.onceObserveIn=function(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n=arguments[3],o=d(e,t,r,function(e){e.intersectionRatio>0&&("function"==typeof n&&n(),o.disconnect())})},exports.getEventDataset=function(e){return e?Object.keys(e.currentTarget&&e.currentTarget.dataset||{}).length?e.currentTarget.dataset:e.detail&&e.detail.currentTarget&&e.detail.currentTarget.dataset||{}:{}},a.default.getSystemInfoSync().windowWidth);!a.default.isXCX&&f>540&&(f=540);exports.getDrawCoupon=function(){var e=[];return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:[]).forEach(function(t){var r={encryptedKey:"",ruleId:"",resultType:"1"},n=t||{},o=n.roleId,i=n.encryptedKey;i&&(r.encryptedKey=i),o&&(r.ruleId=o),e.push(r)}),e};
},{isPage:false,isComponent:false,currentFile:'pages/mini/common/js/util/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini/common/toast-coupon/toast-coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.show=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(e.content){if(e.page)this.page=e.page;else{var i=getCurrentPages();this.page=i[i.length-1]}this.page&&this.page.setData({toastCoupon:{}}),clearTimeout(this.timeoutId),this.page.setData({toastCoupon:{icon:e.icon||t.WARNING,content:e.content,toastStyle:e.toastStyle,title:e.title,contentStyle:e.contentStyle}}),void 0===e.duration&&(e.duration=1500),e.duration>0&&(this.timeoutId=setTimeout(this.hide.bind(this),e.duration))}},exports.hide=function(){clearTimeout(this.timeoutId),this.page&&this.page.setData({toastCoupon:{}}),delete this.page};var t=exports.ICON={NONE:"none",SUCCESS:"success_circle",LOADING:"waiting_circle",INFO:"info",SEARCH:"search",WARNING:"warn",ERROR:"cancel"};
},{isPage:false,isComponent:false,currentFile:'pages/mini/common/toast-coupon/toast-coupon.js'});$gwx28_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_0 || [];
function gz$gwx28_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'show']])
Z([3,'onHandle'])
Z([a,[3,'left_button_wyw btn common_btn adaption_bg_grad_yellow '],[[2,'?:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'available']],[1,''],[1,'disabled']]])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'action']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'clickMod']])
Z([[2,'!'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'available']]])
Z([[6],[[7],[3,'domainData']],[3,'data']])
Z([[7],[3,'floorsData']])
Z([[12],[[7],[3,'actionType']],[[5],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'action']]]])
Z([[7],[3,'itemData']])
Z([[7],[3,'itemIndex']])
Z([[7],[3,'miniSku']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'link']])
Z([a,[3,'background:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'bgColor']],[3,';color:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'textColor']],[3,';flex:1']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'info']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_0=true;
var x=['./pages/mini/components/add-cart/add-cart.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_0_1()
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'view',['catchtap',1,'class',1,'data-action',2,'data-click-mod',3,'data-disabled',4,'data-domain-data',5,'data-floors-data',6,'data-handle-type',7,'data-item-data',8,'data-item-index',9,'data-mini-sku',10,'data-url',11,'style',12],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,14,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(xC,oD)
}
xC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/add-cart/add-cart.wxml'] = [$gwx28_XC_0, './pages/mini/components/add-cart/add-cart.wxml'];else __wxAppCode__['pages/mini/components/add-cart/add-cart.wxml'] = $gwx28_XC_0( './pages/mini/components/add-cart/add-cart.wxml' );
	;__wxRoute = "pages/mini/components/add-cart/add-cart";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/add-cart/add-cart.js";define("pages/mini/components/add-cart/add-cart.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var t=require("../../../../bases/component.js"),n=require("../../../../common/utils");new t.JDComponent({properties:{miniSku:String,buttonInfo:Object,domainData:Object,floorsData:Object,itemData:Object,itemIndex:String},behaviors:[],data:{goodsExpo:[],layer:{sku:{show:!1}},skuLayerData:{btnType:"",buyType:0}},observers:{},created:function(){this.onHandle=(0,n.throttle)(this.onHandle,500)},attached:function(){},ready:function(){this.observeButton()},moved:function(){},detached:function(){},methods:{onHandle:function(e){var t=Object.keys(e.currentTarget.dataset).length?e.currentTarget.dataset:e.detail.currentTarget.dataset,n=t.disabled,a=t.handleType;n||this.triggerEvent(a,e)},openSkuLayer:function(){console.log("打开mini商详sku弹层"),this._setLayer("sku",!0)},_setLayer:function(t,n){n?this.setData(e({},"layer."+t+".show",!0)):this.setData(e({},"layer."+t+".show",!1))},onCloseSkuLayer:function(){console.log("关闭mini商详sku弹层"),this._setLayer("sku",!1)},observeButton:function(){}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/add-cart/add-cart.js'});require("pages/mini/components/add-cart/add-cart.js");$gwx28_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_1 || [];
function gz$gwx28_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_1=true;
var x=['./pages/mini/components/ask-doctor/ask-doctor.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/ask-doctor/ask-doctor.wxml'] = [$gwx28_XC_1, './pages/mini/components/ask-doctor/ask-doctor.wxml'];else __wxAppCode__['pages/mini/components/ask-doctor/ask-doctor.wxml'] = $gwx28_XC_1( './pages/mini/components/ask-doctor/ask-doctor.wxml' );
	;__wxRoute = "pages/mini/components/ask-doctor/ask-doctor";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/ask-doctor/ask-doctor.js";define("pages/mini/components/ask-doctor/ask-doctor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/component.js"),o=require("../../common/js/util/report"),r=require("../../common/js/base/report-const");new e.JDComponent({properties:{item:{type:Object,value:{}},doctorIcon:{type:Object,value:{}},index:{type:Number,value:0},rec_broker:{type:String,value:""}},behaviors:[],data:{},observers:{},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{jumpDoctor:function(){var e=this.properties,t=e.doctorIcon,n=e.item,c=e.index,i=e.rec_broker;wx.openEmbeddedMiniProgram({appId:"wx86d0797d34f56442",path:"/pages/login/wv-common/wv-common?h5_url="+encodeURIComponent(""+t.url)}),o.REPORT.click({item:n,index:c,rec_broker:i},{eid:r.ASKDOCTORCLICK})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/ask-doctor/ask-doctor.js'});require("pages/mini/components/ask-doctor/ask-doctor.js");$gwx28_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_2 || [];
function gz$gwx28_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_2=true;
var x=['./pages/mini/components/collectBtn/collectBtn.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/collectBtn/collectBtn.wxml'] = [$gwx28_XC_2, './pages/mini/components/collectBtn/collectBtn.wxml'];else __wxAppCode__['pages/mini/components/collectBtn/collectBtn.wxml'] = $gwx28_XC_2( './pages/mini/components/collectBtn/collectBtn.wxml' );
	;__wxRoute = "pages/mini/components/collectBtn/collectBtn";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/collectBtn/collectBtn.js";define("pages/mini/components/collectBtn/collectBtn.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component.js"),o=require("../../common/js/base/index.js"),e=function(t){if(t&&t.__esModule)return t;var o={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(o[e]=t[e]);return o.default=t,o}(require("../../../../common/toast/toast.js")),n=require("../../../../common/utils.js"),a=require("../../../../common/login/login.js"),i=require("../../common/js/util/util.js"),c=require("../../../../api/Ptag/Ptag_utils"),r=require("../../common/js/util/report"),s=require("../../common/js/base/report-const");new t.JDComponent({properties:{fData:{type:Object,value:{}},item:{type:Object,value:{}},index:{type:Number,value:""},optionSkuId:{type:String,value:""},optionRecBroker:{type:String,value:""}},behaviors:[],data:{collectIcon:"https://img12.360buyimg.com/img/s88x88_jfs/t1/174794/39/26140/3966/61dd9307E4da6e4ce/f634745e746f05de.png",cancelCollectionIcon:"https://img12.360buyimg.com/img/s88x88_jfs/t1/89655/22/20767/3514/61dd9306Ea1c75b16/002dafda9b8d12be.png"},observers:{fData:function(t){this.setData({favorState:t&&t.favorState})}},ready:function(){console.log("收藏数据",this.data.fData)},methods:{collectBtn:(0,n.throttle)(function(t){var o=this.data,e=o.item,n=o.index,a=o.favorState,d=o.optionSkuId,l=o.optionRecBroker,u=new Date,m=((0,i.getProp)(e,"domain.data.page")-1)*(0,i.getProp)(e,"domain.data.pageSize")+(1*n+1);console.log("skuIndex",m),c.PtagUtils.addPtag("138567.98.10",{skuid:d,index:m,itemid:(0,i.getProp)(e,"domain.data.skuInfo.skuId"),cid:(0,i.getProp)(e,"domain.data.skuInfo.category")[2],click_time:(0,i.dateFormat)("YYYY-mm-dd HH:MM:SS",u),broker_info:(0,i.getProp)(e,"domain.data.brokerInfo"),rec_broker:l,page:(0,i.getProp)(e,"domain.data.page"),tpl:(0,i.getProp)(e,"domain.data.tpl")}),a?this.cancelCollection():this.collection(),r.REPORT.click({item:e,index:n,rec_broker:l},{eid:s.COLLECTIONCLICK})},300),collection:function(){var t=this,n=this.data.item,c={skuId:(0,i.getProp)(n,"domain.data.skuInfo.skuId")};(0,o.collectionData)(c).then(function(o){switch(o.code){case"0":t.setData({favorState:!0}),e.show({icon:e.ICON.SUCCESS,content:"收藏成功"});break;case"2":e.show({icon:e.ICON.SUCCESS,content:"您已达收藏上限"});break;case"302":(0,a.doLogin)().then(function(){t.collection()}).catch(function(t){console.log("收藏登录异常",t)});break;default:e.show({icon:e.ICON.ERROR,content:"收藏失败"})}}).catch(function(t){e.show({icon:e.ICON.ERROR,content:"收藏失败"})})},cancelCollection:function(){var t=this,n=this.data.item,c={skuId:(0,i.getProp)(n,"domain.data.skuInfo.skuId")};(0,o.cancelCollectionData)(c).then(function(o){switch(o.code){case"0":t.setData({favorState:!1}),e.show({icon:e.ICON.SUCCESS,content:"取消成功"});break;case"302":(0,a.doLogin)().then(function(){t.cancelCollection()}).catch(function(t){console.log("取消收藏登录异常",t)});break;default:e.show({icon:e.ICON.ERROR,content:"取消失败"})}}).catch(function(t){e.show({icon:e.ICON.ERROR,content:"取消失败"})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/collectBtn/collectBtn.js'});require("pages/mini/components/collectBtn/collectBtn.js");$gwx28_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_3 || [];
function gz$gwx28_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'||'],[[2,'&&'],[[6],[[7],[3,'productComments']],[3,'hotCommentTagStatistics']],[[2,'>='],[[6],[[6],[[6],[[7],[3,'productComments']],[3,'hotCommentTagStatistics']],[1,0]],[3,'count']],[1,5]]],[[2,'&&'],[[6],[[7],[3,'productComments']],[3,'productCommentSummary']],[[2,'>='],[[6],[[6],[[7],[3,'productComments']],[3,'productCommentSummary']],[3,'GoodRateShow']],[1,80]]]],[[2,'&&'],[[6],[[7],[3,'productComments']],[3,'productCommentSummary']],[[2,'>='],[[6],[[6],[[7],[3,'productComments']],[3,'productCommentSummary']],[3,'CommentCount']],[1,10]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_3=true;
var x=['./pages/mini/components/comment/comment.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_3_1()
var cI=_v()
_(r,cI)
if(_oz(z,0,e,s,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/comment/comment.wxml'] = [$gwx28_XC_3, './pages/mini/components/comment/comment.wxml'];else __wxAppCode__['pages/mini/components/comment/comment.wxml'] = $gwx28_XC_3( './pages/mini/components/comment/comment.wxml' );
	;__wxRoute = "pages/mini/components/comment/comment";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/comment/comment.js";define("pages/mini/components/comment/comment.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component.js").JDComponent)({properties:{productComments:{type:Object,value:{}}},methods:{commentBtn:function(){this.triggerEvent("commentBtn")}},ready:function(){console.log("评价数据",this.properties.floorData)}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/comment/comment.js'});require("pages/mini/components/comment/comment.js");$gwx28_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_4 || [];
function gz$gwx28_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'coupon '],[[2,'&&'],[[2,'==='],[[7],[3,'tpl']],[1,9048]],[1,'coupon-section']]])
Z([[6],[[6],[[7],[3,'floorData']],[3,'prePromotion']],[3,'icons']])
Z([3,'index'])
Z(z[1])
Z([[6],[[6],[[7],[3,'floorData']],[3,'coupon']],[3,'icons']])
Z(z[2])
Z(z[4])
Z([[6],[[6],[[7],[3,'floorData']],[3,'parallelPromotion']],[3,'icons']])
Z(z[2])
Z(z[7])
Z([[6],[[6],[[7],[3,'floorData']],[3,'promotion']],[3,'icons']])
Z(z[2])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_4=true;
var x=['./pages/mini/components/coupon/coupon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_4_1()
var lK=_n('view')
_rz(z,lK,'class',0,e,s,gg)
var aL=_v()
_(lK,aL)
var tM=function(bO,eN,oP,gg){
var oR=_v()
_(oP,oR)
if(_oz(z,3,bO,eN,gg)){oR.wxVkey=1
}
oR.wxXCkey=1
return oP
}
aL.wxXCkey=2
_2z(z,1,tM,e,s,gg,aL,'item','index','index')
var fS=_v()
_(lK,fS)
var cT=function(oV,hU,cW,gg){
var lY=_v()
_(cW,lY)
if(_oz(z,6,oV,hU,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
return cW
}
fS.wxXCkey=2
_2z(z,4,cT,e,s,gg,fS,'item','index','index')
var aZ=_v()
_(lK,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_v()
_(o4,o6)
if(_oz(z,9,b3,e2,gg)){o6.wxVkey=1
}
o6.wxXCkey=1
return o4
}
aZ.wxXCkey=2
_2z(z,7,t1,e,s,gg,aZ,'item','index','index')
var f7=_v()
_(lK,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_v()
_(cAB,lCB)
if(_oz(z,12,o0,h9,gg)){lCB.wxVkey=1
}
lCB.wxXCkey=1
return cAB
}
f7.wxXCkey=2
_2z(z,10,c8,e,s,gg,f7,'item','index','index')
_(r,lK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/coupon/coupon.wxml'] = [$gwx28_XC_4, './pages/mini/components/coupon/coupon.wxml'];else __wxAppCode__['pages/mini/components/coupon/coupon.wxml'] = $gwx28_XC_4( './pages/mini/components/coupon/coupon.wxml' );
	;__wxRoute = "pages/mini/components/coupon/coupon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/coupon/coupon.js";define("pages/mini/components/coupon/coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component.js").JDComponent)({properties:{floorData:{type:Object,value:{}},tpl:Number},ready:function(){console.log("优惠券数据",this.properties.floorData)}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/coupon/coupon.js'});require("pages/mini/components/coupon/coupon.js");$gwx28_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_5 || [];
function gz$gwx28_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'failData']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_5=true;
var x=['./pages/mini/components/empty/empty.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_5_1()
var tEB=_v()
_(r,tEB)
if(_oz(z,0,e,s,gg)){tEB.wxVkey=1
}
tEB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/empty/empty.wxml'] = [$gwx28_XC_5, './pages/mini/components/empty/empty.wxml'];else __wxAppCode__['pages/mini/components/empty/empty.wxml'] = $gwx28_XC_5( './pages/mini/components/empty/empty.wxml' );
	;__wxRoute = "pages/mini/components/empty/empty";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/empty/empty.js";define("pages/mini/components/empty/empty.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component.js").JDComponent)({properties:{emptyData:{type:Boolean,value:!1},revealLoading:{type:Boolean,value:!1},failData:{type:Boolean,value:!1}},behaviors:[],data:{emptyUrl:"https://img12.360buyimg.com/img/s400x400_jfs/t1/92803/37/21160/62754/61d930b4Ec7140cc0/bba3a2705af19fbb.png",failUrl:"../../common/assets/failPicture.png",emptyTip:"当前数据走丢了，去别的页面逛逛吧",failTip:"活动太火爆啦，请稍后再试"},ready:function(){this.netWork()},methods:{reload:function(){this.triggerEvent("reload")},netWork:function(){var e=this;wx.getNetworkType({success:function(t){console.log("网络状态获取",t.networkType),"none"==t.networkType&&e.setData({failTip:"网络请求失败"})}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/empty/empty.js'});require("pages/mini/components/empty/empty.js");$gwx28_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_6 || [];
function gz$gwx28_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'slideWarp'])
Z([[2,'?:'],[[7],[3,'videoId']],[[2,'+'],[1,'video_'],[[7],[3,'videoId']]],[1,'']])
Z([[2,'=='],[[7],[3,'slideIdx']],[1,0]])
Z([[6],[[7],[3,'masterVideo']],[3,'show']])
Z([[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'=='],[[7],[3,'showVideoId']],[[7],[3,'videoId']]],[[7],[3,'autoPlay']]],[[6],[[7],[3,'masterVideo']],[3,'show']]],[[2,'!'],[[7],[3,'offVideo']]]])
Z([[7],[3,'mainImagePreload']])
Z([[7],[3,'videoToastShow']])
Z([[2,'&&'],[[6],[[7],[3,'slideImages']],[3,'length']],[[2,'!=='],[[6],[[6],[[6],[[7],[3,'itemData']],[3,'domain']],[3,'data']],[3,'tpl']],[1,9050]]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_6=true;
var x=['./pages/mini/components/focus-slide/focus-slide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_6_1()
var bGB=_mz(z,'view',['class',0,'id',1],[],e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,2,e,s,gg)){oHB.wxVkey=1
var hMB=_v()
_(oHB,hMB)
if(_oz(z,3,e,s,gg)){hMB.wxVkey=1
}
hMB.wxXCkey=1
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,4,e,s,gg)){xIB.wxVkey=1
}
var oJB=_v()
_(bGB,oJB)
if(_oz(z,5,e,s,gg)){oJB.wxVkey=1
}
var fKB=_v()
_(bGB,fKB)
if(_oz(z,6,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(bGB,cLB)
if(_oz(z,7,e,s,gg)){cLB.wxVkey=1
}
oHB.wxXCkey=1
xIB.wxXCkey=1
oJB.wxXCkey=1
fKB.wxXCkey=1
cLB.wxXCkey=1
_(r,bGB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/focus-slide/focus-slide.wxml'] = [$gwx28_XC_6, './pages/mini/components/focus-slide/focus-slide.wxml'];else __wxAppCode__['pages/mini/components/focus-slide/focus-slide.wxml'] = $gwx28_XC_6( './pages/mini/components/focus-slide/focus-slide.wxml' );
	;__wxRoute = "pages/mini/components/focus-slide/focus-slide";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/focus-slide/focus-slide.js";define("pages/mini/components/focus-slide/focus-slide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}var e=require("../../../../bases/component.js"),i=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../common/wxcontext.js")),a=require("../../../../common/utils.js"),o=require("../../common/js/util/util"),s=require("../../common/js/util/report"),n=require("../../common/js/base/report-const"),d=void 0;new e.JDComponent({options:{pureDataPattern:/^_/},properties:{masterVideo:Object,wareImages:Array,videoId:String,showVideoId:String,miniSku:String,itemData:Object,itemIndex:String,miniRecBroker:String,page:String},data:{videoToastShow:!1,videoToastText:"",defaultImg:"https://img11.360buyimg.com/jdphoto/s200x164_jfs/t15445/293/1935232823/3508/1cbf2bb8/5a65899bN06385d8b.png",_firstPlay:!0,_videolastTime:0,_videoSwipering:!1,slideImages:[],slideHeight:0,slideIdx:0,mainVideo:{playUrl:"",play:!1,playing:!1,isFullScreen:!1},mainImagePreload:"",hasMainVideo:!1,offVideo:!1},observers:{wareImages:function(t){t&&t.length&&this._initFoucsSlide()},"masterVideo.**":function(t){var e=t&&t.show||!1;this.setData({hasMainVideo:e}),9050===this.properties.itemData.domain.data.tpl&&this._initFoucsSlide()}},created:function(){this.onHandleVideoTimeUpdate=(0,a.throttle)(this.onHandleVideoTimeUpdate,500),this.onShowMainVideo=(0,a.throttle)(this.onShowMainVideo,500),this.onVideoTouchEnd=(0,a.debounce)(this.onVideoTouchEnd,100),this.setViewportListener=(0,a.debounce)(this.setViewportListener,100),!(0,o.getProp)(this.data,"mainVideo.playUrl")&&(0,o.getProp)(this.data,"masterVideo.playUrl")&&this.setData({"mainVideo.playUrl":(0,o.getProp)(this.data,"masterVideo.playUrl")})},ready:function(){this.data.videoId&&this.setViewportListener()},methods:{setViewportListener:function(){var t=this,e=this,i=wx.createIntersectionObserver(this);this.observe=i.relativeToViewport({top:-(0,o.rpxToPx)(355),bottom:-(0,o.rpxToPx)(710)}),this.observe.observe("#video_"+this.data.videoId,function(i){i.intersectionRatio>0?(console.log("进入"),e.onShowMainVideo()):(t.setData({offVideo:!0}),console.log("离开"))})},_initFoucsSlide:function(){var t=this;this.setData({_videolastTime:0,"mainVideo.playUrl":""}),this._switchVideoStatus(0),!(0,o.getProp)(this.data,"mainVideo.playUrl")&&(0,o.getProp)(this.data,"masterVideo.playUrl")&&this.setData({"mainVideo.playUrl":(0,o.getProp)(this.data,"masterVideo.playUrl")});var e=this.data.wareImages;e.length&&this.setData({mainImagePreload:e[0].big}),!this._mainVideoCtx&&(this._mainVideoCtx=i.default.createVideoContext("mainVideo",this)),this.videoCtx=this._mainVideoCtx,this.setData({slideHeight:(0,o.getClientInfo)().windowWidth}),this._checkoutPauseStatus(),this.$setTimeout(function(){t._handleSlideIdxChange(0)})},_handleImagePreload:function(t){var e=this.data.wareImages,i=void 0===e?[]:e;this.setData({mainImagePreload:""}),t&&i.splice(0,1);var a=i.map(function(t,e){var a=t.big;return{src:a,showSrc:[0,1,i.length-1].includes(e)?a:""}});this.setData({slideImages:a}),console.log(a,"slideImagesslideImages")},_switchVideoStatus:function(){1==(arguments.length>0&&void 0!==arguments[0]?arguments[0]:1)?(this.setData({"mainVideo.play":!0}),this.videoCtx&&this.videoCtx.play()):(this.setData({"mainVideo.play":!1}),this.videoCtx&&this.videoCtx.pause())},_checkoutPauseStatus:function(){this.data.mainVideo.play||this._switchVideoStatus(0)},onHandleVideoTimeUpdate:function(t){var e=this,i=t.detail.currentTime,a=void 0===i?0:i;Math.abs(1*a-1*this.data._videolastTime)>1.5&&(this.setData({_videoSwipering:!0}),d&&this.$clearTimeout(d),d=this.$setTimeout(function(){e.setData({_videoSwipering:!1})},1e3)),this.setData({_videolastTime:a})},onImagePreload:function(){this._handleImagePreload()},onImagePreloadError:function(t){this._handleImagePreload(!0)},onShowMainVideo:function(t){var e=this;if(this.data.hasMainVideo&&(wx.getNetworkType({success:function(i){var a=i.networkType;if(console.log("networkType--------\x3e",a),"none"==a&&e.data._firstPlay)return e.setData({videoToastShow:!0,videoToastText:"网络异常，请检查网络后播放"}),e.$clearTimeout(e._videoTimeoutId),void(e._videoTimeoutId=e.$setTimeout(function(){e.setData({videoToastShow:!1})},2e3));if("wifi"!=a){if(!e.properties.showVideoId&&!t)return;e.data._firstPlay&&t&&(e.setData({videoToastShow:!0,videoToastText:"当前为非WiFi网络，请注意流量消耗"}),e.$clearTimeout(e._videoTimeoutId),e._videoTimeoutId=e.$setTimeout(function(){e.setData({videoToastShow:!1})},2e3))}e._switchVideoStatus(1),e.setData({_firstPlay:!1,offVideo:!1}),t?e.triggerEvent("changeVideoId",t):e.setData({autoPlay:!0})}}),t&&t.target&&t.target.dataset)){var i=t.target.dataset,a=i.itemData,o=i.itemIndex;s.REPORT.click({item:a,index:o,rec_broker:this.properties.miniRecBroker},{eid:n.VIEDOCLICK})}},goDetail:function(t){this.triggerEvent("goDetail",t)},onShowCover:function(){this.data.mainVideo.isFullScreen&&this.videoCtx.exitFullScreen(),9050!==this.properties.itemData.domain.data.tpl&&this._switchVideoStatus(0)},onHandleVideoPause:function(){this.setData({"mainVideo.playing":!1})},onHandleVideoPlay:function(){this.setData({"mainVideo.playing":!0})},onVideoTouchStart:function(t){var e=t.touches[0];this.clientStartX=e.clientX},onVideoTouchEnd:function(t){var e=t.changedTouches[0].clientX;if(9050!==this.properties.itemData.domain.data.tpl&&!this.data._videoSwipering){var i=this.data,a=i.slideIdx,s=i.hasMainVideo,n=(0,o.getProp)(this.data,"slideImages.length")||1;if(e-this.clientStartX>80){var d=s&&0==a?n-1:a;this._handleSlideIdxChange(d),this._switchVideoStatus(0)}this.clientStartX-e>80&&(this._handleSlideIdxChange(a+1),this._switchVideoStatus(0))}},onSwiperChange:function(t){"touch"==t.detail.source&&this._handleSlideIdxChange(t.detail.current,!0)},_handleSlideIdxChange:function(){var e=this,i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;arguments[1]&&this.triggerEvent("scollImage");var a=1*i||0;this.setData({slideIdx:a});var s=this.data,n=s.slideImages;!s.hasMainVideo||0!=a&&1!=a||(this.videoCtx=this._mainVideoCtx),(0,o.nextTick)(function(){var i=a;[i-1,i,i+1].forEach(function(i){n[i]&&!n[i].showSrc&&e.setData(t({},"slideImages["+i+"].showSrc",n[i].src))})})},popCatch:function(){},swiperImageError:function(e){var i=e.target.dataset.index;this.setData(t({},"slideImages["+i+"].showSrc",this.data.defaultImg))}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/focus-slide/focus-slide.js'});require("pages/mini/components/focus-slide/focus-slide.js");$gwx28_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_7 || [];
function gz$gwx28_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'show']])
Z([3,'onHandle'])
Z([a,[3,'btn common_btn adaption_bg_grad_red '],[[12],[[7],[3,'setBtnWidth']],[[5],[[7],[3,'buttonInfo']]]],[3,' '],[[2,'?:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'available']],[1,''],[1,'disabled']]])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'action']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'clickMod']])
Z([[2,'!'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'available']]])
Z([[6],[[7],[3,'domainData']],[3,'data']])
Z([[7],[3,'floorsData']])
Z([[12],[[7],[3,'actionType']],[[5],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'action']]]])
Z([[7],[3,'itemData']])
Z([[7],[3,'itemIndex']])
Z([[7],[3,'jumpUrl']])
Z([[7],[3,'miniSku']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'toast']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'link']])
Z([a,[3,'background:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'bgColor']],[3,';color:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'textColor']],[3,';']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'info']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_7=true;
var x=['./pages/mini/components/go-buy/go-buy.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_7_1()
var cOB=_v()
_(r,cOB)
if(_oz(z,0,e,s,gg)){cOB.wxVkey=1
var oPB=_mz(z,'view',['catchtap',1,'class',1,'data-action',2,'data-click-mod',3,'data-disabled',4,'data-domain-data',5,'data-floors-data',6,'data-handle-type',7,'data-item-data',8,'data-item-index',9,'data-jump-url',10,'data-mini-sku',11,'data-toast',12,'data-url',13,'style',14],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,16,e,s,gg)){lQB.wxVkey=1
}
lQB.wxXCkey=1
_(cOB,oPB)
}
cOB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/go-buy/go-buy.wxml'] = [$gwx28_XC_7, './pages/mini/components/go-buy/go-buy.wxml'];else __wxAppCode__['pages/mini/components/go-buy/go-buy.wxml'] = $gwx28_XC_7( './pages/mini/components/go-buy/go-buy.wxml' );
	;__wxRoute = "pages/mini/components/go-buy/go-buy";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/go-buy/go-buy.js";define("pages/mini/components/go-buy/go-buy.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var t=require("../../../../bases/component.js"),n=require("../../../../common/utils");new t.JDComponent({properties:{miniSku:String,buttonInfo:Object,domainData:Object,floorsData:Object,itemData:Object,itemIndex:String},behaviors:[],data:{},observers:{},created:function(){this.onHandle=(0,n.throttle)(this.onHandle,500)},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{onHandle:function(e){var t=Object.keys(e.currentTarget.dataset).length?e.currentTarget.dataset:e.detail.currentTarget.dataset,n=t.disabled,a=t.handleType;n||(console.log("购买",a),this.triggerEvent(a,e))},openSkuLayer:function(){console.log("打开mini商详sku弹层"),this._setLayer("sku",!0)},_setLayer:function(t,n){n?this.setData(e({},"layer."+t+".show",!0)):this.setData(e({},"layer."+t+".show",!1))},onCloseSkuLayer:function(){console.log("关闭mini商详sku弹层"),this._setLayer("sku",!1)}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/go-buy/go-buy.js'});require("pages/mini/components/go-buy/go-buy.js");$gwx28_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_8 || [];
function gz$gwx28_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'emptyData']]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_8=true;
var x=['./pages/mini/components/loading/loading.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_8_1()
var tSB=_v()
_(r,tSB)
if(_oz(z,0,e,s,gg)){tSB.wxVkey=1
}
tSB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/loading/loading.wxml'] = [$gwx28_XC_8, './pages/mini/components/loading/loading.wxml'];else __wxAppCode__['pages/mini/components/loading/loading.wxml'] = $gwx28_XC_8( './pages/mini/components/loading/loading.wxml' );
	;__wxRoute = "pages/mini/components/loading/loading";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/loading/loading.js";define("pages/mini/components/loading/loading.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component.js").JDComponent)({properties:{isOver:Boolean,emptyData:Boolean}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/loading/loading.js'});require("pages/mini/components/loading/loading.js");$gwx28_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_9 || [];
function gz$gwx28_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'item'])
Z([[7],[3,'listData']])
Z([3,'index'])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'tpl']],[1,9041]])
Z([3,'goDetail'])
Z([3,'list mini_floors'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'idx'])
Z([3,'floor'])
Z([[6],[[7],[3,'item']],[3,'floors']])
Z([3,'fId'])
Z(z[6])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'floor']],[3,'fId']],[1,'fMainImage']])
Z([3,'mainImage'])
Z([3,'videoIdChange'])
Z(z[4])
Z([3,'scollImage'])
Z([[2,'?:'],[[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'masterVideo']],[1,'mini_video'],[1,'']])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[6])
Z([[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'masterVideo']])
Z([[7],[3,'mini_rec_broker']])
Z([[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'skuInfo']],[3,'skuId']])
Z([[7],[3,'mini_skuId']])
Z([[7],[3,'page']])
Z([[7],[3,'showVideoId']])
Z([[6],[[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'masterVideo']],[3,'videoId']])
Z([[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'wareImage']])
Z([3,'commentBtn'])
Z([3,'goods_comment'])
Z(z[6])
Z(z[7])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'domain']],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']]],[[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'productComments']]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'floor']],[3,'fId']],[1,'fJdPrice']],[[6],[[7],[3,'item']],[3,'domain']]],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']]])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'couponGuide']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'jdInfo']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'priceInfo']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'priceLabel']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'property']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'tpl']])
Z([[2,'=='],[[6],[[7],[3,'floor']],[3,'fId']],[1,'fName']])
Z([[6],[[7],[3,'floor']],[3,'fData']])
Z([3,'title_content'])
Z([3,'title_more'])
Z([[2,'||'],[[2,'||'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'floor']],[3,'fId']],[1,'fPromoComb']],[[2,'&&'],[[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'coupon']],[[6],[[6],[[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'coupon']],[3,'icons']],[3,'length']]]],[[2,'&&'],[[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'parallelPromotion']],[[6],[[6],[[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'parallelPromotion']],[3,'icons']],[3,'length']]]],[[2,'&&'],[[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'promotion']],[[6],[[6],[[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'promotion']],[3,'icons']],[3,'length']]]])
Z(z[45])
Z(z[43])
Z([[2,'=='],[[6],[[7],[3,'floor']],[3,'fId']],[1,'fBottomBar']])
Z([3,'bottom'])
Z(z[45])
Z([3,'bottom_left'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'shopEntry']],[[6],[[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'shopEntry']],[3,'show']]])
Z([[2,'&&'],[[6],[[7],[3,'floor']],[3,'fData']],[[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'showFav']]])
Z(z[45])
Z(z[6])
Z(z[7])
Z([[7],[3,'optionRecBroker']])
Z([[7],[3,'optionSkuId']])
Z([[2,'&&'],[[6],[[7],[3,'floor']],[3,'fData']],[[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'showDoctor']]])
Z([3,'ask_doctor1'])
Z(z[6])
Z(z[7])
Z([[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'doctorIcon']])
Z(z[6])
Z(z[7])
Z(z[60])
Z([3,'bottom_right'])
Z([[6],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'buttonInfo']],[3,'main']],[3,'show']])
Z([3,'onAddToCart'])
Z([3,'onArrivalNotice'])
Z([3,'onGotoBuy'])
Z([3,'onLookLike'])
Z([3,'onPlusZxGouOpenPlus'])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'buttonInfo']])
Z([3,'wyw-cart'])
Z(z[6])
Z(z[7])
Z([[6],[[7],[3,'item']],[3,'domain']])
Z(z[10])
Z(z[7])
Z(z[6])
Z(z[26])
Z([[6],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'buttonInfo']],[3,'second']],[3,'show']])
Z(z[72])
Z(z[73])
Z([3,'onGoDetail'])
Z(z[74])
Z(z[75])
Z(z[76])
Z(z[77])
Z([3,'wyw-buy'])
Z(z[6])
Z(z[7])
Z(z[81])
Z(z[10])
Z(z[7])
Z(z[6])
Z(z[26])
Z([[2,'=='],[[6],[[7],[3,'floor']],[3,'fId']],[1,'fSecondarySkuInfo']])
Z([[2,'&&'],[[6],[[7],[3,'floor']],[3,'fData']],[[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'secondarySkuInfo']]])
Z([3,'store-goods'])
Z(z[7])
Z(z[60])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'domain']],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']]],[[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'shopInfo']]],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'shopInfo']],[3,'shopUrl']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'domain']],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']]],[[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'tpl']]])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'tpl']],[1,9050]])
Z(z[16])
Z([3,'mini_floors'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[6])
Z(z[25])
Z(z[27])
Z(z[29])
Z(z[86])
Z(z[72])
Z(z[73])
Z(z[89])
Z(z[74])
Z(z[75])
Z(z[76])
Z(z[77])
Z(z[94])
Z(z[6])
Z(z[7])
Z(z[81])
Z(z[10])
Z(z[7])
Z(z[6])
Z(z[26])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'tpl']],[1,9048]])
Z(z[10])
Z(z[111])
Z(z[6])
Z(z[7])
Z(z[6])
Z(z[7])
Z(z[60])
Z(z[108])
Z(z[72])
Z(z[73])
Z([3,'onBook'])
Z([3,'onChooseShop'])
Z([3,'onCloseSkuLayer'])
Z(z[89])
Z(z[74])
Z([3,'onGotoChongyin'])
Z([3,'onGotoCustom'])
Z([3,'onGotoJdhealth'])
Z([3,'onHandleKlDownload'])
Z([3,'onJoinTuan'])
Z([3,'onJump'])
Z([3,'onLiveSeckill'])
Z(z[75])
Z(z[76])
Z([3,'onRegularBuy'])
Z([3,'onStartTuan'])
Z([3,'onSubscribe'])
Z([3,'onSubscribeAddr'])
Z([3,'onSubscribeCar'])
Z([3,'onWantuanSecondConfirm'])
Z([3,'onWantuanShareClick'])
Z([3,'onWtuanInvite'])
Z([3,'skuLayer'])
Z([[7],[3,'skuLayerData']])
Z([[6],[[7],[3,'layer']],[3,'sku']])
Z([[7],[3,'shopDetail']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_9=true;
var x=['./pages/mini/components/mini-list/mini-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_9_1()
var bUB=_v()
_(r,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_n('view')
var o2B=_v()
_(h1B,o2B)
if(_oz(z,3,oXB,xWB,gg)){o2B.wxVkey=1
var c3B=_mz(z,'view',['catchtap',4,'class',1,'data-index',2,'data-item',3],[],oXB,xWB,gg)
var o4B=_v()
_(c3B,o4B)
var l5B=function(t7B,a6B,e8B,gg){
var o0B=_mz(z,'view',['data-index',12,'data-item',1],[],t7B,a6B,gg)
var xAC=_v()
_(o0B,xAC)
if(_oz(z,14,t7B,a6B,gg)){xAC.wxVkey=1
var cGC=_n('view')
_rz(z,cGC,'class',15,t7B,a6B,gg)
var oHC=_mz(z,'focus-slide',['bind:changeVideoId',16,'bind:goDetail',1,'bind:scollImage',2,'class',3,'data-index',4,'data-item',5,'itemData',6,'itemIndex',7,'masterVideo',8,'miniRecBroker',9,'miniSku',10,'miniSkuId',11,'page',12,'showVideoId',13,'videoId',14,'wareImages',15],[],t7B,a6B,gg)
_(cGC,oHC)
var lIC=_mz(z,'comment',['bindcommentBtn',32,'class',1,'data-index',2,'data-item',3,'productComments',4],[],t7B,a6B,gg)
_(cGC,lIC)
_(xAC,cGC)
}
var oBC=_v()
_(o0B,oBC)
if(_oz(z,37,t7B,a6B,gg)){oBC.wxVkey=1
var aJC=_mz(z,'price',['couponGuide',38,'jdInfo',1,'priceInfo',2,'priceLabel',3,'property',4,'tpl',5],[],t7B,a6B,gg)
_(oBC,aJC)
}
var fCC=_v()
_(o0B,fCC)
if(_oz(z,44,t7B,a6B,gg)){fCC.wxVkey=1
var tKC=_mz(z,'title',['floorData',45,'title_content',1,'title_more',2],[],t7B,a6B,gg)
_(fCC,tKC)
}
var cDC=_v()
_(o0B,cDC)
if(_oz(z,48,t7B,a6B,gg)){cDC.wxVkey=1
var eLC=_mz(z,'coupon',['floorData',49,'tpl',1],[],t7B,a6B,gg)
_(cDC,eLC)
}
var hEC=_v()
_(o0B,hEC)
if(_oz(z,51,t7B,a6B,gg)){hEC.wxVkey=1
var bMC=_n('view')
_rz(z,bMC,'class',52,t7B,a6B,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,53,t7B,a6B,gg)){oNC.wxVkey=1
var xOC=_n('view')
_rz(z,xOC,'class',54,t7B,a6B,gg)
var oPC=_v()
_(xOC,oPC)
if(_oz(z,55,t7B,a6B,gg)){oPC.wxVkey=1
}
var fQC=_v()
_(xOC,fQC)
if(_oz(z,56,t7B,a6B,gg)){fQC.wxVkey=1
var hSC=_mz(z,'collectBtn',['fData',57,'index',1,'item',2,'optionRecBroker',3,'optionSkuId',4],[],t7B,a6B,gg)
_(fQC,hSC)
}
var cRC=_v()
_(xOC,cRC)
if(_oz(z,62,t7B,a6B,gg)){cRC.wxVkey=1
var oTC=_mz(z,'ask-doctor',['class',63,'data-index',1,'data-item',2,'doctorIcon',3,'index',4,'item',5,'rec_broker',6],[],t7B,a6B,gg)
_(cRC,oTC)
}
oPC.wxXCkey=1
fQC.wxXCkey=1
fQC.wxXCkey=3
cRC.wxXCkey=1
cRC.wxXCkey=3
_(oNC,xOC)
}
var cUC=_n('view')
_rz(z,cUC,'class',70,t7B,a6B,gg)
var oVC=_v()
_(cUC,oVC)
if(_oz(z,71,t7B,a6B,gg)){oVC.wxVkey=1
var aXC=_mz(z,'add-cart',['bind:onAddToCart',72,'bind:onArrivalNotice',1,'bind:onGotoBuy',2,'bind:onLookLike',3,'bind:onPlusZxGouOpenPlus',4,'buttonInfo',5,'class',6,'data-index',7,'data-item',8,'domainData',9,'floorsData',10,'itemData',11,'itemIndex',12,'miniSku',13],[],t7B,a6B,gg)
_(oVC,aXC)
}
var lWC=_v()
_(cUC,lWC)
if(_oz(z,86,t7B,a6B,gg)){lWC.wxVkey=1
var tYC=_mz(z,'go-buy',['bind:onAddToCart',87,'bind:onArrivalNotice',1,'bind:onGoDetail',2,'bind:onGotoBuy',3,'bind:onLookLike',4,'bind:onPlusZxGouOpenPlus',5,'buttonInfo',6,'class',7,'data-index',8,'data-item',9,'domainData',10,'floorsData',11,'itemData',12,'itemIndex',13,'miniSku',14],[],t7B,a6B,gg)
_(lWC,tYC)
}
oVC.wxXCkey=1
oVC.wxXCkey=3
lWC.wxXCkey=1
lWC.wxXCkey=3
_(bMC,cUC)
oNC.wxXCkey=1
oNC.wxXCkey=3
_(hEC,bMC)
}
var oFC=_v()
_(o0B,oFC)
if(_oz(z,102,t7B,a6B,gg)){oFC.wxVkey=1
var eZC=_mz(z,'store-good',['floorData',103,'id',1,'item',2,'mini_rec_broker',3,'shopUrl',4,'tpl',5],[],t7B,a6B,gg)
_(oFC,eZC)
}
xAC.wxXCkey=1
xAC.wxXCkey=3
oBC.wxXCkey=1
oBC.wxXCkey=3
fCC.wxXCkey=1
fCC.wxXCkey=3
cDC.wxXCkey=1
cDC.wxXCkey=3
hEC.wxXCkey=1
hEC.wxXCkey=3
oFC.wxXCkey=1
oFC.wxXCkey=3
_(e8B,o0B)
return e8B
}
o4B.wxXCkey=4
_2z(z,10,l5B,oXB,xWB,gg,o4B,'floor','idx','fId')
_(o2B,c3B)
}
else if(_oz(z,109,oXB,xWB,gg)){o2B.wxVkey=2
var b1C=_mz(z,'short-video',['bind:changeVideoId',110,'class',1,'data-index',2,'data-item',3,'floorsItem',4,'index',5,'mini_rec_broker',6,'mini_skuId',7,'showVideoId',8],[],oXB,xWB,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,119,oXB,xWB,gg)){o2C.wxVkey=1
var x3C=_mz(z,'go-buy',['bind:onAddToCart',120,'bind:onArrivalNotice',1,'bind:onGoDetail',2,'bind:onGotoBuy',3,'bind:onLookLike',4,'bind:onPlusZxGouOpenPlus',5,'buttonInfo',6,'class',7,'data-index',8,'data-item',9,'domainData',10,'floorsData',11,'itemData',12,'itemIndex',13,'miniSku',14],[],oXB,xWB,gg)
_(o2C,x3C)
}
o2C.wxXCkey=1
o2C.wxXCkey=3
_(o2B,b1C)
}
else if(_oz(z,135,oXB,xWB,gg)){o2B.wxVkey=3
var o4C=_v()
_(o2B,o4C)
if(_oz(z,136,oXB,xWB,gg)){o4C.wxVkey=1
var f5C=_mz(z,'shop-floor',['class',137,'data-index',1,'data-item',2,'index',3,'item',4,'mini_rec_broker',5,'tpl',6],[],oXB,xWB,gg)
_(o4C,f5C)
}
o4C.wxXCkey=1
o4C.wxXCkey=3
}
o2B.wxXCkey=1
o2B.wxXCkey=3
o2B.wxXCkey=3
o2B.wxXCkey=3
_(fYB,h1B)
return fYB
}
bUB.wxXCkey=4
_2z(z,1,oVB,e,s,gg,bUB,'item','index','index')
var c6C=_mz(z,'sku-layer',['bind:onAddToCart',144,'bind:onArrivalNotice',1,'bind:onBook',2,'bind:onChooseShop',3,'bind:onCloseSkuLayer',4,'bind:onGoDetail',5,'bind:onGotoBuy',6,'bind:onGotoChongyin',7,'bind:onGotoCustom',8,'bind:onGotoJdhealth',9,'bind:onHandleKlDownload',10,'bind:onJoinTuan',11,'bind:onJump',12,'bind:onLiveSeckill',13,'bind:onLookLike',14,'bind:onPlusZxGouOpenPlus',15,'bind:onRegularBuy',16,'bind:onStartTuan',17,'bind:onSubscribe',18,'bind:onSubscribeAddr',19,'bind:onSubscribeCar',20,'bind:onWantuanSecondConfirm',21,'bind:onWantuanShareClick',22,'bind:onWtuanInvite',23,'id',24,'othersData',25,'popupLayerObj',26,'shopDetail',27],[],e,s,gg)
_(r,c6C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/mini-list/mini-list.wxml'] = [$gwx28_XC_9, './pages/mini/components/mini-list/mini-list.wxml'];else __wxAppCode__['pages/mini/components/mini-list/mini-list.wxml'] = $gwx28_XC_9( './pages/mini/components/mini-list/mini-list.wxml' );
	;__wxRoute = "pages/mini/components/mini-list/mini-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/mini-list/mini-list.js";define("pages/mini/components/mini-list/mini-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}function t(e,t,o){return t in e?Object.defineProperty(e,t,{value:o,enumerable:!0,configurable:!0,writable:!0}):e[t]=o,e}function o(e){if(Array.isArray(e)){for(var t=0,o=Array(e.length);t<e.length;t++)o[t]=e[t];return o}return Array.from(e)}var a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var a in o)Object.prototype.hasOwnProperty.call(o,a)&&(e[a]=o[a])}return e},i=require("../../../../bases/component.js"),r=e(require("../../../../common/toast/toast.js")),n=e(require("../../common/js/handler/action.js")),s=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../common/wxcontext.js")),d=e(require("../../common/js/handler/user-info-action.js")),p=e(require("../../../../common/user_info")),c=require("../../common/js/util/util.js"),m=require("../../../../common/utils"),u=require("../../common/js/model/base-model.js"),g=require("../../../../api/Ptag/report_manager"),l=require("../../../../api/Ptag/Ptag_utils"),h=require("../../../../common/navigator.js"),f=require("../../../../common/utils.js"),k=require("../../common/js/util/report"),P=require("../../common/js/base/report-const"),v=require("../../common/js/util/util"),b=[],_=[],x=[],I=[],y=[];new i.JDComponent({properties:{listData:Array,pageIndex:String,mini_skuId:String,mini_rec_broker:String,showVideoId:String,jumpForbidPoint:Boolean},viewSimilarExpo:[],goBuyPlusExpo:[],miniListExpo:[],videoExpo:[],commentExpo:[],data:{},observers:{mini_skuId:function(e){this.setData({optionSkuId:e})},mini_rec_broker:function(e){this.setData({optionRecBroker:e})}},ready:function(){this.viewSimilarExpoFlag||(this.viewSimilarExpoFlag={}),this.goBuyPlusExpoFlag||(this.goBuyPlusExpoFlag={}),this.viewSimilarExpo||(this.viewSimilarExpo=[]),this.goBuyPlusExpo||(this.goBuyPlusExpo=[]),this.miniListExpoFlag||(this.miniListExpoFlag={}),this.miniListExpo||(this.miniListExpo=[]),this.videoExpoFlag||(this.videoExpoFlag={}),this.videoExpo||(this.videoExpo=[]),this.commentExpoFlag||(this.commentExpoFlag={}),this.commentExpo||(this.commentExpo=[]),this.ptagExposuresInit()},pageLifetimes:{hide:function(){this.properties.jumpForbidPoint||(this.ptagExposures(),this.exposureMethod(),this.clearExposure())}},methods:{goShop:function(e){var t=e.currentTarget.dataset,o=t.item,a=t.link,i=t.index,r=new Date,n=((0,c.getProp)(o,"domain.data.page")-1)*(0,c.getProp)(o,"domain.data.pageSize")+(1*i+1);l.PtagUtils.addPtag("138567.98.5",{skuid:this.properties.mini_skuId,index:n,itemid:(0,c.getProp)(o,"domain.data.skuInfo.skuId"),cid:(0,c.getProp)(o,"domain.data.skuInfo.category")[2],click_time:(0,c.dateFormat)("YYYY-mm-dd HH:MM:SS",r),broker_info:(0,c.getProp)(o,"domain.data.brokerInfo"),rec_broker:this.properties.mini_rec_broker,page:(0,c.getProp)(o,"domain.data.page"),source:(0,c.getProp)(o,"domain.data.source"),tpl:(0,c.getProp)(o,"domain.data.tpl"),shopid:(0,c.getProp)(o,"domain.data.shopInfo.shopId"),id:(0,c.getProp)(o,"domain.data.matId")}),console.log(" this.properties",this.properties),k.REPORT.click({item:o,index:i,rec_broker:this.properties.mini_rec_broker},{eid:P.INTOSHOP,eparam:{contentid:(0,c.getProp)(o,"domain.data.matId")}}),(0,h.goto)(a,{ptag:"138567.98.5"})},onShow:function(){},onReady:function(){},onGoDetail:function(e){var t=e.detail.sku;t||(t=e.detail.currentTarget.dataset.miniSku),(0,c.gotoUrl)(this,{url:"/pages/item/detail/detail",params:{sku:t,sourceType:"wx-miniProd",pageId:P.PAGE_ID,bbtf:1}})},onCloseSkuLayer:function(e,t){this._setLayer("sku",!1);var a={};t&&"skuLayer"==t.from?a=t:e&&(a=e.detail||e);var i=a,r=i.sku,n=i.num,s=i.choosedAddedServices,d=i.choosedPromo3cGift;s&&s.extServices&&this.setData({_addedServices:s,checkedServiceList:[].concat(o(s.ycServices),o(s.extServices),o(s.svcplus))}),d&&this.setData({promo3cGift:d}),n&&this.setData({goodsNum:n}),r&&this.data.skuId!=r&&this.setData({skuId:r})},onAddToCart:function(e,t){var o=this,a={},i=a=e.detail.currentTarget?e.detail.currentTarget.dataset:(0,c.getEventDataset)(e),p=i.clickMod,m=i.action,g=i.miniSku,h=i.domainData,f=i.itemData,v=i.itemIndex,b=this.data,_=b.skuId,x=b.goodsNum,I=void 0===x?1:x,y=b._addedServices,S=b.promo3cGift,E=h||{},D=E.property,C=void 0===D?{}:D,w=E.spattr,T=void 0===w?{}:w,Y=C.isECard,O=T.isXnzt;e.detail.currentTarget&&(0,c.getProp)(f,"domain.data.skuInfo.category")&&k.REPORT.click({item:f,index:v,rec_broker:this.properties.mini_rec_broker},{eid:P.SHOPCARTCLICK,eparam:{contentid:(0,c.getProp)(f,"domain.data.matId")}});var R=e&&e.detail||{},M=R.sku,L=R.num,j=R.choosedAddedServices,F=R.choosedPromo3cGift,H=R.eCard,A=R.xnzt;if(e.detail.currentTarget){var N=new Date;(0,c.getProp)(f,"domain.data.skuInfo.category")&&l.PtagUtils.addPtag("138567.98.3",{skuid:g||M,index:parseInt(parseInt(v)+1),cid:(0,c.getProp)(f,"domain.data.skuInfo.category")[2],click_time:(0,c.dateFormat)("YYYY-mm-dd HH:MM:SS",N),broker_info:(0,c.getProp)(f,"domain.data.brokerInfo"),rec_broker:this.properties.mini_rec_broker,page:(0,c.getProp)(f,"domain.data.page"),tpl:(0,c.getProp)(f,"domain.data.tpl")})}if(1==p)return this.selectComponent("#skuLayer").init(g,f),this._openSkuLayer("addToCart",-1,m),void this._setLayer("sku",!0);M&&(_=M,I=L||1,y=j,S=F,Y=H,O=A);var U=I||1;Y?d.checkPinStatus({loginText:"您当前登录的是临时账号，为了您的资产安全，购买礼品卡前请先登录京东账号",switchText:"您当前登录的是临时账号，为了您的资产安全，购买礼品卡前请先切换至您的京东账号",skuId:_,instance:this}).then(function(t){(0,u.addCardList)({pin:t.pin||"",skuId:_,num:U}).then(function(){r.show({icon:r.ICON.SUCCESS,content:"加入卡清单成功",page:o}),o._updateCartNum(null,!0),o.onCloseSkuLayer(null,e.detail)}).catch(function(e){console.error(e),o.us.report(o.us.OP_ITEM_ADD_CART,1,e),r.show({icon:r.ICON.ERROR,content:e&&e.code&&"加入卡清单失败("+e.code+")"||"加入卡清单失败",page:o})})}).catch(function(){r.show({icon:r.ICON.ERROR,content:"加入卡清单失败",page:o})}):n.addCart({buyNum:U,type:1==O?3:0,sku:g||_,str:S,services:y},this.data).then(function(a){"chooseShop"==t?s.default.JD.events.trigger("item.main.addShopCartRes",1):(o.triggerEvent("toastEvent"),o.onCloseSkuLayer(null,e.detail)),s.default.JD.events.trigger("cartrefresh")}).catch(function(a){console.log("error",a),"chooseShop"==t?s.default.JD.events.trigger("item.main.addShopCartRes"):(a&&"8969"==a.code?r.show({icon:r.ICON.ERROR,content:a.message||"添加购物车失败，请稍后再试"}):a&&"13"==a.code?console.log(a):r.show({icon:r.ICON.ERROR,content:"添加购物车失败，请稍后再试"}),o.onCloseSkuLayer(null,e.detail))})},onGotoBuy:function(e){var t=this,o={},i=o=e.detail.currentTarget?e.detail.currentTarget.dataset:(0,c.getEventDataset)(e),m=i.clickMod,g=i.action,h=i.miniSku,f=i.domainData,v=i.floorsData,b=i.itemData,_=i.itemIndex;this._setAfterDiscountData(v,(0,c.getProp)(f,"couponGuide"));var x=this.data,I=x.shopDetail,y=void 0===I?{}:I,S=x.afterDiscount,E=void 0===S?{}:S,D=this.data,C=D.skuId,w=D.goodsNum,T=void 0===w?1:w,Y=D._addedServices,O=D.promo3cGift,R=(f&&f.property||{}).isECard,M=E.canGetCoupons,L=void 0===M?[]:M,j=e.detail.sku;if(e.detail.currentTarget){var F=new Date;(0,c.getProp)(b,"domain.data.skuInfo.category")&&l.PtagUtils.addPtag("138567.98.4",{skuid:h||j,index:parseInt(parseInt(_)+1),cid:(0,c.getProp)(b,"domain.data.skuInfo.category")[2],click_time:(0,c.dateFormat)("YYYY-mm-dd HH:MM:SS",F),broker_info:(0,c.getProp)(b,"domain.data.brokerInfo"),rec_broker:this.properties.mini_rec_broker,page:(0,c.getProp)(b,"domain.data.page"),source:(0,c.getProp)(b,"domain.data.source"),tpl:(0,c.getProp)(b,"domain.data.tpl"),id:(0,c.getProp)(b,"domain.data.matId")})}if(e.detail.currentTarget&&(0,c.getProp)(b,"domain.data.skuInfo.category")&&k.REPORT.click({item:b,index:_,rec_broker:this.properties.mini_rec_broker},{eid:P.BUYCLICK,eparam:{contentid:(0,c.getProp)(b,"domain.data.matId")}}),1==m)return this.selectComponent("#skuLayer").init(h,b),this._openSkuLayer("gotoBuy",1,g),void this._setLayer("sku",!0);var H=y&&y.id,A=f||{},N=A.jxPingou,U=void 0===N?{}:N,B=A.property,G=void 0===B?{}:B,q=A.spattr,z=void 0===q?{}:q,V=U.maxSingleBuyNum,J=G.isPingou,K=G.isPingouShop,X=c.ENV.isPingouXcx&&K,W=z.isOverseaPurchase,$=z.isXnzt,Z=e.detail,Q=Z.num,ee=Z.choosedAddedServices,te=Z.choosedPromo3cGift,oe=Z.eCard,ae=Z.canGetCouponList,ie=Z.xnzt,re=Z.overseaPurchase,ne=Z.floors,se=Z.domain;j&&(C=j,T=Q||1,Y=ee,O=te,R=oe,L=ae,$=ie,W=re);var de=T||1,pe=function(){var o=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:[]).length>0;if(R){var i=p.getAddress().addressId;d.checkPinStatus({loginText:"您当前登录的是临时账号，为了您的资产安全，购买礼品卡前请先登录京东账号",switchText:"您当前登录的是临时账号，为了您的资产安全，购买礼品卡前请先切换至您的京东账号",skuId:C,instance:t}).then(function(){var e="https://wq.jd.com/pinbind/pintokenredirect?biz=ecard&url="+encodeURIComponent("https://giftcard.jd.com/giftcardpurchase/mIndex?skuNumInfo="+C+","+de+"&clientType=1&addressId="+i)+(X?"&pingouchannel=1":"");(0,c.gotoUrl)(t,{url:e})}).catch(function(e){r.show({icon:r.ICON.ERROR,content:e&&e.message})})}else if(H){var s={commlist:[C,H,de,C,"1,0,0"].join(","),bbtf:1};X&&(s.pingouchannel=1),(0,c.gotoUrl)(t,{url:"/pages/pay/index/index",params:s})}else{var m=n.getServicesCommList({skuId:h,buyNum:de},Y),u=a({sku:h||j,num:de,ptag:"138567.98.4",zp:O,type:1==$?3:0,sourcedata:h},m,{bbtf:1});W>0&&(u.category="global"),1==V&&(u.fixednum=1),X&&(u.pingouchannel=1),J&&(u.bizkey="pingou",u.bizval=0),o&&(u.messageKeyWithPay="storage.drawCouponParamsMiniDetail"),(0,c.gotoUrl)(t,{url:"/pages/pay/index/index",params:u})}t.onCloseSkuLayer(null,e.detail)},ce=this.simplifyCoupons2Detail(L,v||ne).filter(function(e){return!e.forbidBtn});if(!J&&ce.length)if(console.log("我要领券了"),(0,c.getProp)(se,"data.property.balanceWapAB")||(0,c.getProp)(f,"property.balanceWapAB")){var me=(0,c.getDrawCoupon)(ce);me.length>0?s.default.JD.cookie.set("drawCouponParamsMiniDetail",me):s.default.JD.cookie.remove("drawCouponParamsMiniDetail"),pe(me)}else(0,u.batchDrawCoupons)(ce,h||j).then(function(e){t._handleGuideCouponsDrawResult(e,pe)});else pe()},onLookLike:function(e){var t={},o=t=e.detail.currentTarget?e.detail.currentTarget.dataset:(0,c.getEventDataset)(e),a=o.miniSku,i=o.domainData,r=o.itemData,n=o.itemIndex,s=i||{},d=s.priceInfo,p=s.property,m=void 0===p?{}:p,u=(d||{}).jdPrice,g=a,h=e.detail.sku;h&&(g=h);var f=new Date;e.detail.currentTarget&&(0,c.getProp)(r,"domain.data.skuInfo.category")&&l.PtagUtils.addPtag("138567.98.12",{skuid:a||h,index:parseInt(n+1),cid:(0,c.getProp)(r,"domain.data.skuInfo.category")[2],click_time:(0,c.dateFormat)("YYYY-mm-dd HH:MM:SS",f),broker_info:(0,c.getProp)(r,"domain.data.brokerInfo"),rec_broker:this.properties.mini_rec_broker,page:(0,c.getProp)(r,"domain.data.page")});var k="https://wqs.jd.com/search/searchsimilar.shtml?sceneid=18&sku="+g+"&jp="+u;(m.isPingouShop||m.isPingou)&&(k="https://wqs.jd.com/wxsq_item_search/jxsimilar.html?sku="+g+"&scene="+(c.ENV.isPingouXcx?"1":"5")),(0,c.gotoUrl)(this,{url:k,params:{ptag:"138567.98.12"}})},onArrivalNotice:function(e){var t={},o=t=e.detail.currentTarget?e.detail.currentTarget.dataset:(0,c.getEventDataset)(e),a=o.miniSku,i=(o.domainData||{}).property,r=void 0===i?{}:i,n=a,s=e.detail.sku;s&&(n=s),(0,c.gotoUrl)(this,{url:"/pages/item_v2/subPackages/pages/arriveNotice/index",params:{sku:n,itemType:r.isPingou&&r.isPingouShop?"2":r.isPingou&&!r.isPingouShop?"1":""}}),this.onCloseSkuLayer(null,e.detail)},onPlusZxGouOpenPlus:function(e){var t={},o=t=e.detail.currentTarget?e.detail.currentTarget.dataset:(0,c.getEventDataset)(e),a=o.miniSku,i=o.itemData,r=o.itemIndex;if(e.detail.currentTarget&&(0,c.getProp)(i,"domain.data.skuInfo.category")){var n=new Date;l.PtagUtils.addPtag("138567.98.14",{skuid:a,index:parseInt(r+1),cid:(0,c.getProp)(i,"domain.data.skuInfo.category")[2],click_time:(0,c.dateFormat)("YYYY-mm-dd HH:MM:SS",n),broker_info:(0,c.getProp)(i,"domain.data.brokerInfo"),rec_broker:this.properties.mini_rec_broker,page:(0,c.getProp)(i,"domain.data.page"),tpl:(0,c.getProp)(i,"domain.data.tpl")})}(0,c.gotoUrl)(this,{url:"https://plus.m.jd.com/open/accountPage#/classic/",params:{ptag:"138567.98.14"}})},simplifyCoupons2Detail:function(e,t){var o=this;return e.map(function(e){return o._getCouponDetail(e.batchId,t)||e})},_getCouponDetail:function(e,t){var o=(0,c.getProp)(t,"fPromoComb")||{},a=((0,c.getProp)(o,"coupon")||{}).couponInfo;return(void 0===a?[]:a).find(function(t){return t.batchId==e})},_setAfterDiscountData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=(e.find(function(e){return"fPromoComb"===e.fId})||{}).fData||{},i=o.parallelPromotion&&o.parallelPromotion.activity&&o.parallelPromotion.activity[0]||{},r=o.coupon||{},n=o.promotion||{},s=o.guide||{},d=o.appOnly||{},p=d.duoDanFan||{},c=d.ext||{};p.title=d.title||"领红包";var u=a({},p,c);u.show=!!(u.title&&u.highLight&&u.txt);var g=r.couponInfo,l=void 0===g?[]:g,h=n.activity,f=void 0===h?[]:h,k=t||{},P=k.purchaseOnePrice,v=void 0===P?"":P,b=k.benefitDesc,_=void 0===b?"":b,x=k.canJoinCoupon,I=void 0===x?{}:x,y=k.canUseCoupon,S=void 0===y?{}:y,E=k.promotion,D=void 0===E?{}:E,C=(I.couponList||[]).map(function(e){return e.batchId}),w=(S.couponList||[]).map(function(e){return e.batchId+"_"+(e.couponId||"")}),T=(D.promotionList||[]).map(function(e){return e.promoId}),Y=[],O=[],R=[],M=[],L=[];(0,m.deepExtend)(l).forEach(function(e){e.jxSpecial=0,e.jSubsidy?e.jxSpecial=1:"limit_jxapp"===e.from?e.jxSpecial=2:"xinren618"===e.from?e.jxSpecial=3:1!==e.vipCard&&2!==e.vipCard||(e.jxSpecial=4),C.includes(e.batchId)&&e.applicability?R.push(e):w.includes(e.batchId+"_"+(e.couponId||""))&&!e.applicability?M.push(e):Y.push(e)}),(0,m.deepExtend)(f).forEach(function(e){T.includes(1*e.promoId)?L.push(e):O.push(e)}),this.setData({"discount.parallelPromotion":i,"discount.coupons":Y,"discount.tipPromotion":o.tipPromotion||{},"discount.couponTitle":r.title||"领券","discount.promotes":O,"discount.promoteTitle":n.title||"促销","discount.promoteInfo":n.desc||[],"discount.hasData":!!(i.tips||u.show||l.length||f.length),"discount.duodan":u,"discount.guideTitle":s.title||"优惠方案","discount.guideSummary":s.summary||"","discount.guidePrice":s.price||"","afterDiscount.price":v,"afterDiscount.prevText":_,"afterDiscount.canGetCoupons":R,"afterDiscount.canUseCoupons":M,"afterDiscount.canUsePromotes":L})},_updateAfterDiscountCouponsData:function(e){var t=this.data.afterDiscount,o=void 0===t?{}:t,a=(0,m.deepExtend)(o.canGetCoupons||[]),i=(0,m.deepExtend)(o.canUseCoupons||[]),r=[];e.sort(function(e,t){return t-e}).forEach(function(e){a[e]&&(a[e].applicability=!1,r.push(a[e].encryptedKey),i.unshift(a[e]),a.splice(e,1))}),this.setData({"afterDiscount.canGetCoupons":a,"afterDiscount.canUseCoupons":i}),s.default.JD.events.trigger("skuLayer.canGetCoupon.draw",{sku:this.data.skuId,couponkeys:r})},_updateCouponsData:function(e,o){if(this.data.discount&&this.data.discount.coupons){var a=this.data.discount.coupons.length;e<0||e>=a||this.setData(t({},"discount.coupons["+e+"].applicability",!!o))}},_handleGuideCouponsDrawResult:function(e,t){if(e){var o=0;e.successList.length?(o=1500,this.triggerEvent("toastCouponEvent"),this.$setTimeout(function(){t&&t()},o)):this.$setTimeout(function(){t&&t()},o)}else t&&t()},_openSkuLayer:function(e,t){var o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",a=t-0;this.setData({skuLayerData:{btnType:e,buyType:a,btnAction:o}})},_setLayer:function(e,o){o?this.setData(t({},"layer."+e+".show",!0)):this.setData(t({},"layer."+e+".show",!1))},videoIdChange:function(e){var t=e.detail.currentTarget.dataset,o=t.miniSku,a=t.itemData,i=t.itemIndex,r=t.videoId,n=new Date;l.PtagUtils.addPtag("138567.98.6",{skuid:this.properties.mini_skuId,index:parseInt(i+1),itemid:o,cid:(0,c.getProp)(a,"domain.data.skuInfo.category")[2],click_time:(0,c.dateFormat)("YYYY-mm-dd HH:MM:SS",n),broker_info:(0,c.getProp)(a,"domain.data.brokerInfo"),rec_broker:this.properties.mini_rec_broker,page:(0,c.getProp)(a,"domain.data.page"),tpl:(0,c.getProp)(a,"domain.data.tpl")}),this.triggerEvent("changeVideoId",r)},ptagExposuresInit:function(){var e=this;try{this._observer&&this._observer.disconnect(),this._observer=this.createIntersectionObserver({observeAll:!0}),this._observer.relativeToViewport({bottom:0}).observe(".wyw-cart",function(t){var o=t.dataset,a=o.item,i=o.index,r=e.properties.pageIndex*(0,c.getProp)(a,"domain.data.pageSize")+(1*i+1);if(!e.viewSimilarExpoFlag[r]&&(e.viewSimilarExpoFlag[r]=!0,console.log("加车按钮曝光了:",r,a),"look_like"==(0,c.getProp)(a,"domain.data.buttonInfo.main.action"))){var n=new Date,s={};s.skuid=(0,c.getProp)(a,"domain.data.skuInfo.skuId"),s.index=r,s.cid=(0,c.getProp)(a,"domain.data.skuInfo.category")[2],s.expo_time=(0,c.dateFormat)("YYYY-mm-dd HH:MM:SS",n),s.broker_info=(0,c.getProp)(a,"domain.data.brokerInfo"),s.rec_broker=e.properties.mini_rec_broker,s.page=(0,c.getProp)(a,"domain.data.page"),console.log(s),e.viewSimilarExpo.push(s),console.log("查看相似",e.viewSimilarExpo)}}),this._observer2&&this._observer2.disconnect(),this._observer2=this.createIntersectionObserver({observeAll:!0}),this._observer2.relativeToViewport({bottom:0}).observe(".wyw-buy",function(t){var o=t.dataset,a=o.item,i=o.index,r=e.properties.pageIndex*(0,c.getProp)(a,"domain.data.pageSize")+(1*i+1);if(!e.goBuyPlusExpoFlag[r]){if(e.goBuyPlusExpoFlag[r]=!0,console.log("立购按钮曝光了:",r,a),"look_like"==(0,c.getProp)(a,"domain.data.buttonInfo.second.action")){var n=new Date,s={};s.skuid=(0,c.getProp)(a,"domain.data.skuInfo.skuId"),s.index=r,s.cid=(0,c.getProp)(a,"domain.data.skuInfo.category")[2],s.expo_time=(0,c.dateFormat)("YYYY-mm-dd HH:MM:SS",n),s.broker_info=(0,c.getProp)(a,"domain.data.brokerInfo"),s.rec_broker=e.properties.mini_rec_broker,s.page=(0,c.getProp)(a,"domain.data.page"),s.tpl=(0,c.getProp)(a,"domain.data.tpl"),console.log(s),e.viewSimilarExpo.push(s),console.log("查看相似",e.viewSimilarExpo)}if("plus"==(0,c.getProp)(a,"domain.data.buttonInfo.second.action")){var d=new Date,p={};p.skuid=(0,c.getProp)(a,"domain.data.skuInfo.skuId"),p.index=r,p.cid=(0,c.getProp)(a,"domain.data.skuInfo.category")[2],p.expo_time=(0,c.dateFormat)("YYYY-mm-dd HH:MM:SS",d),p.broker_info=(0,c.getProp)(a,"domain.data.brokerInfo"),p.rec_broker=e.properties.mini_rec_broker,p.page=(0,c.getProp)(a,"domain.data.page"),p.source=(0,c.getProp)(a,"domain.data.source"),p.tpl=(0,c.getProp)(a,"domain.data.tpl"),p.id=(0,c.getProp)(a,"domain.data.matId"),e.goBuyPlusExpo.push(p),console.log("开通plus曝光",e.goBuyPlusExpo);var m=e.exposureParams({item:a,index:i,rec_broker:e.properties.mini_rec_broker},{button_name:1});x.push(m),console.log("开通plus",m,x)}}}),this._observer3&&this._observer3.disconnect(),this._observer3=this.createIntersectionObserver({thresholds:[.5],observeAll:!0}),this._observer3.relativeToViewport({bottom:0}).observe(".mini_floors",function(t){var o=t.dataset,a=o.item,i=o.index,r=e.properties.pageIndex*(0,c.getProp)(a,"domain.data.pageSize")+(1*i+1);if(!e.miniListExpoFlag[r]){e.miniListExpoFlag[r]=!0;var n=new Date,s={};s.skuid=(0,c.getProp)(a,"domain.data.skuInfo.skuId"),s.index=r,s.cid=(0,c.getProp)(a,"domain.data.skuInfo.category")[2],s.expo_time=(0,c.dateFormat)("YYYY-mm-dd HH:MM:SS",n),s.broker_info=(0,c.getProp)(a,"domain.data.brokerInfo"),s.rec_broker=e.properties.mini_rec_broker,s.page=(0,c.getProp)(a,"domain.data.page"),s.source=(0,c.getProp)(a,"domain.data.source"),s.tpl=(0,c.getProp)(a,"domain.data.tpl"),s.id=(0,c.getProp)(a,"domain.data.matId"),s.shopid=(0,c.getProp)(a,"domain.data.shopInfo.shopId"),e.miniListExpo.push(s);var d=a&&a.floors[0]&&a.floors[0].fData&&a.floors[0].fData.masterVideo&&a.floors[0].fData.masterVideo.videoId||"",p=(0,c.getProp)(a,"domain.data.shopInfo.shopId"),m=9048==(0,c.getProp)(a,"domain.data.tpl")?p:d,u=e.exposureParams({item:a,index:i,rec_broker:e.properties.mini_rec_broker},{contentid:(0,c.getProp)(a,"domain.data.matId"),shopid:(0,c.getProp)(a,"domain.data.shopInfo.shopId"),titleid:m});b.push(u)}t.intersectionRatio>=.5&&e.goodExpouse()}),this._observer4&&this._observer4.disconnect(),this._observer4=this.createIntersectionObserver({observeAll:!0}),this._observer4.relativeToViewport({bottom:0}).observe(".mini_video",function(t){var o=t.dataset,a=o.item,i=o.index,r=e.properties.pageIndex*(0,c.getProp)(a,"domain.data.pageSize")+(1*i+1);if(!e.videoExpoFlag[r]){e.videoExpoFlag[r]=!0,console.log("444444",r,a);var n=new Date,s={};s.skuid=e.properties.mini_skuId,s.index=r,s.itemid=(0,c.getProp)(a,"domain.data.skuInfo.skuId"),s.cid=(0,c.getProp)(a,"domain.data.skuInfo.category")[2],s.expo_time=(0,c.dateFormat)("YYYY-mm-dd HH:MM:SS",n),s.broker_info=(0,c.getProp)(a,"domain.data.brokerInfo"),s.rec_broker=e.properties.mini_rec_broker,s.page=(0,c.getProp)(a,"domain.data.page"),s.tpl=(0,c.getProp)(a,"domain.data.tpl"),e.videoExpo.push(s);var d=e.exposureParams({item:a,index:i,rec_broker:e.properties.mini_rec_broker},{contentid:(0,c.getProp)(a,"domain.data.matId"),shopid:(0,c.getProp)(a,"domain.data.shopInfo.shopId")});_.push(d),console.log("主图视频",d,_)}}),this._observer5&&this._observer5.disconnect(),this._observer5=this.createIntersectionObserver({observeAll:!0}),this._observer5.relativeToViewport({bottom:0}).observe(".goods_comment",function(t){var o=t.dataset,a=o.item,i=o.index,r=e.properties.pageIndex*(0,c.getProp)(a,"domain.data.pageSize")+(1*i+1);if(!e.commentExpoFlag[r]){e.commentExpoFlag[r]=!0;var n=new Date,s={};s.skuid=e.properties.mini_skuId,s.index=r,s.itemid=(0,c.getProp)(a,"domain.data.skuInfo.skuId"),s.cid=(0,c.getProp)(a,"domain.data.skuInfo.category")[2],s.expo_time=(0,c.dateFormat)("YYYY-mm-dd HH:MM:SS",n),s.broker_info=(0,c.getProp)(a,"domain.data.brokerInfo"),s.rec_broker=e.properties.mini_rec_broker,s.page=(0,c.getProp)(a,"domain.data.page"),s.tpl=(0,c.getProp)(a,"domain.data.tpl"),e.commentExpo.push(s),console.log("评价曝光数据",e.commentExpo);var d="",p=(a.domain&&a.domain.data).productComments;p.hotCommentTagStatistics[0]&&p.hotCommentTagStatistics[0].count>=5?d=1:p.productCommentSummary&&p.productCommentSummary.GoodRateShow>=80?d=2:p.productCommentSummary&&p.productCommentSummary.CommentCount>=10&&(d=3);var m=e.exposureParams({item:a,index:i,rec_broker:e.properties.mini_rec_broker},{content_type:d});I.push(m),console.log("评价数据",m,I)}}),this._observer6&&this._observer6.disconnect(),this._observer6=this.createIntersectionObserver({observeAll:!0}),this._observer6.relativeToViewport({bottom:0}).observe(".ask_doctor1",function(t){var o=t.dataset,a=o.item,i=o.index,r=e.exposureParams({item:a,index:i,rec_broker:e.properties.mini_rec_broker});0==y.length?y.push(r):y.some(function(e){return e.skuid==r.skuid})||y.push(r),console.log("问医生曝光数据",y)})}catch(e){console.log(e)}},ptagExposures:function(){console.log("rd埋点上报"),this.viewSimilarExpo&&this.viewSimilarExpo.length>0&&(g.ReportManager.addPtagExposure("138567.98.11",{mboxExpo:JSON.stringify(this.viewSimilarExpo)}),this.viewSimilarExpo=[]),this.goBuyPlusExpo&&this.goBuyPlusExpo.length>0&&(g.ReportManager.addPtagExposure("138567.98.13",{mboxExpo:JSON.stringify(this.goBuyPlusExpo)}),this.goBuyPlusExpo=[]),this.videoExpo&&this.videoExpo.length>0&&(g.ReportManager.addPtagExposure("138567.98.7",{mboxExpo:JSON.stringify(this.videoExpo)}),this.videoExpo=[]),this.commentExpo&&this.commentExpo.length>0&&(g.ReportManager.addPtagExposure("138567.98.8",{mboxExpo:JSON.stringify(this.commentExpo)}),this.commentExpo=[])},baseDetail:function(e,t){var o=e.domain.data.skuInfo||{},a=o.skuId,i=o.skuName,r=(e.domain.data.priceInfo||{}).jdPrice,n="";"fMainImage"==e.floors[0].fId&&(n=e.floors[0].fData.wareImage[0].big);var s={sku:a,name:i,price:r,cover:n,ptag:t,sourceType:"wx-miniProd",pageId:P.PAGE_ID,bbtf:1};(0,h.goto)("/pages/item/detail/detail",s),console.log("跳转商详参数",s)},goDetail:(0,f.throttle)(function(e){var t=e.currentTarget.dataset,o=t.item,a=t.index,i=new Date,r=((0,c.getProp)(o,"domain.data.page")-1)*(0,c.getProp)(o,"domain.data.pageSize")+(1*a+1);l.PtagUtils.addPtag("138567.98.2",{skuid:this.properties.mini_skuId,index:r,itemid:(0,c.getProp)(o,"domain.data.skuInfo.skuId"),cid:(0,c.getProp)(o,"domain.data.skuInfo.category")[2],click_time:(0,c.dateFormat)("YYYY-mm-dd HH:MM:SS",i),broker_info:(0,c.getProp)(o,"domain.data.brokerInfo"),rec_broker:this.properties.mini_rec_broker,page:(0,c.getProp)(o,"domain.data.page"),source:(0,c.getProp)(o,"domain.data.source"),tpl:(0,c.getProp)(o,"domain.data.tpl"),id:(0,c.getProp)(o,"domain.data.matId")}),this.baseDetail(o,"138567.98.2"),k.REPORT.click({item:o,index:a,rec_broker:this.properties.mini_rec_broker},{eid:P.DETAILCLICK,eparam:{contentid:(0,c.getProp)(o,"domain.data.matId")}})},300),commentBtn:function(e){var t=e.currentTarget.dataset,o=t.item,a=t.index,i=new Date,r=((0,c.getProp)(o,"domain.data.page")-1)*(0,c.getProp)(o,"domain.data.pageSize")+(1*a+1);l.PtagUtils.addPtag("138567.98.9",{skuid:this.properties.mini_skuId,index:r,itemid:(0,c.getProp)(o,"domain.data.skuInfo.skuId"),cid:(0,c.getProp)(o,"domain.data.skuInfo.category")[2],click_time:(0,c.dateFormat)("YYYY-mm-dd HH:MM:SS",i),broker_info:(0,c.getProp)(o,"domain.data.brokerInfo"),rec_broker:this.properties.mini_rec_broker,page:(0,c.getProp)(o,"domain.data.page"),source:(0,c.getProp)(o,"domain.data.source"),tpl:(0,c.getProp)(o,"domain.data.tpl"),id:(0,c.getProp)(o,"domain.data.matId")}),this.baseDetail(o,"138567.98.9");var n="",s=(o.domain&&o.domain.data).productComments;s.hotCommentTagStatistics[0]&&s.hotCommentTagStatistics[0].count>=5?n=1:s.productCommentSummary&&s.productCommentSummary.GoodRateShow>=80?n=2:s.productCommentSummary&&s.productCommentSummary.CommentCount>=10&&(n=3),k.REPORT.click({item:o,index:a,rec_broker:this.properties.mini_rec_broker},{eid:P.COMMENTCLICK,eparam:{contentid:(0,c.getProp)(o,"domain.data.matId"),content_type:n}})},scollImage:function(e){var t=e.currentTarget.dataset,o=t.item,a=t.index,i=new Date,r=((0,c.getProp)(o,"domain.data.page")-1)*(0,c.getProp)(o,"domain.data.pageSize")+(1*a+1);l.PtagUtils.addPtag("138567.98.16",{index:r,skuid:(0,c.getProp)(o,"domain.data.skuInfo.skuId"),cid:(0,c.getProp)(o,"domain.data.skuInfo.category")[2],click_time:(0,c.dateFormat)("YYYY-mm-dd HH:MM:SS",i),broker_info:(0,c.getProp)(o,"domain.data.brokerInfo"),rec_broker:this.properties.mini_rec_broker,page:(0,c.getProp)(o,"domain.data.page"),source:(0,c.getProp)(o,"domain.data.source"),tpl:(0,c.getProp)(o,"domain.data.tpl"),id:(0,c.getProp)(o,"domain.data.matId")}),k.REPORT.click({item:o,index:a,rec_broker:this.properties.mini_rec_broker},{eid:P.PICTURECLICK,eparam:{contentid:(0,c.getProp)(o,"domain.data.matId")}})},exposureParams:function(e,t){var o=e.item,a=e.index,i=e.rec_broker,r="";return r={skuid:(0,c.getProp)(o,"domain.data.skuInfo.skuId"),index:(0,v.formatIndex)(o,a),cid3:(0,c.getProp)(o,"domain.data.skuInfo.category")[2],broker_info:(0,c.getProp)(o,"domain.data.brokerInfo"),rec_broker:i,page:(0,c.getProp)(o,"domain.data.page"),source:(0,c.getProp)(o,"domain.data.source"),card_type:(0,c.getProp)(o,"domain.data.tpl")},Object.assign(r,t),r},clearExposure:function(){b=[],_=[],x=[],I=[],y=[]},exposureMethod:function(){_&&_.length&&k.REPORT.exposure({eid:P.VIEDOEXPO,eparam:_}),x&&x.length&&k.REPORT.exposure({eid:P.BUTTONEXPO,eparam:x}),I&&I.length&&k.REPORT.exposure({eid:P.COMMENTEXPO,eparam:I}),y&&y.length&&k.REPORT.exposure({eid:P.ASKDOCTOR,eparam:y})},goodExpouse:function(){b&&b.length&&k.REPORT.exposure({eid:P.HOMEEXPO,eparam:b[b.length-1]})},storeGoodExpouse:function(){this.selectComponent&&this.selectComponent("#store-goods")&&(this.selectComponent("#store-goods").exposurePoint(),this.selectComponent("#store-goods").clearPoint())}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/mini-list/mini-list.js'});require("pages/mini/components/mini-list/mini-list.js");$gwx28_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_10 || [];
function gz$gwx28_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'price '],[[2,'&&'],[[2,'==='],[[7],[3,'tpl']],[1,9048]],[1,'price-section']]])
Z([[12],[[7],[3,'isBadPrice']],[[5],[[6],[[7],[3,'priceInfo']],[3,'jdPrice']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'tpl']],[1,9041]],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']]],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']]],[[2,'||'],[[2,'=='],[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'price_hide']],[1,'1']],[[2,'=='],[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'presale_price_hide']],[1,'1']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'tpl']],[1,9041]],[[6],[[7],[3,'property']],[3,'isPt']]],[[6],[[7],[3,'priceInfo']],[3,'pricePt']]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'tpl']],[1,9041]],[[6],[[7],[3,'couponGuide']],[3,'purchaseOnePrice']]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'property']],[3,'isPt']]],[[2,'!'],[[6],[[7],[3,'priceInfo']],[3,'pricePt']]]]])
Z([3,'price_main'])
Z([[6],[[7],[3,'property']],[3,'bB']])
Z([[6],[[12],[[7],[3,'price']],[[5],[[6],[[7],[3,'couponGuide']],[3,'purchaseOnePrice']]]],[3,'defaultDecimal']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'couponGuide']],[3,'purchaseOnePrice']]],[[2,'==='],[[7],[3,'tpl']],[1,9041]]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'property']],[3,'isPt']]],[[2,'!'],[[6],[[7],[3,'priceInfo']],[3,'pricePt']]]]])
Z([[2,'&&'],[[6],[[7],[3,'priceInfo']],[3,'subPrice']],[[6],[[7],[3,'priceInfo']],[3,'priceIcon']]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_10=true;
var x=['./pages/mini/components/price/price.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_10_1()
var o8C=_n('view')
_rz(z,o8C,'class',0,e,s,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,1,e,s,gg)){c9C.wxVkey=1
}
else if(_oz(z,2,e,s,gg)){c9C.wxVkey=2
}
else{c9C.wxVkey=3
var o0C=_v()
_(c9C,o0C)
if(_oz(z,3,e,s,gg)){o0C.wxVkey=1
}
var lAD=_v()
_(c9C,lAD)
if(_oz(z,4,e,s,gg)){lAD.wxVkey=1
var aBD=_n('view')
_rz(z,aBD,'class',5,e,s,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,6,e,s,gg)){tCD.wxVkey=1
var eDD=_v()
_(tCD,eDD)
if(_oz(z,7,e,s,gg)){eDD.wxVkey=1
}
eDD.wxXCkey=1
}
else{tCD.wxVkey=2
}
tCD.wxXCkey=1
_(lAD,aBD)
}
else if(_oz(z,8,e,s,gg)){lAD.wxVkey=2
var bED=_v()
_(lAD,bED)
if(_oz(z,9,e,s,gg)){bED.wxVkey=1
}
bED.wxXCkey=1
}
o0C.wxXCkey=1
lAD.wxXCkey=1
}
c9C.wxXCkey=1
_(r,o8C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/price/price.wxml'] = [$gwx28_XC_10, './pages/mini/components/price/price.wxml'];else __wxAppCode__['pages/mini/components/price/price.wxml'] = $gwx28_XC_10( './pages/mini/components/price/price.wxml' );
	;__wxRoute = "pages/mini/components/price/price";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/price/price.js";define("pages/mini/components/price/price.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component.js").JDComponent)({properties:{priceLabel:{type:String,value:""},priceInfo:{type:Object,value:{}},couponGuide:{type:Object,value:{}},tpl:Number,property:{type:Object,value:{}},jdInfo:{type:Object,value:{}}},ready:function(){console.log("价格数据",this.properties)}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/price/price.js'});require("pages/mini/components/price/price.js");$gwx28_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_11 || [];
function gz$gwx28_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_11=true;
var x=['./pages/mini/components/product-card/product-card.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_11_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/product-card/product-card.wxml'] = [$gwx28_XC_11, './pages/mini/components/product-card/product-card.wxml'];else __wxAppCode__['pages/mini/components/product-card/product-card.wxml'] = $gwx28_XC_11( './pages/mini/components/product-card/product-card.wxml' );
	;__wxRoute = "pages/mini/components/product-card/product-card";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/product-card/product-card.js";define("pages/mini/components/product-card/product-card.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component.js").JDComponent)({properties:{productData:{type:Object,value:{}},item:{type:Object,value:{}},index:{type:Number,value:""},picWidth:{type:String,value:"210rpx"},picHeight:{type:String,value:"210rpx"},tpl:{type:Number,value:""}},data:{defaultImg:"https://img11.360buyimg.com/jdphoto/s200x164_jfs/t15445/293/1935232823/3508/1cbf2bb8/5a65899bN06385d8b.png"},ready:function(){console.log("店铺楼层产品数据",this.properties.productData,this.properties.picWidth)},methods:{goProductShop:function(){var t=this.properties,e=t.index,i=t.tpl,p=t.productData;console.log("ndex, tpl, productData ",e,i,p),9041==i?this.triggerEvent("clickGood",{productData:p,index:e}):9048==i&&this.triggerEvent("clickShop",{productData:p})},imageError:function(){this.setData({"productData.img":this.data.defaultImg})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/product-card/product-card.js'});require("pages/mini/components/product-card/product-card.js");$gwx28_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_12 || [];
function gz$gwx28_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'shop-floor'])
Z([[2,'&&'],[[6],[[7],[3,'newFloors']],[3,'fShopInfo']],[[6],[[6],[[7],[3,'newFloors']],[3,'fShopInfo']],[3,'fData']]])
Z([[6],[[6],[[6],[[7],[3,'newFloors']],[3,'fShopInfo']],[3,'fData']],[3,'shopInfo']])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[7],[3,'mini_rec_broker']])
Z(z[2])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'newFloors']],[3,'fMainImage']],[[6],[[6],[[7],[3,'newFloors']],[3,'fMainImage']],[3,'fData']]],[[6],[[6],[[6],[[7],[3,'newFloors']],[3,'fMainImage']],[3,'fData']],[3,'wareImage']]])
Z([3,'shop-main'])
Z([[6],[[6],[[6],[[6],[[7],[3,'newFloors']],[3,'fMainImage']],[3,'fData']],[3,'wareImage']],[1,0]])
Z([[6],[[7],[3,'newFloors']],[3,'prices']])
Z([3,'shop-prices'])
Z([[6],[[6],[[7],[3,'newFloors']],[3,'prices']],[3,'price']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'priceInfo']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'couponGuide']])
Z(z[13])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'priceLabel']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'tpl']])
Z([[6],[[6],[[7],[3,'newFloors']],[3,'prices']],[3,'coupon']])
Z([[6],[[6],[[6],[[7],[3,'newFloors']],[3,'prices']],[3,'coupon']],[3,'fData']])
Z(z[19])
Z(z[17])
Z([[6],[[7],[3,'newFloors']],[3,'fSecondarySkuInfo']])
Z([[6],[[6],[[7],[3,'newFloors']],[3,'fSecondarySkuInfo']],[3,'fData']])
Z([3,'idx'])
Z([3,'item2'])
Z([[6],[[6],[[6],[[7],[3,'newFloors']],[3,'fSecondarySkuInfo']],[3,'fData']],[3,'secondarySkuInfo']])
Z([3,'index2'])
Z([3,'goDetail'])
Z([3,'clickShop'])
Z([3,'shop-product-card'])
Z(z[3])
Z(z[4])
Z([[7],[3,'item2']])
Z([[7],[3,'tpl']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_12=true;
var x=['./pages/mini/components/shop-floor/shop-floor.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_12_1()
var oHD=_n('view')
_rz(z,oHD,'class',0,e,s,gg)
var fID=_v()
_(oHD,fID)
if(_oz(z,1,e,s,gg)){fID.wxVkey=1
var oLD=_v()
_(fID,oLD)
if(_oz(z,2,e,s,gg)){oLD.wxVkey=1
var cMD=_mz(z,'shop-header',['index',3,'item',1,'mini_rec_broker',2,'shopInfo',3],[],e,s,gg)
_(oLD,cMD)
}
oLD.wxXCkey=1
oLD.wxXCkey=3
}
var cJD=_v()
_(oHD,cJD)
if(_oz(z,7,e,s,gg)){cJD.wxVkey=1
var oND=_n('view')
_rz(z,oND,'class',8,e,s,gg)
var lOD=_v()
_(oND,lOD)
if(_oz(z,9,e,s,gg)){lOD.wxVkey=1
}
var aPD=_v()
_(oND,aPD)
if(_oz(z,10,e,s,gg)){aPD.wxVkey=1
var tQD=_n('view')
_rz(z,tQD,'class',11,e,s,gg)
var eRD=_v()
_(tQD,eRD)
if(_oz(z,12,e,s,gg)){eRD.wxVkey=1
var oTD=_v()
_(eRD,oTD)
if(_oz(z,13,e,s,gg)){oTD.wxVkey=1
var xUD=_mz(z,'price',['couponGuide',14,'priceInfo',1,'priceLabel',2,'tpl',3],[],e,s,gg)
_(oTD,xUD)
}
oTD.wxXCkey=1
oTD.wxXCkey=3
}
var bSD=_v()
_(tQD,bSD)
if(_oz(z,18,e,s,gg)){bSD.wxVkey=1
var oVD=_v()
_(bSD,oVD)
if(_oz(z,19,e,s,gg)){oVD.wxVkey=1
var fWD=_mz(z,'coupon',['floorData',20,'tpl',1],[],e,s,gg)
_(oVD,fWD)
}
oVD.wxXCkey=1
oVD.wxXCkey=3
}
eRD.wxXCkey=1
eRD.wxXCkey=3
bSD.wxXCkey=1
bSD.wxXCkey=3
_(aPD,tQD)
}
lOD.wxXCkey=1
aPD.wxXCkey=1
aPD.wxXCkey=3
_(cJD,oND)
}
var hKD=_v()
_(oHD,hKD)
if(_oz(z,22,e,s,gg)){hKD.wxVkey=1
var cXD=_v()
_(hKD,cXD)
if(_oz(z,23,e,s,gg)){cXD.wxVkey=1
var hYD=_v()
_(cXD,hYD)
var oZD=function(o2D,c1D,l3D,gg){
var t5D=_mz(z,'product-card',['bind:clickShop',29,'class',1,'index',2,'item',3,'productData',4,'tpl',5],[],o2D,c1D,gg)
_(l3D,t5D)
return l3D
}
hYD.wxXCkey=4
_2z(z,26,oZD,e,s,gg,hYD,'item2','idx','index2')
}
cXD.wxXCkey=1
cXD.wxXCkey=3
}
fID.wxXCkey=1
fID.wxXCkey=3
cJD.wxXCkey=1
cJD.wxXCkey=3
hKD.wxXCkey=1
hKD.wxXCkey=3
_(r,oHD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/shop-floor/shop-floor.wxml'] = [$gwx28_XC_12, './pages/mini/components/shop-floor/shop-floor.wxml'];else __wxAppCode__['pages/mini/components/shop-floor/shop-floor.wxml'] = $gwx28_XC_12( './pages/mini/components/shop-floor/shop-floor.wxml' );
	;__wxRoute = "pages/mini/components/shop-floor/shop-floor";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/shop-floor/shop-floor.js";define("pages/mini/components/shop-floor/shop-floor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/component.js"),o=require("../../../../common/navigator.js"),t=require("../../../../api/Ptag/Ptag_utils"),a=require("../../common/js/util/util.js"),r=require("../../common/js/util/report"),i=require("../../common/js/base/report-const");new e.JDComponent({properties:{mini_rec_broker:String,item:{type:Object,value:{floors:[]}},index:{type:Number,value:0},tpl:{type:Number,value:""}},data:{defaultImg:"https://img11.360buyimg.com/jdphoto/s200x164_jfs/t15445/293/1935232823/3508/1cbf2bb8/5a65899bN06385d8b.png",newFloors:{fShopInfo:{}}},observers:{item:function(e){var o=e.floors.reduce(function(e,o){return e[o.fId]=o,e},{});o.prices={price:o.fJdPrice,coupon:o.fPromoComb},this.setData({newFloors:o}),console.log("attadch observers",this.newFloors,this.data)}},methods:{goShop:function(e){var d=e.currentTarget.dataset,p=d.item,n=d.link,s=d.index,m=new Date,g=((0,a.getProp)(p,"domain.data.page")-1)*(0,a.getProp)(p,"domain.data.pageSize")+(1*s+1);t.PtagUtils.addPtag("138567.98.17",{skuid:this.properties.mini_skuId,index:g,itemid:(0,a.getProp)(p,"domain.data.skuInfo.skuId"),cid:(0,a.getProp)(p,"domain.data.skuInfo.category")[2],click_time:(0,a.dateFormat)("YYYY-mm-dd HH:MM:SS",m),broker_info:(0,a.getProp)(p,"domain.data.brokerInfo"),rec_broker:this.properties.mini_rec_broker,page:(0,a.getProp)(p,"domain.data.page"),source:(0,a.getProp)(p,"domain.data.source"),tpl:(0,a.getProp)(p,"domain.data.tpl"),shopid:(0,a.getProp)(p,"domain.data.shopInfo.shopId"),id:(0,a.getProp)(p,"domain.data.matId")}),(0,o.goto)(n,{ptag:"138567.98.17"}),r.REPORT.click({item:p,index:s,rec_broker:this.properties.mini_rec_broker},{eid:i.SHOPCLICK,eparam:{shopid:(0,a.getProp)(p,"domain.data.shopInfo.shopId")}})},imageError:function(){this.setData({"newFloors.fMainImage.fData.wareImage[0].big":this.data.defaultImg})},clickShop:function(e){var d=this.properties,p=d.item,n=d.index,s=e.detail.productData,m=new Date,g=((0,a.getProp)(p,"domain.data.page")-1)*(0,a.getProp)(p,"domain.data.pageSize")+(1*n+1);t.PtagUtils.addPtag("138567.98.17",{skuid:s.skuId,index:g,itemid:(0,a.getProp)(p,"domain.data.skuInfo.skuId"),cid:(0,a.getProp)(p,"domain.data.skuInfo.category")[2],click_time:(0,a.dateFormat)("YYYY-mm-dd HH:MM:SS",m),broker_info:(0,a.getProp)(p,"domain.data.brokerInfo"),rec_broker:this.properties.mini_rec_broker,page:(0,a.getProp)(p,"domain.data.page"),source:(0,a.getProp)(p,"domain.data.source"),tpl:(0,a.getProp)(p,"domain.data.tpl"),id:(0,a.getProp)(p,"domain.data.matId"),shopid:(0,a.getProp)(p,"domain.data.shopInfo.shopId")}),(0,o.goto)(s.jump,{ptag:"138567.98.17"}),r.REPORT.click({item:p,index:n,rec_broker:this.properties.mini_rec_broker},{eid:i.SHOPCLICK,eparam:{shopid:(0,a.getProp)(p,"domain.data.shopInfo.shopId")}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/shop-floor/shop-floor.js'});require("pages/mini/components/shop-floor/shop-floor.js");$gwx28_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_13 || [];
function gz$gwx28_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'shopInfo']],[3,'isOfficial']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_13=true;
var x=['./pages/mini/components/shop-header/shop-header.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_13_1()
var b7D=_v()
_(r,b7D)
if(_oz(z,0,e,s,gg)){b7D.wxVkey=1
}
b7D.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/shop-header/shop-header.wxml'] = [$gwx28_XC_13, './pages/mini/components/shop-header/shop-header.wxml'];else __wxAppCode__['pages/mini/components/shop-header/shop-header.wxml'] = $gwx28_XC_13( './pages/mini/components/shop-header/shop-header.wxml' );
	;__wxRoute = "pages/mini/components/shop-header/shop-header";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/shop-header/shop-header.js";define("pages/mini/components/shop-header/shop-header.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/component.js"),t=require("../../../../common/navigator.js"),o=require("../../../../api/Ptag/Ptag_utils"),a=require("../../common/js/util/util.js");new e.JDComponent({properties:{mini_rec_broker:String,item:{type:Object,value:{}},index:{type:Number,value:""},shopInfo:{type:Object,value:{}}},data:{},ready:function(){},methods:{goShop:function(){var e=this.data,i=e.item,r=e.index,d=new Date,p=((0,a.getProp)(i,"domain.data.page")-1)*(0,a.getProp)(i,"domain.data.pageSize")+(1*r+1);o.PtagUtils.addPtag("138567.98.5",{skuid:this.properties.mini_skuId,index:p,itemid:(0,a.getProp)(i,"domain.data.skuInfo.skuId"),cid:(0,a.getProp)(i,"domain.data.skuInfo.category")[2],click_time:(0,a.dateFormat)("YYYY-mm-dd HH:MM:SS",d),broker_info:(0,a.getProp)(i,"domain.data.brokerInfo"),rec_broker:this.properties.mini_rec_broker,page:(0,a.getProp)(i,"domain.data.page"),source:(0,a.getProp)(i,"domain.data.source"),tpl:(0,a.getProp)(i,"domain.data.tpl"),id:(0,a.getProp)(i,"domain.data.matId"),shopid:this.properties.shopInfo.shopId}),(0,t.goto)(this.properties.shopInfo.shopUrl,{ptag:"138567.98.5"})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/shop-header/shop-header.js'});require("pages/mini/components/shop-header/shop-header.js");$gwx28_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_14 || [];
function gz$gwx28_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goDetail'])
Z([3,'short-videolist'])
Z([[7],[3,'index']])
Z([[7],[3,'floorsItem']])
Z([[6],[[6],[[6],[[6],[[7],[3,'newFloors']],[3,'fMainImage']],[3,'fData']],[3,'masterVideo']],[3,'jump']])
Z([3,'mini_floors'])
Z([[6],[[7],[3,'newFloors']],[3,'fMainImage']])
Z([3,'videoIdChange'])
Z([3,'gotoUrl'])
Z([3,'scollImage'])
Z([[2,'?:'],[[6],[[6],[[6],[[7],[3,'newFloors']],[3,'fMainImage']],[3,'fData']],[3,'masterVideo']],[1,'mini_video'],[1,'']])
Z(z[2])
Z(z[3])
Z([[7],[3,'mainData']])
Z(z[3])
Z(z[2])
Z([[6],[[6],[[6],[[7],[3,'newFloors']],[3,'fMainImage']],[3,'fData']],[3,'masterVideo']])
Z([[7],[3,'mini_rec_broker']])
Z([[6],[[6],[[6],[[7],[3,'domain']],[3,'data']],[3,'skuInfo']],[3,'skuId']])
Z([[7],[3,'mini_skuId']])
Z([[7],[3,'page']])
Z([[7],[3,'showVideoId']])
Z([[6],[[6],[[6],[[6],[[7],[3,'newFloors']],[3,'fMainImage']],[3,'fData']],[3,'masterVideo']],[3,'videoId']])
Z([[6],[[6],[[6],[[7],[3,'newFloors']],[3,'fMainImage']],[3,'fData']],[3,'wareImage']])
Z([3,'skuMain'])
Z([[6],[[7],[3,'newFloors']],[3,'fName']])
Z([[6],[[6],[[7],[3,'newFloors']],[3,'fName']],[3,'fData']])
Z([3,'title_more'])
Z([[6],[[6],[[7],[3,'domain']],[3,'data']],[3,'tpl']])
Z([3,'short_bottom'])
Z([[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'newFloors']],[3,'fJdPrice']],[3,'fId']],[[7],[3,'domain']]],[[6],[[7],[3,'domain']],[3,'data']]])
Z([[6],[[6],[[7],[3,'domain']],[3,'data']],[3,'priceInfo']])
Z([[6],[[6],[[7],[3,'domain']],[3,'data']],[3,'priceLabel']])
Z(z[28])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_14=true;
var x=['./pages/mini/components/short-video/short-video.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_14_1()
var x9D=_mz(z,'view',['catchtap',0,'class',1,'data-index',1,'data-item',2,'data-jump',3],[],e,s,gg)
var o0D=_n('view')
_rz(z,o0D,'class',5,e,s,gg)
var fAE=_v()
_(o0D,fAE)
if(_oz(z,6,e,s,gg)){fAE.wxVkey=1
var cBE=_mz(z,'focus-slide',['bind:changeVideoId',7,'bind:goDetail',1,'bind:scollImage',2,'class',3,'data-index',4,'data-item',5,'data-main-data',6,'itemData',7,'itemIndex',8,'masterVideo',9,'miniRecBroker',10,'miniSku',11,'miniSkuId',12,'page',13,'showVideoId',14,'videoId',15,'wareImages',16],[],e,s,gg)
_(fAE,cBE)
}
var hCE=_n('view')
_rz(z,hCE,'class',24,e,s,gg)
var oDE=_v()
_(hCE,oDE)
if(_oz(z,25,e,s,gg)){oDE.wxVkey=1
var cEE=_mz(z,'title',['floorData',26,'title_more',1,'tpl',2],[],e,s,gg)
_(oDE,cEE)
}
var oFE=_n('view')
_rz(z,oFE,'class',29,e,s,gg)
var lGE=_v()
_(oFE,lGE)
if(_oz(z,30,e,s,gg)){lGE.wxVkey=1
var aHE=_mz(z,'price',['priceInfo',31,'priceLabel',1,'tpl',2],[],e,s,gg)
_(lGE,aHE)
}
var tIE=_n('slot')
_(oFE,tIE)
lGE.wxXCkey=1
lGE.wxXCkey=3
_(hCE,oFE)
oDE.wxXCkey=1
oDE.wxXCkey=3
_(o0D,hCE)
fAE.wxXCkey=1
fAE.wxXCkey=3
_(x9D,o0D)
_(r,x9D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/short-video/short-video.wxml'] = [$gwx28_XC_14, './pages/mini/components/short-video/short-video.wxml'];else __wxAppCode__['pages/mini/components/short-video/short-video.wxml'] = $gwx28_XC_14( './pages/mini/components/short-video/short-video.wxml' );
	;__wxRoute = "pages/mini/components/short-video/short-video";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/short-video/short-video.js";define("pages/mini/components/short-video/short-video.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/component.js"),a=require("../../../../api/Ptag/Ptag_utils"),t=require("../../common/js/util/util.js"),i=require("../../../../common/utils.js"),o=require("../../../../common/navigator.js"),r=require("../../common/js/util/report"),d=require("../../common/js/base/report-const");new e.JDComponent({properties:{mini_skuId:String,mini_rec_broker:String,showVideoId:String,floorsItem:Object,index:Number},data:{domain:{},defaultImg:"https://img11.360buyimg.com/jdphoto/s200x164_jfs/t15445/293/1935232823/3508/1cbf2bb8/5a65899bN06385d8b.png"},attached:function(){var e={};this.properties.floorsItem.floors.forEach(function(a){e[a.fId]=a}),e.fMainImage.fData&&e.fMainImage.fData.wareImage&&e.fMainImage.fData.wareImage[0]&&this.setData({skuImg:e.fMainImage.fData.wareImage[0].big||this.data.defaultImg}),this.setData({newFloors:e,domain:this.properties.floorsItem.domain||{}})},methods:{scollImage:function(e){var i=e.currentTarget.dataset,o=i.item,n=i.index,m=new Date,s=((0,t.getProp)(o,"domain.data.page")-1)*(0,t.getProp)(o,"domain.data.pageSize")+(1*n+1);a.PtagUtils.addPtag("138567.98.16",{index:s,skuid:(0,t.getProp)(o,"domain.data.skuInfo.skuId"),cid:(0,t.getProp)(o,"domain.data.skuInfo.category")[2],click_time:(0,t.dateFormat)("YYYY-mm-dd HH:MM:SS",m),broker_info:(0,t.getProp)(o,"domain.data.brokerInfo"),rec_broker:this.properties.mini_rec_broker,page:(0,t.getProp)(o,"domain.data.page")}),r.REPORT.click({item:o,index:n,rec_broker:this.properties.mini_rec_broker},{eid:d.PICTURECLICK,eparam:{contentid:(0,t.getProp)(o,"domain.data.matId")}})},videoIdChange:function(e){this.triggerEvent("changeVideoId",e.detail)},imageError:function(){this.setData({skuImg:this.data.defaultImg})},baseDetail:function(e,a){var t=e.domain.data.skuInfo||{},i=t.skuId,r=t.skuName,n=(e.domain.data.priceInfo||{}).jdPrice,m="";"fMainImage"==e.floors[0].fId&&(m=e.floors[0].fData.wareImage[0].big);var s={sku:i,name:r,price:n,cover:m,ptag:a,sourceType:"wx-miniProd",pageId:d.PAGE_ID,bbtf:1};(0,o.goto)("/pages/item/detail/detail",s),console.log("跳转商详参数",s)},goDetail:(0,i.throttle)(function(e){var i=e.currentTarget.dataset,o=i.item,n=i.index,m=new Date,s=((0,t.getProp)(o,"domain.data.page")-1)*(0,t.getProp)(o,"domain.data.pageSize")+(1*n+1);a.PtagUtils.addPtag("138567.98.2",{skuid:this.properties.mini_skuId,index:s,itemid:(0,t.getProp)(o,"domain.data.skuInfo.skuId"),cid:(0,t.getProp)(o,"domain.data.skuInfo.category")[2],click_time:(0,t.dateFormat)("YYYY-mm-dd HH:MM:SS",m),broker_info:(0,t.getProp)(o,"domain.data.brokerInfo"),rec_broker:this.properties.mini_rec_broker,page:(0,t.getProp)(o,"domain.data.page"),source:(0,t.getProp)(o,"domain.data.source"),tpl:(0,t.getProp)(o,"domain.data.tpl"),id:(0,t.getProp)(o,"domain.data.matId")}),this.baseDetail(o,"138567.98.2"),r.REPORT.click({item:o,index:n,rec_broker:this.properties.mini_rec_broker},{eid:d.DETAILCLICK,eparam:{contentid:(0,t.getProp)(o,"domain.data.matId")}})},300),gotoUrl:(0,i.throttle)(function(e){var a=((this.data.newFloors.fMainImage.fData||{}).masterVideo||{}).jump;9050===this.properties.floorsItem.domain.data.tpl&&a?(0,o.goto)(a):this.goDetail(e)},300)}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/short-video/short-video.js'});require("pages/mini/components/short-video/short-video.js");$gwx28_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_15 || [];
function gz$gwx28_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'sku-services_wrap '],[[7],[3,'skinStyle']]])
Z([[7],[3,'loading']])
Z([[2,'>'],[[6],[[6],[[7],[3,'addedService']],[3,'originFac']],[3,'length']],[1,0]])
Z([3,'groupIndex'])
Z([3,'group'])
Z([[6],[[7],[3,'addedService']],[3,'originFac']])
Z([3,'title'])
Z([[6],[[7],[3,'group']],[3,'subService']])
Z([3,'sku'])
Z([3,'onCheck'])
Z([a,[3,'services_group_list_item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'checked']],[1,'checked'],[1,'']]])
Z([[7],[3,'groupIndex']])
Z([[6],[[7],[3,'item']],[3,'sku']])
Z([3,'originFac'])
Z([[6],[[7],[3,'item']],[3,'iconText']])
Z([[6],[[7],[3,'item']],[3,'text2']])
Z([[2,'>'],[[6],[[6],[[7],[3,'addedService']],[3,'baozhang']],[3,'length']],[1,0]])
Z(z[3])
Z(z[4])
Z([[6],[[7],[3,'addedService']],[3,'baozhang']])
Z(z[6])
Z([3,'services_group common_module_header'])
Z([[2,'&&'],[[6],[[7],[3,'group']],[3,'linkDesc']],[[6],[[7],[3,'group']],[3,'linkUrl']]])
Z(z[7])
Z(z[8])
Z(z[9])
Z([a,z[10][1],z[10][2]])
Z(z[11])
Z(z[12])
Z([3,'baozhang'])
Z(z[14])
Z(z[15])
Z([[2,'>'],[[6],[[6],[[7],[3,'addedService']],[3,'svcplus']],[3,'length']],[1,0]])
Z(z[3])
Z(z[4])
Z([[6],[[7],[3,'addedService']],[3,'svcplus']])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z([a,z[10][1],z[10][2]])
Z(z[11])
Z(z[12])
Z([3,'svcplus'])
Z([3,'service_header'])
Z([[6],[[7],[3,'item']],[3,'isFavor']])
Z(z[14])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_15=true;
var x=['./pages/mini/components/sku-layer/sku-added-service/sku-added-service.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_15_1()
var bKE=_n('view')
_rz(z,bKE,'class',0,e,s,gg)
var oLE=_v()
_(bKE,oLE)
if(_oz(z,1,e,s,gg)){oLE.wxVkey=1
}
var xME=_v()
_(bKE,xME)
if(_oz(z,2,e,s,gg)){xME.wxVkey=1
var cPE=_v()
_(xME,cPE)
var hQE=function(cSE,oRE,oTE,gg){
var aVE=_v()
_(oTE,aVE)
var tWE=function(bYE,eXE,oZE,gg){
var o2E=_mz(z,'view',['bind:tap',9,'class',1,'data-gindex',2,'data-sku',3,'data-type',4],[],bYE,eXE,gg)
var f3E=_v()
_(o2E,f3E)
if(_oz(z,14,bYE,eXE,gg)){f3E.wxVkey=1
}
var c4E=_v()
_(o2E,c4E)
if(_oz(z,15,bYE,eXE,gg)){c4E.wxVkey=1
}
f3E.wxXCkey=1
c4E.wxXCkey=1
_(oZE,o2E)
return oZE
}
aVE.wxXCkey=2
_2z(z,7,tWE,cSE,oRE,gg,aVE,'item','index','sku')
return oTE
}
cPE.wxXCkey=2
_2z(z,5,hQE,e,s,gg,cPE,'group','groupIndex','title')
}
var oNE=_v()
_(bKE,oNE)
if(_oz(z,16,e,s,gg)){oNE.wxVkey=1
var h5E=_v()
_(oNE,h5E)
var o6E=function(o8E,c7E,l9E,gg){
var tAF=_n('view')
_rz(z,tAF,'class',21,o8E,c7E,gg)
var eBF=_v()
_(tAF,eBF)
if(_oz(z,22,o8E,c7E,gg)){eBF.wxVkey=1
}
var bCF=_v()
_(tAF,bCF)
var oDF=function(oFF,xEF,fGF,gg){
var hIF=_mz(z,'view',['bind:tap',25,'class',1,'data-gindex',2,'data-sku',3,'data-type',4],[],oFF,xEF,gg)
var oJF=_v()
_(hIF,oJF)
if(_oz(z,30,oFF,xEF,gg)){oJF.wxVkey=1
}
var cKF=_v()
_(hIF,cKF)
if(_oz(z,31,oFF,xEF,gg)){cKF.wxVkey=1
}
oJF.wxXCkey=1
cKF.wxXCkey=1
_(fGF,hIF)
return fGF
}
bCF.wxXCkey=2
_2z(z,23,oDF,o8E,c7E,gg,bCF,'item','index','sku')
eBF.wxXCkey=1
_(l9E,tAF)
return l9E
}
h5E.wxXCkey=2
_2z(z,19,o6E,e,s,gg,h5E,'group','groupIndex','title')
}
var fOE=_v()
_(bKE,fOE)
if(_oz(z,32,e,s,gg)){fOE.wxVkey=1
var oLF=_v()
_(fOE,oLF)
var lMF=function(tOF,aNF,ePF,gg){
var oRF=_v()
_(ePF,oRF)
var xSF=function(fUF,oTF,cVF,gg){
var oXF=_mz(z,'view',['bind:tap',39,'class',1,'data-gindex',2,'data-sku',3,'data-type',4],[],fUF,oTF,gg)
var oZF=_n('view')
_rz(z,oZF,'class',44,fUF,oTF,gg)
var l1F=_v()
_(oZF,l1F)
if(_oz(z,45,fUF,oTF,gg)){l1F.wxVkey=1
}
var a2F=_v()
_(oZF,a2F)
if(_oz(z,46,fUF,oTF,gg)){a2F.wxVkey=1
}
l1F.wxXCkey=1
a2F.wxXCkey=1
_(oXF,oZF)
var cYF=_v()
_(oXF,cYF)
if(_oz(z,47,fUF,oTF,gg)){cYF.wxVkey=1
}
cYF.wxXCkey=1
_(cVF,oXF)
return cVF
}
oRF.wxXCkey=2
_2z(z,37,xSF,tOF,aNF,gg,oRF,'item','index','sku')
return ePF
}
oLF.wxXCkey=2
_2z(z,35,lMF,e,s,gg,oLF,'group','groupIndex','title')
}
oLE.wxXCkey=1
xME.wxXCkey=1
oNE.wxXCkey=1
fOE.wxXCkey=1
_(r,bKE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/sku-layer/sku-added-service/sku-added-service.wxml'] = [$gwx28_XC_15, './pages/mini/components/sku-layer/sku-added-service/sku-added-service.wxml'];else __wxAppCode__['pages/mini/components/sku-layer/sku-added-service/sku-added-service.wxml'] = $gwx28_XC_15( './pages/mini/components/sku-layer/sku-added-service/sku-added-service.wxml' );
	;__wxRoute = "pages/mini/components/sku-layer/sku-added-service/sku-added-service";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/sku-layer/sku-added-service/sku-added-service.js";define("pages/mini/components/sku-layer/sku-added-service/sku-added-service.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),c=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../common/wxcontext.js")),i=require("../../../common/js/util/util.js");new e.JDComponent({properties:{skinStyle:String,skuId:String,addedService:Object,initAddedServices:{type:Object,observer:function(e,c){e&&(this._initService(e),console.log("initAddedServices777",e))}}},behaviors:[],data:{checkedIdMap:{originFac:[],baozhang:[],svcplus:[]}},ready:function(){var e=this;c.default.JD.events.listen("item.adderss.switch",function(){e._deleteAllChecked()})},methods:{onCheck:function(e){var c=this,i=e.currentTarget.dataset,s=i.sku,n=i.type,t=i.gindex,r=this.data,a=r.checkedIdMap,d=r.addedService;if(a[n]){if(a[n].includes(s))this._deleteCheckedId(a[n],s);else{var o=d[n]||[];(o[t]&&o[t].subService||[]).forEach(function(e){a[n].includes(e.sku)&&c._deleteCheckedId(a[n],e.sku)}),a[n].push(s)}this.triggerEvent("onUpdateAddedServices",{choosedAddedServices:this._organizeServices(d,a)}),this.setData({checkedIdMap:a})}},onGotoServiceIntroduce:function(e){var c=this.data,s=c.skuId,n=c.checkedIdMap,t=void 0===n?{}:n,r=c.addedService,a=void 0===r?{}:r,d=e.currentTarget.dataset,o=d.gindex,u=d.linkUrl,h=[];a&&a.baozhang&&a.baozhang[o]&&a.baozhang[o].subService&&a.baozhang[o].subService.forEach(function(e){h.push(e&&e.sku)});var v=t.baozhang&&h.filter(function(e){if(t.baozhang.includes(e))return e})[0]||h[0];(0,i.gotoUrl)(this,{url:u+"?mainSkuId="+s+"&bindSkuId="+v})},_deleteCheckedId:function(e,c){e.forEach(function(i,s){i===c&&e.splice(s,1)})},_deleteAllChecked:function(){var e=this;this.setData({"checkedIdMap.originFac":[],"checkedIdMap.baozhang":[],"checkedIdMap.svcplus":[]},function(){var c=e.data,i=c.addedService,s=c.checkedIdMap;e.triggerEvent("onUpdateAddedServices",{choosedAddedServices:e._organizeServices(i,s)})})},_organizeServices:function(e,c){var i={ycServices:[],extServices:[],svcplus:[]};return e.originFac&&e.originFac.forEach(function(e){e.subService&&e.subService.forEach(function(e){c.originFac.includes(e.sku)&&i.ycServices.push(e)})}),e.baozhang&&e.baozhang.forEach(function(e){e.subService&&e.subService.forEach(function(e){c.baozhang.includes(e.sku)&&i.extServices.push(e)})}),e.svcplus&&e.svcplus.forEach(function(e){e.subService&&e.subService.forEach(function(e){c.svcplus.includes(e.sku)&&i.svcplus.push(e)})}),i.jdServices=i.svcplus,i},_initService:function(e){var c={ycServices:"originFac",extServices:"baozhang",jdServices:"svcplus",svcplus:"svcplus"},i={originFac:[],baozhang:[],svcplus:[]};Object.keys(e).forEach(function(s){var n=c[s];e[s]&&e[s].length>0&&e[s].forEach(function(e){i[n].includes(e.id)||i[n].push(e.id)})}),this.setData({checkedIdMap:i})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/sku-layer/sku-added-service/sku-added-service.js'});require("pages/mini/components/sku-layer/sku-added-service/sku-added-service.js");$gwx28_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_16 || [];
function gz$gwx28_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showTaroSkuLayer']])
Z([[7],[3,'layerProps']])
Z([3,'afterDiscount'])
Z([[6],[[7],[3,'afterDiscount']],[3,'price']])
Z([3,'jdDoublePrice'])
Z([[7],[3,'mainPrice']])
Z([[7],[3,'mainDesc']])
Z([[7],[3,'subPrice']])
Z([[7],[3,'subDesc']])
Z([3,'noscroll'])
Z([3,'sku-layer popup_layer'])
Z([3,'onCloseSkuLayer'])
Z([a,[3,'popup__mask '],[[2,'?:'],[[7],[3,'isShowPopup']],[1,'popup__mask--show'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isShowPopupAnim']],[1,'popup__mask--anim'],[1,'']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'containerHeight']]],[[7],[3,'isLoading']]])
Z([a,[3,'popup__main radius_top '],[[2,'?:'],[[7],[3,'isShowPopup']],[1,'show'],[1,'']]])
Z([[2,'?:'],[[7],[3,'containerHeight']],[[2,'+'],[1,'height: '],[[7],[3,'containerHeight']]],[1,'']])
Z([[7],[3,'containerHeight']])
Z([3,'sku-layer__header-info'])
Z([[2,'&&'],[[6],[[7],[3,'property']],[3,'isPingou']],[[2,'!='],[[6],[[7],[3,'othersData']],[3,'buyType']],[1,1]]])
Z([[6],[[6],[[7],[3,'jxPingou']],[3,'pgBanner']],[3,'layerTag']])
Z([a,[3,'sku-layer__header-price price-area pingou '],[[7],[3,'headerClass']]])
Z([[6],[[7],[3,'jxSpecPrice']],[3,'newerPrice']])
Z([[6],[[7],[3,'layerRender']],[3,'pretext']])
Z([[6],[[7],[3,'jxPingou']],[3,'pgPrice']])
Z([[7],[3,'hasSetData']])
Z([[2,'!=='],[[6],[[7],[3,'couponGuide']],[3,'showInLayer']],[1,false]])
Z([[9],[[8],'afterDiscount',[[7],[3,'afterDiscount']]],[[8],'priceLabel',[[7],[3,'priceLabel']]]])
Z(z[2])
Z([[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'layerTag']])
Z([a,[3,'sku-layer__header-price '],z[20][2],[3,' price-area jd-area '],[[2,'?:'],[[7],[3,'skinStyle']],[1,'pingou'],[1,'']],z[12][3],[[2,'?:'],[[6],[[7],[3,'afterDiscount']],[3,'price']],[1,'with_after_discount_price'],[1,'']]])
Z([[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'price_origin']])
Z([[2,'=='],[[6],[[7],[3,'othersData']],[3,'btnType']],[1,'subscribe']])
Z([[2,'=='],[[6],[[7],[3,'othersData']],[3,'btnType']],[1,'buy']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'isPingouXcx',[[7],[3,'isPingouXcx']]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'mainLabel',[1,'预约价：']]],[[8],'mainPrice',[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'price_presell']]]],[[8],'subLabel',[1,'京东价：']]],[[8],'subPrice',[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'price_origin']]]])
Z(z[4])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'price_hide']],[1,1]])
Z([[2,'||'],[[2,'=='],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'bannerType']],[1,3]],[[2,'=='],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'bannerType']],[1,18]]])
Z([[2,'=='],[[6],[[7],[3,'othersData']],[3,'btnType']],[1,'addToCart']])
Z([[7],[3,'isPingouXcx']])
Z([[9],[[9],[[9],[[8],'isPingouXcx',[[7],[3,'isPingouXcx']]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'mainLabel',[1,'现货价']]],[[8],'mainPrice',[[6],[[7],[3,'priceInfo']],[3,'jdPrice']]]])
Z(z[4])
Z(z[38])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'isPingouXcx',[[7],[3,'isPingouXcx']]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'mainLabel',[1,'预售价：']]],[[8],'mainPrice',[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'yushou_price']]]],[[8],'subLabel',[1,'定金：']]],[[8],'subPrice',[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'yushou_earnest']]]],[[8],'subDesc',[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'yushou_earnest_desc']]]])
Z(z[4])
Z([[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'yushou_earnest']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'type',[1,'justify']],[[8],'isPingouXcx',[[7],[3,'isPingouXcx']]]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'mainLabel',[1,'定金']]],[[8],'mainPrice',[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'yushou_earnest']]]],[[8],'mainDesc',[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'yushou_earnest_desc']]]],[[8],'subLabel',[1,'预售价']]],[[8],'subPrice',[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'yushou_price']]]])
Z(z[4])
Z([[9],[[9],[[9],[[8],'isPingouXcx',[[7],[3,'isPingouXcx']]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'mainLabel',[1,'预售价']]],[[8],'mainPrice',[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'yushou_price']]]])
Z(z[4])
Z([[2,'&&'],[[6],[[7],[3,'property']],[3,'isPingou']],[[2,'!'],[[12],[[7],[3,'isBadPrice']],[[5],[[6],[[7],[3,'jxPingou']],[3,'singlePrice']]]]]])
Z([3,'price_main'])
Z([3,'price_main-content adaption_color_red'])
Z(z[21])
Z([[2,'&&'],[[7],[3,'hasSetData']],[[12],[[7],[3,'isBadPrice']],[[5],[[6],[[7],[3,'priceInfo']],[3,'jdPrice']]]]])
Z([[2,'||'],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'layerPriceDesc']],[[6],[[6],[[7],[3,'jxPingou']],[3,'pgBanner']],[3,'layerPriceDesc']]])
Z(z[25])
Z(z[26])
Z(z[2])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'!'],[[7],[3,'isPingouXcx']]],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'jxSpecPrice']],[3,'newerPrice']]],[[2,'!'],[[6],[[7],[3,'afterDiscount']],[3,'price']]]]],[[6],[[7],[3,'priceInfo']],[3,'priceIcon']]],[[2,'!'],[[12],[[7],[3,'isBadPrice']],[[5],[[6],[[7],[3,'priceInfo']],[3,'subPrice']]]]]],[[2,'>'],[[2,'-'],[[6],[[7],[3,'priceInfo']],[3,'jdPrice']],[[6],[[7],[3,'priceInfo']],[3,'subPrice']]],[1,0]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isPingouXcx']]],[[2,'!'],[[12],[[7],[3,'isBadPrice']],[[5],[[6],[[7],[3,'priceInfo']],[3,'linePrice']]]]]],[[2,'>'],[[2,'-'],[[6],[[7],[3,'priceInfo']],[3,'linePrice']],[[6],[[7],[3,'priceInfo']],[3,'jdPrice']]],[1,0]]]])
Z([[2,'&&'],[[7],[3,'baitiaoFfk']],[[6],[[7],[3,'baitiaoFfk']],[3,'doc']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'property']],[3,'isPingou']]],[[2,'!'],[[7],[3,'isPingouXcx']]]])
Z([3,'common_padding_left common_padding_right'])
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[6],[[6],[[6],[[7],[3,'jxPingou']],[3,'pgBanner']],[3,'layerTxt']],[3,'length']],[1,0]],[[2,'!='],[[6],[[7],[3,'othersData']],[3,'buyType']],[1,1]]],[[2,'!='],[[6],[[7],[3,'othersData']],[3,'buyType']],[[2,'-'],[1,1]]]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hideSkuSwitch']]],[[2,'&&'],[[6],[[7],[3,'colorSizeInfo']],[3,'colorSize']],[[6],[[6],[[7],[3,'colorSizeInfo']],[3,'colorSize']],[3,'length']]]])
Z([3,'sku-layer__panel'])
Z([3,'index'])
Z([3,'skuProp'])
Z([[6],[[7],[3,'colorSizeInfo']],[3,'colorSize']])
Z([3,'name'])
Z([[2,'>='],[[6],[[6],[[7],[3,'skuProp']],[3,'buttons']],[3,'length']],[1,1]])
Z([3,'idx'])
Z([[6],[[7],[3,'skuProp']],[3,'buttons']])
Z(z[70])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'carSkuLocShop']],[3,'show']])
Z([[6],[[7],[3,'carSkuLocShop']],[3,'serviceList']])
Z(z[65])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'carSkuLocShop']],[3,'forceSetUp']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,1]]])
Z([[2,'=='],[[6],[[7],[3,'carSkuLocShop']],[3,'locShopSetupStatus']],[1,'1']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isSuit']]],[[6],[[6],[[7],[3,'promo3cGift']],[3,'pool']],[3,'length']]])
Z([3,'onGotoGiftList'])
Z([3,'gift-pool__list'])
Z([[2,'=='],[[6],[[7],[3,'promo3cGift']],[3,'type']],[1,1]])
Z(z[70])
Z([[6],[[6],[[6],[[7],[3,'promo3cGift']],[3,'pool']],[1,0]],[3,'selectedArr']])
Z([[2,'<'],[[7],[3,'idx']],[1,4]])
Z([3,'gift-pool__images'])
Z(z[70])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'num']],[1,1]])
Z([[2,'=='],[[7],[3,'idx']],[1,4]])
Z([[2,'>'],[[6],[[6],[[7],[3,'promo3cGift']],[3,'pool']],[3,'length']],[1,4]])
Z([[2,'!'],[[7],[3,'isCart']]])
Z([[7],[3,'isLoading']])
Z([3,'c2m'])
Z([[2,'&&'],[[7],[3,'addedService']],[[6],[[7],[3,'addedService']],[3,'tip']]])
Z([[7],[3,'addedService']])
Z([3,'onUpdateAddedServices'])
Z([[7],[3,'initAddedServices']])
Z([[7],[3,'skinStyle']])
Z([[6],[[7],[3,'skuInfo']],[3,'skuId']])
Z([[2,'&&'],[[6],[[7],[3,'buttonInfo']],[3,'tips']],[[2,'||'],[[2,'!'],[[6],[[7],[3,'property']],[3,'isPingou']]],[[2,'!='],[[6],[[7],[3,'othersData']],[3,'buyType']],[1,1]]]])
Z([[2,'&&'],[[6],[[7],[3,'info']],[3,'canBuy']],[[6],[[7],[3,'afterDiscount']],[3,'price']]])
Z([[2,'=='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'tips']],[3,'type']],[1,1]])
Z([[2,'||'],[[2,'=='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'tips']],[3,'type']],[1,3]],[[2,'=='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'tips']],[3,'type']],[1,7]]])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'othersData']],[3,'buyType']],[1,3]],[[7],[3,'showJoinTuan']]])
Z([3,'onHandle'])
Z([a,[3,'sku-layer__tips pintuan '],[[2,'?:'],[[2,'=='],[[7],[3,'xintuan']],[1,3]],[1,'new'],[1,'']]])
Z([3,'joinTuan'])
Z([[6],[[7],[3,'tuanInfo']],[3,'activeId']])
Z([3,'1'])
Z([[2,'?:'],[[2,'=='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'tips']],[3,'type']],[1,9]],[1,'onHandleKlDownload'],[1,'onJoinTuan']])
Z([[6],[[7],[3,'tuanInfo']],[3,'tuanOwnerUrl']])
Z([[6],[[7],[3,'tuanInfo']],[3,'tuanOwnerNickname']])
Z([[6],[[7],[3,'tuanInfo']],[3,'tuanId']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isTuanOfFriend']]],[[2,'!='],[[7],[3,'xintuan']],[1,3]]])
Z([[2,'=='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'tips']],[3,'type']],[1,8]])
Z([[2,'=='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'tips']],[3,'type']],[1,12]])
Z(z[105])
Z([3,'sku-layer__tips guide'])
Z([3,'onJump'])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'tips']],[3,'link']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'tips']],[3,'linkDesc']])
Z(z[16])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'othersData']],[3,'buyType']],[1,0]],[[2,'=='],[[6],[[7],[3,'othersData']],[3,'buyType']],[1,'']]])
Z([3,'sku-layer__btn'])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'addCart']],[3,'show']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'show']])
Z(z[105])
Z([a,[3,'btn common_btn adaption_bg_grad_yellow '],[[2,'?:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'available']],[1,''],[1,'disabled']]])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'action']])
Z([[2,'!'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'available']]])
Z([[12],[[7],[3,'actionType']],[[5],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'action']]]])
Z([[7],[3,'jumpUrl']])
Z([a,[3,'background-image:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'bgColor']],[3,';color:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'textColor']],[3,';']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'info']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'show']])
Z(z[105])
Z([a,[3,'btn common_btn adaption_bg_grad_red '],[[12],[[7],[3,'setBtnWidth']],[[5],[[7],[3,'buttonInfo']]]],z[12][3],[[2,'?:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'available']],[1,''],[1,'disabled']]])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'action']])
Z([[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'action']],[1,'friend_tuan']],[[7],[3,'isTuanOfFriend']]],[[6],[[7],[3,'tuanInfo']],[3,'activeId']],[1,'']])
Z([[2,'!'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'available']]])
Z([[12],[[7],[3,'actionType']],[[5],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'action']]]])
Z([[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'action']],[1,'friend_tuan']],[[7],[3,'isTuanOfFriend']]],[[6],[[7],[3,'tuanInfo']],[3,'tuanOwnerUrl']],[1,'']])
Z(z[132])
Z([[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'action']],[1,'friend_tuan']],[[7],[3,'isTuanOfFriend']]],[[6],[[7],[3,'tuanInfo']],[3,'tuanOwnerNickname']],[1,'']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'toast']])
Z([[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'action']],[1,'friend_tuan']],[[7],[3,'isTuanOfFriend']]],[[6],[[7],[3,'tuanInfo']],[3,'tuanId']],[1,'']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'link']])
Z([a,z[133][1],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'bgColor']],z[133][3],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'textColor']],z[133][5]])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'info']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_16=true;
var x=['./pages/mini/components/sku-layer/sku-layer.wxml','../../../../common/toast/toast.wxml'];d_[x[0]]={}
d_[x[0]]["afterDiscount"]=function(e,s,r,gg){
var z=gz$gwx28_XC_16_1()
var b=x[0]+':afterDiscount'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mini/components/sku-layer/sku-layer.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,3,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["jdDoublePrice"]=function(e,s,r,gg){
var z=gz$gwx28_XC_16_1()
var b=x[0]+':jdDoublePrice'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mini/components/sku-layer/sku-layer.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,5,e,s,gg)){oB.wxVkey=1
var oD=_v()
_(oB,oD)
if(_oz(z,6,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,7,e,s,gg)){xC.wxVkey=1
var fE=_v()
_(xC,fE)
if(_oz(z,8,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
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
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_16_1()
var e4F=_v()
_(r,e4F)
if(_oz(z,0,e,s,gg)){e4F.wxVkey=1
var b5F=_n('taro-sku-layer')
_rz(z,b5F,'props',1,e,s,gg)
_(e4F,b5F)
}
else{e4F.wxVkey=2
var o6F=e_[x[0]].i
var x7F=_mz(z,'view',['catchtouchmove',9,'class',1],[],e,s,gg)
var o8F=_mz(z,'view',['bindtap',11,'class',1],[],e,s,gg)
var f9F=_v()
_(o8F,f9F)
if(_oz(z,13,e,s,gg)){f9F.wxVkey=1
}
f9F.wxXCkey=1
_(x7F,o8F)
var c0F=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var hAG=_v()
_(c0F,hAG)
if(_oz(z,16,e,s,gg)){hAG.wxVkey=1
var oDG=_n('view')
_rz(z,oDG,'class',17,e,s,gg)
var lEG=_v()
_(oDG,lEG)
if(_oz(z,18,e,s,gg)){lEG.wxVkey=1
var eHG=_v()
_(lEG,eHG)
if(_oz(z,19,e,s,gg)){eHG.wxVkey=1
}
var bIG=_n('view')
_rz(z,bIG,'class',20,e,s,gg)
var oJG=_v()
_(bIG,oJG)
if(_oz(z,21,e,s,gg)){oJG.wxVkey=1
}
else{oJG.wxVkey=2
var oLG=_v()
_(oJG,oLG)
if(_oz(z,22,e,s,gg)){oLG.wxVkey=1
}
var fMG=_v()
_(oJG,fMG)
if(_oz(z,23,e,s,gg)){fMG.wxVkey=1
}
else{fMG.wxVkey=2
var cNG=_v()
_(fMG,cNG)
if(_oz(z,24,e,s,gg)){cNG.wxVkey=1
}
cNG.wxXCkey=1
}
oLG.wxXCkey=1
fMG.wxXCkey=1
}
var xKG=_v()
_(bIG,xKG)
if(_oz(z,25,e,s,gg)){xKG.wxVkey=1
var hOG=_v()
_(xKG,hOG)
var oPG=_oz(z,27,e,s,gg)
var cQG=_gd(x[0],oPG,e_,d_)
if(cQG){
var oRG=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
hOG.wxXCkey=3
cQG(oRG,oRG,hOG,gg)
gg.f=cur_globalf
}
else _w(oPG,x[0],77,46)
}
oJG.wxXCkey=1
xKG.wxXCkey=1
_(lEG,bIG)
eHG.wxXCkey=1
}
else{lEG.wxVkey=2
var lSG=_v()
_(lEG,lSG)
if(_oz(z,28,e,s,gg)){lSG.wxVkey=1
}
var aTG=_n('view')
_rz(z,aTG,'class',29,e,s,gg)
var tUG=_v()
_(aTG,tUG)
if(_oz(z,30,e,s,gg)){tUG.wxVkey=1
var eVG=_n('view')
var bWG=_v()
_(eVG,bWG)
if(_oz(z,31,e,s,gg)){bWG.wxVkey=1
}
else if(_oz(z,32,e,s,gg)){bWG.wxVkey=2
}
else{bWG.wxVkey=3
var oXG=_v()
_(bWG,oXG)
var xYG=_oz(z,34,e,s,gg)
var oZG=_gd(x[0],xYG,e_,d_)
if(oZG){
var f1G=_1z(z,33,e,s,gg) || {}
var cur_globalf=gg.f
oXG.wxXCkey=3
oZG(f1G,f1G,oXG,gg)
gg.f=cur_globalf
}
else _w(xYG,x[0],109,50)
}
bWG.wxXCkey=1
_(tUG,eVG)
}
else if(_oz(z,35,e,s,gg)){tUG.wxVkey=2
}
else if(_oz(z,36,e,s,gg)){tUG.wxVkey=3
var c2G=_n('view')
var h3G=_v()
_(c2G,h3G)
if(_oz(z,37,e,s,gg)){h3G.wxVkey=1
var o4G=_v()
_(h3G,o4G)
if(_oz(z,38,e,s,gg)){o4G.wxVkey=1
}
else{o4G.wxVkey=2
var c5G=_v()
_(o4G,c5G)
var o6G=_oz(z,40,e,s,gg)
var l7G=_gd(x[0],o6G,e_,d_)
if(l7G){
var a8G=_1z(z,39,e,s,gg) || {}
var cur_globalf=gg.f
c5G.wxXCkey=3
l7G(a8G,a8G,c5G,gg)
gg.f=cur_globalf
}
else _w(o6G,x[0],125,54)
}
o4G.wxXCkey=1
}
else{h3G.wxVkey=2
var t9G=_v()
_(h3G,t9G)
if(_oz(z,41,e,s,gg)){t9G.wxVkey=1
var e0G=_v()
_(t9G,e0G)
var bAH=_oz(z,43,e,s,gg)
var oBH=_gd(x[0],bAH,e_,d_)
if(oBH){
var xCH=_1z(z,42,e,s,gg) || {}
var cur_globalf=gg.f
e0G.wxXCkey=3
oBH(xCH,xCH,e0G,gg)
gg.f=cur_globalf
}
else _w(bAH,x[0],130,54)
}
else if(_oz(z,44,e,s,gg)){t9G.wxVkey=2
var oDH=_v()
_(t9G,oDH)
var fEH=_oz(z,46,e,s,gg)
var cFH=_gd(x[0],fEH,e_,d_)
if(cFH){
var hGH=_1z(z,45,e,s,gg) || {}
var cur_globalf=gg.f
oDH.wxXCkey=3
cFH(hGH,hGH,oDH,gg)
gg.f=cur_globalf
}
else _w(fEH,x[0],133,54)
}
else{t9G.wxVkey=3
var oHH=_v()
_(t9G,oHH)
var cIH=_oz(z,48,e,s,gg)
var oJH=_gd(x[0],cIH,e_,d_)
if(oJH){
var lKH=_1z(z,47,e,s,gg) || {}
var cur_globalf=gg.f
oHH.wxXCkey=3
oJH(lKH,lKH,oHH,gg)
gg.f=cur_globalf
}
else _w(cIH,x[0],136,54)
}
t9G.wxXCkey=1
}
h3G.wxXCkey=1
_(tUG,c2G)
}
else if(_oz(z,49,e,s,gg)){tUG.wxVkey=4
}
else{tUG.wxVkey=5
var tMH=_n('view')
_rz(z,tMH,'class',50,e,s,gg)
var bOH=_n('view')
_rz(z,bOH,'class',51,e,s,gg)
var oPH=_v()
_(bOH,oPH)
if(_oz(z,52,e,s,gg)){oPH.wxVkey=1
}
else{oPH.wxVkey=2
var xQH=_v()
_(oPH,xQH)
if(_oz(z,53,e,s,gg)){xQH.wxVkey=1
}
else{xQH.wxVkey=2
var oRH=_v()
_(xQH,oRH)
if(_oz(z,54,e,s,gg)){oRH.wxVkey=1
}
oRH.wxXCkey=1
}
xQH.wxXCkey=1
}
oPH.wxXCkey=1
_(tMH,bOH)
var eNH=_v()
_(tMH,eNH)
if(_oz(z,55,e,s,gg)){eNH.wxVkey=1
var fSH=_v()
_(eNH,fSH)
var cTH=_oz(z,57,e,s,gg)
var hUH=_gd(x[0],cTH,e_,d_)
if(hUH){
var oVH=_1z(z,56,e,s,gg) || {}
var cur_globalf=gg.f
fSH.wxXCkey=3
hUH(oVH,oVH,fSH,gg)
gg.f=cur_globalf
}
else _w(cTH,x[0],159,54)
}
eNH.wxXCkey=1
_(tUG,tMH)
var aLH=_v()
_(tUG,aLH)
if(_oz(z,58,e,s,gg)){aLH.wxVkey=1
}
aLH.wxXCkey=1
}
tUG.wxXCkey=1
_(lEG,aTG)
lSG.wxXCkey=1
}
var aFG=_v()
_(oDG,aFG)
if(_oz(z,59,e,s,gg)){aFG.wxVkey=1
}
var tGG=_v()
_(oDG,tGG)
if(_oz(z,60,e,s,gg)){tGG.wxVkey=1
}
lEG.wxXCkey=1
aFG.wxXCkey=1
tGG.wxXCkey=1
_(hAG,oDG)
}
var cWH=_n('view')
_rz(z,cWH,'class',61,e,s,gg)
var oXH=_v()
_(cWH,oXH)
if(_oz(z,62,e,s,gg)){oXH.wxVkey=1
}
var lYH=_v()
_(cWH,lYH)
if(_oz(z,63,e,s,gg)){lYH.wxVkey=1
var t1H=_n('view')
_rz(z,t1H,'class',64,e,s,gg)
var o6H=_v()
_(t1H,o6H)
var f7H=function(h9H,c8H,o0H,gg){
var oBI=_v()
_(o0H,oBI)
if(_oz(z,69,h9H,c8H,gg)){oBI.wxVkey=1
var lCI=_v()
_(oBI,lCI)
var aDI=function(eFI,tEI,bGI,gg){
var xII=_v()
_(bGI,xII)
if(_oz(z,73,eFI,tEI,gg)){xII.wxVkey=1
}
xII.wxXCkey=1
return bGI
}
lCI.wxXCkey=2
_2z(z,71,aDI,h9H,c8H,gg,lCI,'item','idx','idx')
}
oBI.wxXCkey=1
return o0H
}
o6H.wxXCkey=2
_2z(z,67,f7H,e,s,gg,o6H,'skuProp','index','name')
var e2H=_v()
_(t1H,e2H)
if(_oz(z,74,e,s,gg)){e2H.wxVkey=1
var fKI=_v()
_(e2H,fKI)
var cLI=function(oNI,hMI,cOI,gg){
var lQI=_v()
_(cOI,lQI)
if(_oz(z,77,oNI,hMI,gg)){lQI.wxVkey=1
}
lQI.wxXCkey=1
return cOI
}
fKI.wxXCkey=2
_2z(z,75,cLI,e,s,gg,fKI,'item','index','index')
var oJI=_v()
_(e2H,oJI)
if(_oz(z,78,e,s,gg)){oJI.wxVkey=1
}
oJI.wxXCkey=1
}
var b3H=_v()
_(t1H,b3H)
if(_oz(z,79,e,s,gg)){b3H.wxVkey=1
var aRI=_mz(z,'view',['bindtap',80,'class',1],[],e,s,gg)
var tSI=_v()
_(aRI,tSI)
if(_oz(z,82,e,s,gg)){tSI.wxVkey=1
var eTI=_v()
_(tSI,eTI)
var bUI=function(xWI,oVI,oXI,gg){
var cZI=_v()
_(oXI,cZI)
if(_oz(z,85,xWI,oVI,gg)){cZI.wxVkey=1
var o2I=_n('view')
_rz(z,o2I,'class',86,xWI,oVI,gg)
var c3I=_v()
_(o2I,c3I)
if(_oz(z,88,xWI,oVI,gg)){c3I.wxVkey=1
}
c3I.wxXCkey=1
_(cZI,o2I)
}
var h1I=_v()
_(oXI,h1I)
if(_oz(z,89,xWI,oVI,gg)){h1I.wxVkey=1
}
cZI.wxXCkey=1
h1I.wxXCkey=1
return oXI
}
eTI.wxXCkey=2
_2z(z,84,bUI,e,s,gg,eTI,'item','idx','')
}
else{tSI.wxVkey=2
var o4I=_v()
_(tSI,o4I)
if(_oz(z,90,e,s,gg)){o4I.wxVkey=1
}
o4I.wxXCkey=1
}
tSI.wxXCkey=1
_(b3H,aRI)
}
var o4H=_v()
_(t1H,o4H)
if(_oz(z,91,e,s,gg)){o4H.wxVkey=1
}
var x5H=_v()
_(t1H,x5H)
if(_oz(z,92,e,s,gg)){x5H.wxVkey=1
}
e2H.wxXCkey=1
b3H.wxXCkey=1
o4H.wxXCkey=1
x5H.wxXCkey=1
_(lYH,t1H)
}
var l5I=_n('slot')
_rz(z,l5I,'name',93,e,s,gg)
_(cWH,l5I)
var aZH=_v()
_(cWH,aZH)
if(_oz(z,94,e,s,gg)){aZH.wxVkey=1
var a6I=_mz(z,'sku-added-service',['addedService',95,'bind:onUpdateAddedServices',1,'initAddedServices',2,'skinStyle',3,'skuId',4],[],e,s,gg)
_(aZH,a6I)
}
oXH.wxXCkey=1
lYH.wxXCkey=1
aZH.wxXCkey=1
aZH.wxXCkey=3
_(c0F,cWH)
var oBG=_v()
_(c0F,oBG)
if(_oz(z,100,e,s,gg)){oBG.wxVkey=1
var t7I=_v()
_(oBG,t7I)
if(_oz(z,101,e,s,gg)){t7I.wxVkey=1
}
var e8I=_v()
_(oBG,e8I)
if(_oz(z,102,e,s,gg)){e8I.wxVkey=1
}
var b9I=_v()
_(oBG,b9I)
if(_oz(z,103,e,s,gg)){b9I.wxVkey=1
}
else{b9I.wxVkey=2
var o0I=_v()
_(b9I,o0I)
if(_oz(z,104,e,s,gg)){o0I.wxVkey=1
var fCJ=_mz(z,'view',['bindtap',105,'class',1,'data-action',2,'data-activeid',3,'data-bottom',4,'data-handle-type',5,'data-headurl',6,'data-masternickname',7,'data-tuanid',8],[],e,s,gg)
var cDJ=_v()
_(fCJ,cDJ)
if(_oz(z,114,e,s,gg)){cDJ.wxVkey=1
}
cDJ.wxXCkey=1
_(o0I,fCJ)
}
var xAJ=_v()
_(b9I,xAJ)
if(_oz(z,115,e,s,gg)){xAJ.wxVkey=1
}
var oBJ=_v()
_(b9I,oBJ)
if(_oz(z,116,e,s,gg)){oBJ.wxVkey=1
var hEJ=_mz(z,'view',['bindtap',117,'class',1,'data-handle-type',2,'data-url',3],[],e,s,gg)
var oFJ=_v()
_(hEJ,oFJ)
if(_oz(z,121,e,s,gg)){oFJ.wxVkey=1
}
oFJ.wxXCkey=1
_(oBJ,hEJ)
}
o0I.wxXCkey=1
xAJ.wxXCkey=1
oBJ.wxXCkey=1
}
t7I.wxXCkey=1
e8I.wxXCkey=1
b9I.wxXCkey=1
}
var cCG=_v()
_(c0F,cCG)
if(_oz(z,122,e,s,gg)){cCG.wxVkey=1
var cGJ=_v()
_(cCG,cGJ)
if(_oz(z,123,e,s,gg)){cGJ.wxVkey=1
var oHJ=_n('view')
_rz(z,oHJ,'class',124,e,s,gg)
var lIJ=_v()
_(oHJ,lIJ)
if(_oz(z,125,e,s,gg)){lIJ.wxVkey=1
}
var aJJ=_v()
_(oHJ,aJJ)
if(_oz(z,126,e,s,gg)){aJJ.wxVkey=1
var eLJ=_mz(z,'view',['bindtap',127,'class',1,'data-action',2,'data-disabled',3,'data-handle-type',4,'data-jump-url',5,'style',6],[],e,s,gg)
var bMJ=_v()
_(eLJ,bMJ)
if(_oz(z,134,e,s,gg)){bMJ.wxVkey=1
}
bMJ.wxXCkey=1
_(aJJ,eLJ)
}
var tKJ=_v()
_(oHJ,tKJ)
if(_oz(z,135,e,s,gg)){tKJ.wxVkey=1
var oNJ=_mz(z,'view',['bindtap',136,'class',1,'data-action',2,'data-activeid',3,'data-disabled',4,'data-handle-type',5,'data-headurl',6,'data-jump-url',7,'data-masternickname',8,'data-toast',9,'data-tuanid',10,'data-url',11,'style',12],[],e,s,gg)
var xOJ=_v()
_(oNJ,xOJ)
if(_oz(z,149,e,s,gg)){xOJ.wxVkey=1
}
xOJ.wxXCkey=1
_(tKJ,oNJ)
}
lIJ.wxXCkey=1
aJJ.wxXCkey=1
tKJ.wxXCkey=1
_(cGJ,oHJ)
}
else{cGJ.wxVkey=2
}
cGJ.wxXCkey=1
}
hAG.wxXCkey=1
oBG.wxXCkey=1
cCG.wxXCkey=1
_(x7F,c0F)
_(e4F,x7F)
_ai(o6F,x[1],e_,x[0],482,6)
var oPJ=_v()
_(e4F,oPJ)
var fQJ=_oz(z,151,e,s,gg)
var cRJ=_gd(x[0],fQJ,e_,d_)
if(cRJ){
var hSJ=_1z(z,150,e,s,gg) || {}
var cur_globalf=gg.f
oPJ.wxXCkey=3
cRJ(hSJ,hSJ,oPJ,gg)
gg.f=cur_globalf
}
else _w(fQJ,x[0],483,18)
o6F.pop()
}
e4F.wxXCkey=1
e4F.wxXCkey=3
e4F.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/sku-layer/sku-layer.wxml'] = [$gwx28_XC_16, './pages/mini/components/sku-layer/sku-layer.wxml'];else __wxAppCode__['pages/mini/components/sku-layer/sku-layer.wxml'] = $gwx28_XC_16( './pages/mini/components/sku-layer/sku-layer.wxml' );
	;__wxRoute = "pages/mini/components/sku-layer/sku-layer";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/sku-layer/sku-layer.js";define("pages/mini/components/sku-layer/sku-layer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e){if(Array.isArray(e)){for(var t=0,o=Array(e.length);t<e.length;t++)o[t]=e[t];return o}return Array.from(e)}var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},i=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(e[i]=o[i])}return e},n=require("../../../../bases/component.js"),a=require("../../../../common/fe_helper.js"),r=e(require("../../../../common/wxcontext.js")),s=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}(require("../../../../common/toast/toast.js")),u=require("../../../../common/user_info.js"),c=require("../../../../common/utils"),d=e(require("../../common/js/behaviors/popup.js")),l=require("../../common/js/util/report"),h=require("../../common/js/util/util.js"),p=require("../../common/js/handler/organize.js"),f=require("../../common/js/model/base-model.js"),m=require("../../../../common/fe_report/drasdk.js");new n.JDComponent({options:{multipleSlots:!0},properties:{sku:String,popupLayerObj:Object,othersData:Object,shopDetail:Object,launchAppParameter:String,isTuanOfFriend:Boolean,wantuanUseNewShare:Boolean,totalNum:Number,source:String,token:String,showCustomInfo:Boolean,customInfo:Object,foldCustomInfo:Boolean,itemData:{type:Object,value:{}},showClose:{type:Boolean,value:!1},isSuit:{type:Boolean,value:!1},initAddedServices:{type:Object,value:{}},isCart:{type:Boolean,value:!1},hideSkuSwitch:{type:Boolean,value:!1}},behaviors:[d.default],data:{windowWidth:375,shareFromJxapp:getApp()&&getApp().isAppShare&&getApp().isAppShare.fromJxapp,isPingouXcx:h.ENV.isPingouXcx,isLoading:!0,hasSetData:!1,showJoinTuan:!1,skuInfo:{},property:{},spattr:{},colorSizeInfo:{},priceLabel:"",priceInfo:{},jdInfo:{},baitiaoFfk:{},jxPingou:{},tuanInfo:{},wTuan:{},jumpUrl:"",firstImage:{},couponGuide:{},buttonInfo:{},carSkuLocShop:{},promo3cGift:{},info:{skuId:"",skuName:"",jdPrice:"",otherPrice:"",cover:"",text:"",canBuy:!0},goodsNum:{value:1,limit:1,maxLimit:200,subEnabled:!1,addEnabled:!0},afterDiscount:{price:"",prevText:""},jxSpecPrice:{newerPrice:""},addedService:{},choosedAddedServices:{},layerRender:{headerClass:"",headerStyle:"",pretext:""},containerHeight:"",xintuan:"",layerProps:{}},observers:{},created:function(){this._loadListen();var e=wx.getSystemInfoSync();this.setData({windowWidth:e.windowWidth})},ready:function(){this.onHandle=(0,c.throttle)(this.onHandle,500),this.onConfirm=(0,c.throttle)(this.onConfirm,500),this.onChangeSku=(0,c.throttle)(this.onChangeSku,500,{trailing:!0})},moved:function(){},detached:function(){this._removeListen()},methods:{_loadListen:function(){var e=this;r.default.JD.events.listen("skuLayer.giftPool.update",function(t){t.length&&(t.forEach(function(e){e.skuList=e.list,delete e.list,e.skuList.forEach(function(e){e.skuId=e.sid,e.skuName=e.nm,e.imgPath=e.mp,delete e.sid,delete e.nm,delete e.mp})}),t[0].selectedArr=t[0].skuList.filter(function(e){return e.selected}),e.setData({"promo3cGift.pool":t}))}),r.default.JD.events.listen("skuLayer.canGetCoupon.draw",function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=t.sku,i=t.couponkeys,n=void 0===i?[]:i,a=(0,c.deepExtend)((0,h.getProp)(e.data,"couponGuide.canJoinCoupon.couponList")||[]),r=(0,c.deepExtend)((0,h.getProp)(e.data,"couponGuide.canUseCoupon.couponList")||[]);o&&o==(0,h.getProp)(e.data,"info.skuId")&&n.length&&a.length&&(n.forEach(function(e){var t=a.findIndex(function(t){return t.encryptedKey===e});a[t]&&(r.unshift(a[t]),a.splice(t,1))}),e.setData({"couponGuide.canJoinCoupon.couponList":a,"couponGuide.canUseCoupon.couponList":r}))})},_removeListen:function(){r.default.JD.events.remove("skuLayer.giftPool.update"),r.default.JD.events.remove("skuLayer.canGetCoupon.draw")},_handleLayerBg:function(e,t,o){var i=e&&(5==e.bannerType||10==e.bannerType),n=!1,a=void 0;if(o&&o.layerBg?(n=!0,a=o.layerBg):!e||!e.layerBg||1==t&&i||(n=!0,a=e.layerBg),n){var r=5==e.bannerType?"秒杀价":"补贴价";this.setData({"layerRender.headerClass":"has_layer_bg","layerRender.headerStyle":"background-image: url('"+a+"')","layerRender.pretext":i?r:""})}else this.setData({"layerRender.headerClass":"","layerRender.headerStyle":"","layerRender.pretext":""})},_getParams:function(){var e=this.data,t=e.info,o=e.goodsNum,i=e.choosedAddedServices,n=e.promo3cGift,a=e.jxPingou,r=e.property,s=void 0===r?{}:r,u=e.spattr,c=void 0===u?{}:u,d=e.buttonInfo,l=void 0===d?{}:d,p=e.couponGuide,f=void 0===p?{}:p,m=e.itemData,v=void 0===m?{}:m,g=t.skuId,S=t.skuName,k=t.jdPrice,y=t.cover,I=v.floors,b=v.domain,P="";n&&n.pool&&n.pool.length&&(P=1==n.type?n.pool[0].selectedArr&&n.pool[0].selectedArr.map(function(e){return e.skuId+"|"+e.num}).join("_")||"":n.pool.reduce(function(e,t){return e.concat(t.skuList.filter(function(e){return e.selected}))},[]).map(function(e){return e.skuId+"|"+o.value}).join("_")||"");var x=l.main,C=void 0===x?{}:x,D=l.second,L=void 0===D?{}:D,j=[];return C&&C.show&&C.action&&j.push(C.action),L&&L.show&&L.action&&j.push(L.action),{from:"skuLayer",sku:g,name:S,price:k,cover:y,num:o.value,choosedAddedServices:i,choosedPromo3cGift:P,eCard:s.isECard,xnzt:c.isXnzt,overseaPurchase:c.isOverseaPurchase,wTuanId:(0,h.getProp)(a,"wTuan.tuanId"),virtualTuanId:(0,h.getProp)(a,"virtualTuanId"),canGetCouponList:(0,h.getProp)(f,"canJoinCoupon.couponList")||[],actions:j,floors:I,domain:b}},_handleCarLocShopAction:function(){var e=this.data,t=e.carSkuLocShop,o=void 0===t?{}:t,i=e.goodsNum,n=void 0===i?{}:i,a=e.info,r=void 0===a?{}:a;if("1"==o.locShopSetupStatus){var s=r.skuId,c=n.value||1,d=(0,u.getUserAddressID)(),l="https://wq.jd.com/pinbind/pintokenredirect?biz=carbrand&url="+encodeURIComponent("https://fcar.jd.com/carService/m/index.html#index/skuId:"+s+"/num:"+c+"/area:"+d+"/wechat:1");(0,h.gotoUrl)(this,{url:l})}else"2"==o.locShopSetupStatus&&this.triggerEvent("onAddToCart",this._getParams())},onHandle:function(e){var t=Object.keys(e.currentTarget.dataset).length?e.currentTarget.dataset:e.detail.currentTarget.dataset,o=t.disabled,n=t.handleType;console.log(this.data);var a=this.data,r=a.buttonInfo,s=void 0===r?{}:r,u=a.carSkuLocShop,c=void 0===u?{}:u,d=s.second;if(!o){if("dingjin"==d.action&&2==c.locShopSetupStatus)console.log();else if(c.show)return this._handleCarLocShopAction();this.triggerEvent(n,i({},this._getParams(),e))}},onConfirm:function(e){if(!(Object.keys(e.currentTarget.dataset).length?e.currentTarget.dataset:e.detail.currentTarget.dataset).disabled){if(this.data.isCart)this.handleCartConfirm();else{var t=this.data,o=t.othersData,i=void 0===o?{}:o,n=t.carSkuLocShop,a=void 0===n?{}:n,r=i.btnType;if("book"==r&&2==a.locShopSetupStatus)console.log();else if(a.show)return this._handleCarLocShopAction();var s=this._getHandleTypeByBtnType(r);if(s)return this.triggerEvent(s,this._getParams())}var u=this.data.isCart?"W_jdgwxcx_cart_skuSelectionConfirm":"";u&&this._eaReport.click({eid:u,eparam:{mainskuid:this.data.info.skuId}})}},handleCartConfirm:function(){var e=this.data,t=e.sku,o=e.info,i=e.spattr,n=e.goodsNum,a=e.othersData,r=void 0===a?{}:a,u=e.colorSizeInfo,c=void 0===u?{}:u;o.canBuy&&(this._propSkuMap=(0,p.getPropSkuMap)(c.colorSize),c.colorSize&&c.colorSize.length>0&&!this._propSkuMap[o.text]?s.show({icon:s.ICON.WARNING,content:"您未完整选中规格参数"}):(o.sku=String(o.skuId),this.triggerEvent("confirmSkuChange",{info:o,num:n.value,suitPackData:this.suitPackData,othersData:r,addedServices:this.data.choosedAddedServices,actionType:i&&"3"==i.customize&&t!=o.skuId?"dz":""}),this.onCloseSkuLayer()))},checkPropSelect:function(e){var t="";return(arguments.length>1&&void 0!==arguments[1]?arguments[1]:[]).forEach(function(o){if(o&&!t){var i=!0;for(var n in e)e[n]!=o[n]&&(i=!1);t=i?o.skuId:""}}),!!t},_getHandleTypeByBtnType:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(!e)return"";var o=[].concat(t(e)),i=o[0],n=o.slice(1);return["on",i.toUpperCase()].concat(t(n)).join("")},onCloseSkuLayer:function(e,t){var o=this,i=this._getParams();if(t||i.sku?this.triggerEvent("onCloseSkuLayer",i):this.triggerEvent("onCloseSkuLayer"),this.data.isCart)var n=this.$setTimeout(function(){o.setData({popupLayerObj:{},othersData:{},shopDetail:{},isSuit:!1,initAddedServices:{},isLoading:!0,hasSetData:!1,showJoinTuan:!1,skuInfo:{},property:{},spattr:{},colorSizeInfo:{},priceLabel:"",priceInfo:{},jdInfo:{},baitiaoFfk:{},jxPingou:{},tuanInfo:{},wTuan:{},jumpUrl:"",firstImage:{},couponGuide:{},buttonInfo:{},carSkuLocShop:{},promo3cGift:{},info:{skuId:"",skuName:"",jdPrice:"",otherPrice:"",cover:"",text:"",canBuy:!0},goodsNum:{value:1,limit:1,maxLimit:200,subEnabled:!1,addEnabled:!0},afterDiscount:{price:"",prevText:""},jxSpecPrice:{newerPrice:""},addedService:{},choosedAddedServices:{},layerRender:{headerClass:"",headerStyle:"",pretext:""},containerHeight:"",xintuan:""}),o.$clearTimeout(n)},300)},onPreviewImage:function(){var e=this.data,t=e.info,o=e.isSuit,i=t.cover;i&&!o&&(i=i.replace(/(\/)(?:s\d+x\d+_)?(jfs\/)/,"$1$2").replace("n1/","img/"),r.default.previewImage({current:i,urls:[i]}))},onGotoGiftList:function(){var e=this.data,t=e.info,o=e.skuInfo,i=e.priceInfo,n=(t||{}).cover,a=this.data.promo3cGift,r=a.pool,s=void 0===r?[]:r,u=a.type,d=this.data.goodsNum.value,l=(0,c.deepExtend)(s);l.forEach(function(e){e.list=e.skuList,delete e.skuList,e.list.forEach(function(e){e.sid=e.skuId,e.mp=e.imgPath,e.nm=e.skuName,delete e.skuId,delete e.imgPath,delete e.skuName})}),getApp().itemPoolList=l,(0,h.gotoUrl)(this,{url:"/pages/item_v2/subPackages/pages/giftPool/giftPool",params:{name:o&&o.skuName,price:i&&i.jdPrice,cover:n,num:d,flag:1==u}})},onAddNum:function(){var e=this.data.goodsNum||{};e.addEnabled&&this._setNum(parseInt(e.value)+1)},onSubNum:function(){var e=this.data.goodsNum||{};e.subEnabled&&this._setNum(parseInt(e.value)-1)},onInputNum:function(e){var t=e.detail.value;this._setNum(parseInt(t)||1)},onChangeSku:function(e){var t=e.currentTarget.dataset,o=t.pidx,n=t.idx,r=t.val,s=t.name,u=t.disabled,c=this.data,d=c.colorSizeInfo,h=void 0===d?{}:d,f=c.info,m=void 0===f?{}:f,v=c.isSuit,g=m.skuId,S=m.current,k=h.colorSize,y="";if(!u&&k[o]){if(!v&&r==S[o])return S[o]="",void this.setData({"info.current":S,"info.text":S.join("，")});if(this.setData({choosedAddedServices:{},initAddedServices:{}}),k[o].buttons){S[o]=r,this.setData({"info.current":S,"info.text":S.join("，")}),this._propSkuMap=(0,p.getPropSkuMap)(k);var I=this._propSkuMap[S.join("，")];if(y=I,!I)return;if(I!=g){this._isInit=!1,this._initSkuPanelInfo(I);var b=this.data,P=b.info,x=b.goodsNum,C=b.suitPackData,D=b.othersData,L=void 0===D?{}:D,j=b.addedServices;P.sku=String(I),P.skuId=String(I),this.triggerEvent("skuChange",{info:P,num:x.value,suitPackData:C,othersData:L,addedServices:j})}}else{var _=this.skuProps,T=this.suitPackData,w=this.pool,N=w.saleNames,A=w.colorList,E=_[o].value[n],B={},G=[],O=void 0;_[o].current=E,_.forEach(function(e){B[e.name]=e.current,G.push(e.current)});for(var z=A.length-1;z>=0;z--)for(var R=0,q=N.length-1;q>=0;q--){var U=N[q];B[U]==A[z][U]&&++R==N.length&&(O=A[z])}if(!O)return;var J=T.suit,W=T.iIndex,M=J.item[W].finalPrice,H={price:J.price,dis:J.dis,mprice:J.mprice},F=i({},this.info,{skuId:O.skuId,skuName:O.skuName,sku:O.skuId,name:O.skuName,price:M.toFixed(2),cover:(0,a.getImg)(O.skuPicUrl,160),text:[B.color,B.size,B.spec].join(" "),choose:G.join(" "),canBuy:!!O.stock});J.suitPrice=H,this.info=F,this.skuProps=_,this.suitPackData.suit=J,y=O.skuId}this.selectInfo={pidx:o,idx:n,name:s,val:r};var $=this.data.isCart?"W_jdgwxcx_cart_skuSelectionChange":"W_jdgwxcx_MiniDetail_Specification";l.REPORT.click({},{eid:$,eparam:{mainskuid:y}})}},init:function(e,t){var o=this;this.configSwitch().then(function(i){if(!i){if(o._isInit=!0,!o._eaReport){var n=getCurrentPages(),a=n[n.length-1];o._eaReport=a.eaReport||{click:function(){},exposure:function(){}}}o.data.isCart?o._initSkuPanelInfo(e):o._initSkuPanelInfo(e,!1,!0,t)}})},_initSkuPanelInfo:function(e){var t=!(arguments.length>1&&void 0!==arguments[1])||arguments[1],o=this,i=arguments.length>2&&void 0!==arguments[2]&&arguments[2],n=arguments[3];console.log("【mini商详】【sku-layer组件】渲染sku弹层");var a={isLoading:!0};this.data.isCart&&(a.choosedAddedServices=this.data.initAddedServices),this.setData(a);var r=this.data.shopDetail,u=void 0===r?{}:r;i?this.initData(n):(0,f.getItemInfo)({isFromSkuLayer:!0,isInit:!1,readCache:this._isInit,sku:e,scval:this.data.isCart?"cart":"mini_detail",locShopId:u&&u.id}).then(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};o.initData(e)}).catch(function(e){console.error("mini skulayer主接口数据处理出错:"+e),t&&s.show({icon:s.ICON.WARNING,content:"网络错误，请稍后重试"}),o.setData({isLoading:!1}),o.onCloseSkuLayer()})},initData:function(e,t){console.log("itemData",e),this.setData({itemData:e,isLoading:!1});var o="";(0,h.getProp)(this.data,"skinStyle")&&["sdnp","nup","qynp"].includes((0,h.getProp)(e,"domain.data.priceInfo.priceType"))&&(0,h.getProp)(e,"domain.data.priceInfo.subPrice")>0&&(o=(0,h.getProp)(e,"domain.data.priceInfo.subPrice"));var i=e.domain.data,n=i.skuInfo,r=void 0===n?{}:n,s=i.property,u=void 0===s?{}:s,c=i.spattr,d=void 0===c?{}:c,l=i.colorSizeInfo,f=void 0===l?{}:l,m=i.priceLabel,v=i.priceInfo,g=void 0===v?{}:v,S=i.jdInfo,k=void 0===S?{}:S,y=i.baitiaoFfk,I=void 0===y?{}:y,b=i.jxPingou,P=void 0===b?{}:b,x=i.wareImage,C=void 0===x?[]:x,D=i.couponGuide,L=void 0===D?{}:D,j=i.buttonInfo,_=void 0===j?{}:j,T=i.carSkuLocShop,w=void 0===T?{}:T,N=i.addedService,A=void 0===N?{}:N,E=i.promo3cGift,B=void 0===E?{}:E,G=C[0]&&C[0].small&&(0,a.getImg)(C[0].small,160)||"",O=r.skuId,z=void 0===O?"":O,R=r.hasStock,q=(0,p.getCurrentSelect)(z,f.colorSize);(0,p.handlePropsDisabled)(f.colorSize,q),this._setLimitBuy(e.domain.data);var U=P&&P.quickTuan&&P.quickTuan.tuanInfo&&P.quickTuan.tuanInfo[0]||{},J=P&&P.wTuan||{};if(this._setAfterDiscount(L),w&&w.show&&(w.locShopSetupStatus="1",R&&"1"==w.locShopSetupStatus&&(_.main&&_.main.show&&_.main.available&&(_.main.name="选择门店"),_.second&&_.second.show&&_.second.available&&(_.second.name="选择门店"))),B&&B.pool&&B.pool.length>0){var W=this.data.goodsNum.value||1,M=B.pool;M.forEach(function(e){e.skuList.forEach(function(e){e.img=(0,a.getImg)(e.imgPath,150),e.num=W,e.selected=!1})}),1==B.type?(M[0].skuList[0].selected=!0,M[0].selectedArr=[M[0].skuList[0]]):M.forEach(function(e){e.skuList[0].selected=!0,e.selectedIndex=0,e.selectedNum=1})}var H=(r.hasStock||_.second.available&&"yuyue"===_.second.action)&&(_.main.available||_.second.available),F=!(![0,4,5,9].includes((0,h.getProp)(_,"tips.type"))||!(0,h.getProp)(U,"activeId")),$=(0,h.getProp)(this.data,"othersData.btnAction");if((0,h.getProp)(this.data,"othersData.buyType")&&0!=(0,h.getProp)(this.data,"othersData.buyType")&&$){var X=function(){return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}).action===$};(["joinTuan"].includes($)?!F:!(X((0,h.getProp)(_,"main"))||X((0,h.getProp)(_,"second"))))?this.setData({"othersData.btnType":"","othersData.buyType":0,"othersData.btnAction":""}):X((0,h.getProp)(_,"main"))&&!_.main.available?H=!1:X((0,h.getProp)(_,"second"))&&!_.second.available&&(H=!1)}var V=this.data.containerHeight;if(!V){V="60vh";var K=!1;(0,h.getProp)(P,"pgBanner.layerTxt.length")>0&&(K=!0),A&&A.tip&&(K=!0);var Q=0;f&&f.colorSize&&f.colorSize.forEach(function(e){Q+=e.buttons&&e.buttons.length||0}),Q>10&&(K=!0),K&&(V="80vh")}if(this.setData({hasSetData:!0,showJoinTuan:F,skuInfo:r,property:u,spattr:d,colorSizeInfo:f,priceLabel:m,priceInfo:g,jdInfo:k,baitiaoFfk:I,jxPingou:P,tuanInfo:U,wTuan:J,firstImage:G,couponGuide:L,buttonInfo:_,carSkuLocShop:w,addedService:A,promo3cGift:B,"jxSpecPrice.newerPrice":o,"info.skuId":z,"info.current":q.text,"info.text":q.text.join("，"),"info.cover":G,"info.canBuy":H,containerHeight:V,xintuan:(0,h.getProp)(e,"domain.ext.xintuan")||""}),this.data.isCart&&this._setNum(this.data.totalNum),this._isInit){var Y=this.data.isCart?"W_jdgwxcx_cart_skuSelection":"";Y&&this._eaReport.exposure({eid:Y,eparam:{mainskuid:this.data.sku,prodStatus:r.hasStock?"1":"3"}})}},_setAfterDiscount:function(e){if(e&&!this.data.isCart){var t=e.purchaseOnePrice,o=void 0===t?"":t,i=e.benefitDesc,n=void 0===i?"":i,a=e.canJoinCoupon,r=void 0===a?{}:a,s=e.canUseCoupon,u=void 0===s?{}:s,c=e.promotion,d=void 0===c?{}:c,l=r.couponList||[],h=u.couponList||[],p=(d.promotionList||[]).filter(function(e){return e.subTitle}),f=[],m=[],v=[],g=[].concat(l,h);if(g.length){var S=g.map(function(e){return e.couponValue}).filter(function(e){return!!e});S.length&&(v.push({text:S.join("、"),type:"1"}),v.push({text:"优惠券"}),p.length&&v.push({text:"及"}))}if(p.length){var k=p.map(function(e){return e.subTitle}).filter(function(e){return!!e});k.length&&(v.push({text:k.join("、"),type:"1"}),v.push({text:"促销"}))}v.length&&(f=[{text:r.length?"购买时会自动领取并使用":"购买时会自动使用"}].concat(v),m=[{text:"当前商品可使用"}].concat(v)),this.setData({"afterDiscount.price":o,"afterDiscount.prevText":n,"afterDiscount.skuMainTips":f,"afterDiscount.skuBenfitTips":m})}},_wrapErr:function(e){var t="";return"object"==(void 0===e?"undefined":o(e))?t=e.message:"string"==typeof e&&(t=e),t},_setLimitBuy:function(e){var t=this.data,o=t.othersData,i=void 0===o?{}:o,n=t.goodsNum,a=this.data,r=a.jdInfo,s=void 0===r?{}:r,u=a.jxPingou,c=void 0===u?{}:u,d=a.property,l=void 0===d?{}:d;e&&(s=e.jdInfo,c=e.jxPingou||{},l=e.property);var h=s,p=h.minBuyNum,f=h.maxBuyNum,m=h.limitText,v=void 0===m?"":m,g=l.isPingou,S=p||1,k=f||200,y=v;if(g){var I=i.buyType,b=c,P=b.maxTuanBuyNum,x=b.maxSingleBuyNum,C=b.raiseTuanTxt,D=void 0===C?"":C,L=b.joinTuanTxt,j=void 0===L?"":L,_=b.singleBuyTxt,T=void 0===_?"":_;switch(I){case 0:case 2:S=1,P>0&&(k=P),y=""+D;break;case 3:S=1,P>0&&(k=P),y=""+j;break;case 1:x>0&&(k=x),y=""+T}}var w=void 0;w=this._isInit?n.value<S?S:n.value>k?k:n.value:S>1?S:1,this.setData({"goodsNum.value":w,"goodsNum.limit":S,"goodsNum.maxLimit":k,"goodsNum.limitText":y,"goodsNum.subEnabled":w>S,"goodsNum.addEnabled":w<k})},_setNum:function(e){var t=this.data,o=t.goodsNum,i=void 0===o?{}:o,n=t.promo3cGift,a=void 0===n?{}:n,r=i.limit,u=i.maxLimit,c="";e<r?(e=r,r>1&&(c="该商品最少需购买"+r+"件")):e>u&&(e=u,c=200==u?"单款最多可买200件":"该商品最多可买"+u+"件"),c&&s.show({icon:s.ICON.WARNING,content:c});var d=a.pool&&Array.from(a.pool);if(d&&d.length)if(1==a.type){if(d[0].skuList&&d[0].skuList.length){d[0].num=e,d[0].selectedArr=d[0].skuList.filter(function(e){return e.selected});var l=d[0].selectedArr.reduce(function(e,t){return e+t.num},0);if(d[0].selectedArr[0].num+=e-l,d[0].selectedArr[0].num<=0){var h=d[0].skuList.find(function(e){return e.selected});h.selected=!1,h.num=1,d[0].selectedArr.shift()}}}else d.forEach(function(t){e<=t.skuList.length&&(t.num=e)});this.setData({"goodsNum.value":e-0,"goodsNum.subEnabled":e-0>r,"goodsNum.addEnabled":e-0<u,"promo3cGift.pool":d})},onUpdateAddedServices:function(e){var t=this,o=e.detail.choosedAddedServices;(0,h.nextTick)(function(){if(t.data.isCart)return Object.keys(o).forEach(function(e){o[e]=o[e].map(function(e){return{id:e.sku,num:t.data.goodsNum.value,name:e.text1+" "+e.text2,price:String(e.price/100)}})}),void t.setData({choosedAddedServices:o});t.setData({choosedAddedServices:o})})},onChooseLocShopService:function(e){var t=e.currentTarget.dataset.type,o=this.data.buttonInfo;this.setData({"carSkuLocShop.locShopSetupStatus":t}),console.log("11111111:",t,o),(0,h.getProp)(this.data,"skuInfo.hasStock")&&(o.main&&o.main.show&&o.main.available&&this.setData({"buttonInfo.main.name":"1"==t?"选择门店":"加入购物车"}),"dingjin"==o.second.action?o.second&&o.second.show&&o.second.available&&this.setData({"buttonInfo.second.name":"1"==t?"选择门店":"支付定金"}):o.second&&o.second.show&&o.second.available&&this.setData({"buttonInfo.second.name":"1"==t?"选择门店":"加入购物车"}))},onWantuanShareClick:function(){this.onCloseSkuLayer(),this.triggerEvent("onWantuanShareClick")},onWantuanSecondConfirm:function(){this.onCloseSkuLayer(),this.triggerEvent("onWantuanSecondConfirm")},noscroll:function(){},dealParams:function(){var e=this,t=this.properties,o=t.itemData,i=t.popupLayerObj,n=t.source,a=t.showClose,r=t.totalNum,s=t.othersData,u=t.sku,c={popupLayerObj:i,showClose:a,itemData:o,totalNum:r,othersData:s,initAddedServices:t.initAddedServices,source:n,skuEnter:u,position:"fixed",zIndex:1050,skuChang:!1,showCustomInfo:t.showCustomInfo,customInfo:t.customInfo,foldCustomInfo:t.foldCustomInfo,hideSkuSwitch:t.hideSkuSwitch,shopDetail:t.shopDetail,onClose:function(){e.triggerEvent("onCloseSkuLayer",!1),console.info("Taro规格弹层关闭成功")},confirmSkuChange:function(t){console.log("Taro规格切换成功",t),e.triggerEvent("confirmSkuChange",t)},skuChange:function(t){console.log("Taro规格sku切换成功",t),e.triggerEvent("skuChange",t)},onExecuteGotoUrl:function(t){console.info("点击了跳转事件",t);var o=t.option,i=t.method,n=t.skipSwitchUrl;(0,h.gotoUrl)(e,o,i,n)},onGotoC2M:function(){console.log("---\x3e跳转定制页"),e.triggerEvent("onGotoC2M")},buttonHandle:function(t){console.log("mini/商详底部按钮回调",t),e.triggerEvent("buttonHandle",t)},performanceSpeed:function(e){console.log("性能指标数据监测结束",e);try{m.draPerf.end(e)}catch(e){console.log(e)}}};this.setData({layerProps:c})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/sku-layer/sku-layer.js'});require("pages/mini/components/sku-layer/sku-layer.js");$gwx28_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_17 || [];
function gz$gwx28_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'stopJump'])
Z([3,'store_detail'])
Z([[7],[3,'floorData']])
Z([3,'index'])
Z([3,'clickGood'])
Z([[7],[3,'index']])
Z([3,'149rpx'])
Z(z[6])
Z([[7],[3,'item']])
Z([[7],[3,'tpl']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_17=true;
var x=['./pages/mini/components/store-good/store-good.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_17_1()
var cUJ=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var oVJ=_v()
_(cUJ,oVJ)
var lWJ=function(tYJ,aXJ,eZJ,gg){
var o2J=_mz(z,'product-card',['bind:clickGood',4,'index',1,'picHeight',2,'picWidth',3,'productData',4,'tpl',5],[],tYJ,aXJ,gg)
_(eZJ,o2J)
return eZJ
}
oVJ.wxXCkey=4
_2z(z,2,lWJ,e,s,gg,oVJ,'item','index','index')
_(r,cUJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/store-good/store-good.wxml'] = [$gwx28_XC_17, './pages/mini/components/store-good/store-good.wxml'];else __wxAppCode__['pages/mini/components/store-good/store-good.wxml'] = $gwx28_XC_17( './pages/mini/components/store-good/store-good.wxml' );
	;__wxRoute = "pages/mini/components/store-good/store-good";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/store-good/store-good.js";define("pages/mini/components/store-good/store-good.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var r in o)Object.prototype.hasOwnProperty.call(o,r)&&(e[r]=o[r])}return e},t=require("../../../../bases/component.js"),o=require("../../../../api/Ptag/Ptag_utils"),r=require("../../../../api/Ptag/report_manager"),a=require("../../../../common/utils.js"),i=require("../../common/js/util/util.js"),d=require("../../common/js/util/report"),n=require("../../common/js/base/report-const");new t.JDComponent({properties:{floorData:{type:Array,value:[]},tpl:{type:Number,value:""},item:{type:Object,value:{}},mini_rec_broker:{type:String,value:""},shopUrl:{type:String,value:""}},behaviors:[],data:{},observers:{floorData:function(e){this.getGoods(e)}},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},pageLifetimes:{hide:function(){}},methods:{clickGood:(0,a.throttle)(function(t){var r=this.properties,a=r.item,s=r.mini_rec_broker,p=t.detail,c=p.productData,m=void 0===c?{}:c,u=p.index,g=new Date,h={sku:m.skuId,ptag:"138567.98.18"};this.$goto("/pages/item/detail/detail",h),o.PtagUtils.addPtag("138567.98.18",{skuid:m.skuId,index:u+1,cid3:(0,i.getProp)(a,"domain.data.skuInfo.category")[2],broker_info:(0,i.getProp)(a,"domain.data.brokerInfo"),rec_broker:s,page:(0,i.getProp)(a,"domain.data.page"),source:(0,i.getProp)(a,"domain.data.source"),tpl:(0,i.getProp)(a,"domain.data.tpl"),mainskuid:(0,i.getProp)(a,"domain.data.skuInfo.skuId"),click_type:1,click_time:(0,i.dateFormat)("YYYY-mm-dd HH:MM:SS",g),shopid:(0,i.getProp)(a,"domain.data.shopInfo.shopId")});var l=this.exposureParams({item:a,index:u+1},{skuid:m.skuId,click_type:1,click_time:(0,i.dateFormat)("YYYY-mm-dd HH:MM:SS",g),shopid:(0,i.getProp)(a,"domain.data.shopInfo.shopId")});d.REPORT.click({},{eid:n.SHOPGOODS,eparam:e({},l)})},300),goShop:function(t){var r=this.properties,a=r.item,s=r.mini_rec_broker,p=r.shopUrl,c=t.detail,m=c.productData,u=void 0===m?{}:m,g=c.index,h=new Date;this.$goto(p,{ptag:"138567.98.18"}),o.PtagUtils.addPtag("138567.98.18",{skuid:u.skuId,index:g+1,cid3:(0,i.getProp)(a,"domain.data.skuInfo.category")[2],broker_info:(0,i.getProp)(a,"domain.data.brokerInfo"),rec_broker:s,page:(0,i.getProp)(a,"domain.data.page"),source:(0,i.getProp)(a,"domain.data.source"),tpl:(0,i.getProp)(a,"domain.data.tpl"),mainskuid:(0,i.getProp)(a,"domain.data.skuInfo.skuId"),click_type:2,click_time:(0,i.dateFormat)("YYYY-mm-dd HH:MM:SS",h),shopid:(0,i.getProp)(a,"domain.data.shopInfo.shopId")});var l=this.exposureParams({item:a,index:g+1},{skuid:u.skuId,click_type:2,click_time:(0,i.dateFormat)("YYYY-mm-dd HH:MM:SS",h),shopid:(0,i.getProp)(a,"domain.data.shopInfo.shopId")});d.REPORT.click({},{eid:n.SHOPGOODS,eparam:e({},l)})},exposureParams:function(e,t){var o=new Date,r=e.item,a=e.index,d="";return d={mainskuid:(0,i.getProp)(r,"domain.data.skuInfo.skuId"),index:a,cid3:(0,i.getProp)(r,"domain.data.skuInfo.category")[2],broker_info:(0,i.getProp)(r,"domain.data.brokerInfo"),rec_broker:this.properties.mini_rec_broker,page:(0,i.getProp)(r,"domain.data.page"),source:(0,i.getProp)(r,"domain.data.source"),card_type:(0,i.getProp)(r,"domain.data.tpl"),shopid:(0,i.getProp)(r,"domain.data.shopInfo.shopId"),click_time:(0,i.dateFormat)("YYYY-mm-dd HH:MM:SS",o)},Object.assign(d,t),d},getGoods:function(e){var t=this;this._observer&&this._observer.disconnect(),this._observer=this.createIntersectionObserver({thresholds:[.5],observeAll:!0}),this._observer.relativeToViewport({bottom:0}).observe(".store_content",function(o){if(o.intersectionRatio>=.5){var r=e.map(function(e,o){return t.hasObject(e,o)});t.exposurePoint(r)}})},hasObject:function(e,t){var o=this.properties.item;return this.exposureParams({item:o,index:t+1},{skuid:e.skuId,titleid:(0,i.getProp)(o,"domain.data.shopInfo.shopId")})},exposurePoint:function(e){if(e&&e.length){var t=JSON.parse(JSON.stringify(e)).map(function(e){return e.tpl=e.card_type,delete e.card_type,e});r.ReportManager.addPtagExposure("138567.98.19",{mboxExpo:JSON.stringify(t)}),d.REPORT.exposure({eid:n.SHOPGOODSEXPO,eparam:e}),this._observer.disconnect()}},stopJump:function(){}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/store-good/store-good.js'});require("pages/mini/components/store-good/store-good.js");$gwx28_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_18 || [];
function gz$gwx28_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'tpl']],[1,9050]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_18=true;
var x=['./pages/mini/components/title/title.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_18_1()
var o4J=_v()
_(r,o4J)
if(_oz(z,0,e,s,gg)){o4J.wxVkey=1
}
o4J.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/title/title.wxml'] = [$gwx28_XC_18, './pages/mini/components/title/title.wxml'];else __wxAppCode__['pages/mini/components/title/title.wxml'] = $gwx28_XC_18( './pages/mini/components/title/title.wxml' );
	;__wxRoute = "pages/mini/components/title/title";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/title/title.js";define("pages/mini/components/title/title.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component.js").JDComponent)({externalClasses:["title_more"],properties:{floorData:{type:Object,value:{}},tpl:Number},ready:function(){console.log("标题数据",this.properties.floorData)}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/title/title.js'});require("pages/mini/components/title/title.js");$gwx28_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_19 || [];
function gz$gwx28_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setNavInfo'])
Z([[7],[3,'navBarData']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[6],[[6],[[7],[3,'mainData']],[1,0]],[1,0]],[3,'domain']],[[6],[[6],[[6],[[6],[[7],[3,'mainData']],[1,0]],[1,0]],[3,'domain']],[3,'data']]],[[6],[[6],[[6],[[6],[[6],[[7],[3,'mainData']],[1,0]],[1,0]],[3,'domain']],[3,'data']],[3,'cartButton']]],[[6],[[6],[[6],[[6],[[6],[[6],[[7],[3,'mainData']],[1,0]],[1,0]],[3,'domain']],[3,'data']],[3,'cartButton']],[3,'show']]])
Z([[7],[3,'mainLoading']])
Z([[6],[[7],[3,'mainData']],[3,'length']])
Z([a,[3,'margin-top:'],[[7],[3,'statusBarHeight']],[3,'px']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'mainData']])
Z(z[6])
Z([3,'videoIdChange'])
Z([3,'toastCouponEvent'])
Z([3,'toastEvent'])
Z([3,'updataSucess'])
Z([3,'miniList'])
Z([[7],[3,'jumpForbidPoint']])
Z([[7],[3,'item']])
Z([[7],[3,'mini_rec_broker']])
Z([[7],[3,'mini_skuId']])
Z([[7],[3,'index']])
Z([[7],[3,'showVideoId']])
Z([[7],[3,'showLoading']])
Z([[7],[3,'emptyData']])
Z([[7],[3,'isOver']])
Z([[10],[[7],[3,'toastCoupon']]])
Z([3,'toast-coupon'])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[2,'&&'],[[2,'&&'],[[6],[[6],[[6],[[7],[3,'mainData']],[1,0]],[1,0]],[3,'domain']],[[6],[[6],[[6],[[6],[[7],[3,'mainData']],[1,0]],[1,0]],[3,'domain']],[3,'ext']]],[[6],[[6],[[6],[[6],[[6],[[7],[3,'mainData']],[1,0]],[1,0]],[3,'domain']],[3,'ext']],[3,'littleHornEnable']]])
Z([3,'little-horn'])
Z([[7],[3,'littleHornData']])
Z([[2,'||'],[[7],[3,'emptyData']],[[7],[3,'failData']]])
Z([3,'reload'])
Z(z[22])
Z([[7],[3,'failData']])
Z([[7],[3,'revealLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_19=true;
var x=['./pages/mini/mini.wxml','./common/toast-coupon/toast-coupon.wxml','../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_19_1()
var h7J=_mz(z,'nav-bar',['bindgetnavinfo',0,'navBarData',1],[],e,s,gg)
var o8J=_v()
_(h7J,o8J)
if(_oz(z,2,e,s,gg)){o8J.wxVkey=1
}
o8J.wxXCkey=1
_(r,h7J)
var c6J=_v()
_(r,c6J)
if(_oz(z,3,e,s,gg)){c6J.wxVkey=1
var c9J=_n('loading')
_(c6J,c9J)
}
else{c6J.wxVkey=2
var o0J=_v()
_(c6J,o0J)
if(_oz(z,4,e,s,gg)){o0J.wxVkey=1
var aBK=_n('view')
_rz(z,aBK,'style',5,e,s,gg)
var tCK=e_[x[0]].i
var oFK=_v()
_(aBK,oFK)
var xGK=function(fIK,oHK,cJK,gg){
var oLK=_mz(z,'mini-list',['bind:changeVideoId',10,'bind:toastCouponEvent',1,'bind:toastEvent',2,'bind:updataSucess',3,'id',4,'jumpForbidPoint',5,'listData',6,'mini_rec_broker',7,'mini_skuId',8,'pageIndex',9,'showVideoId',10],[],fIK,oHK,gg)
_(cJK,oLK)
return cJK
}
oFK.wxXCkey=4
_2z(z,8,xGK,e,s,gg,oFK,'item','index','index')
var eDK=_v()
_(aBK,eDK)
if(_oz(z,21,e,s,gg)){eDK.wxVkey=1
var cMK=_mz(z,'loading',['emptyData',22,'isOver',1],[],e,s,gg)
_(eDK,cMK)
}
_ai(tCK,x[1],e_,x[0],30,10)
var oNK=_v()
_(aBK,oNK)
var lOK=_oz(z,25,e,s,gg)
var aPK=_gd(x[0],lOK,e_,d_)
if(aPK){
var tQK=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
oNK.wxXCkey=3
aPK(tQK,tQK,oNK,gg)
gg.f=cur_globalf
}
else _w(lOK,x[0],31,22)
_ai(tCK,x[2],e_,x[0],32,10)
var eRK=_v()
_(aBK,eRK)
var bSK=_oz(z,27,e,s,gg)
var oTK=_gd(x[0],bSK,e_,d_)
if(oTK){
var xUK=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
eRK.wxXCkey=3
oTK(xUK,xUK,eRK,gg)
gg.f=cur_globalf
}
else _w(bSK,x[0],33,22)
var bEK=_v()
_(aBK,bEK)
if(_oz(z,28,e,s,gg)){bEK.wxVkey=1
var oVK=_mz(z,'little-horn',['id',29,'littleHornData',1],[],e,s,gg)
_(bEK,oVK)
}
var fWK=_n('privacy-popup')
_(aBK,fWK)
eDK.wxXCkey=1
eDK.wxXCkey=3
bEK.wxXCkey=1
bEK.wxXCkey=3
tCK.pop()
tCK.pop()
_(o0J,aBK)
}
var lAK=_v()
_(c6J,lAK)
if(_oz(z,31,e,s,gg)){lAK.wxVkey=1
var cXK=_mz(z,'empty',['bindreload',32,'emptyData',1,'failData',2,'revealLoading',3],[],e,s,gg)
_(lAK,cXK)
}
o0J.wxXCkey=1
o0J.wxXCkey=3
lAK.wxXCkey=1
lAK.wxXCkey=3
}
c6J.wxXCkey=1
c6J.wxXCkey=3
c6J.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/mini.wxml'] = [$gwx28_XC_19, './pages/mini/mini.wxml'];else __wxAppCode__['pages/mini/mini.wxml'] = $gwx28_XC_19( './pages/mini/mini.wxml' );
	;__wxRoute = "pages/mini/mini";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/mini.js";define("pages/mini/mini.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var i={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(i[a]=t[a]);return i.default=t,i}function i(t,i,a){return i in t?Object.defineProperty(t,i,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[i]=a,t}var a=require("../../bases/page.js"),e=require("./common/js/base/index.js"),o=require("../../common/navigator.js"),s=require("./common/js/util/util.js"),n=require("../../common/utils.js"),r=t(require("../../common/toast/toast.js")),u=t(require("./common/toast-coupon/toast-coupon.js")),l=require("./common/constants/ump-helper"),c=require("../../api/Ptag/Ptag_utils"),d=require("./common/js/util/report"),m=require("./common/js/base/report-const"),h=void 0;new a.JDPage({isLoading:!1,totalNum:0,stopNum:1,data:{isOver:!1,page:1,pageSize:8,mainData:[],emptyData:!1,failData:!1,navBarData:{isCustom:!0,capsuleType:"none",isCustomNavBack:!0,backgroundValue:"transparent",isCustomCapsuleLeft:"left",leftIconLink:"https://img12.360buyimg.com/img/s128x128_jfs/t1/220434/6/10283/5324/61d6c981Ee9aa0539/caa2a2718de5fc7c.png"},showVideoId:"",mainLoading:!0,revealLoading:!1,showLoading:!1,jumpForbidPoint:!1,littleHornData:{pageKey:"miniProductDetail",floatingBottom:"290rpx"}},setNavInfo:function(t){var i=t.detail,a=i.capsuleHeight,e=i.capsuleMarginTop,o=i.statusBarHeight;this.setData({capsuleHeight:a,capsuleMarginTop:e,statusBarHeight:o})},onNavigate:function(t){var i=t.params;i.skuId&&i.skuId.trim?this.skuId=i.skuId.trim():this.skuId=i.skuId;var a=this.data,o={page:a.page,pageSize:a.pageSize,skuId:this.skuId};h=(0,e.detail)(o).then(function(t){return Promise.resolve(t)}).catch(function(t){return Promise.reject(t)}),console.log("proLoad",h)},preMainData:function(){var t=this;if(h){if(this.data.isOver||this.isLoading)return;this.isLoading=!0,h.then(function(i){t.successLogic(i),console.log("预加载成功数据",i)}).catch(function(i){console.log("预加载失败数据",i),t.failLogic()})}},successLogic:function(t){var a=this.data.page;if(0==t.code){var e;if(this.setData((e={emptyData:!1,failData:!1},i(e,"mainData["+(a-1)+"]",t.body),i(e,"page",a+1),i(e,"mainLoading",!1),i(e,"revealLoading",!1),e)),getApp().MINI_MAIN_DATA=this.data.mainData,this.totalNum+=t.body.length,this.isLoading=!1,this.data.page>15)return void this.setData({isOver:!0});this.totalNum<2||0==t.body.length?this.stopNum>0?(this.stopNum-=1,this.detailData()):0==this.totalNum?(this.jumpDetail(),this.setData({isOver:!0,emptyData:!0})):(this.totalNum<=1&&this.jumpDetail(),this.setData({isOver:!0})):this.stopNum=1,console.log(this.data.mainData,"--------\x3emainData")}else 800==t.code&&(this.isLoading=!1,this.setData({isOver:!0,mainLoading:!1,revealLoading:!1}),1==a&&(this.jumpDetail(),this.setData({emptyData:!0})))},failLogic:function(){1==this.data.page&&this.setData({failData:!0,mainLoading:!1,isOver:!1,revealLoading:!1}),this.setData({showLoading:!1}),this.isLoading=!1},detailData:function(){var t=this,i=this.data,a=i.page,o=i.pageSize,n=i.mini_skuId,r=i.isOver,u={page:a,pageSize:o,skuId:n};r||this.isLoading||(this.isLoading=!0,(0,s.dottingTest)("开始请求主接口",this),(0,e.detail)(u).then(function(i){console.log("请求了-----------\x3e",a),(0,s.dottingTest)("主接口响应",t),t.speedMark(4),t.speedReport({isReportPerformance:!0}),t.successLogic(i)}).catch(function(i){t.failLogic()}))},goCart:function(){c.PtagUtils.addPtag("138567.98.15");var t=this.data.mainData[0][0].domain.data.cartButton&&this.data.mainData[0][0].domain.data.cartButton.link;(0,o.goto)(t,{ptag:"138567.98.15"}),d.REPORT.click({},{eid:m.TOPCARCLICK},!1)},goBack:function(){getCurrentPages().length>1?wx.navigateBack():(0,o.goto)("/pages/index/index")},onGoDetail:function(t){var i=t.detail.currentTarget.dataset.domainData;(0,s.gotoUrl)(this,{url:"/pages/item/detail/detail",params:{sku:i.skuInfo.skuId,sourceType:"wx-miniProd",pageId:m.PAGE_ID,bbtf:1}})},reload:function(){this.setData({revealLoading:!0,isOver:!1,page:1}),this.detailData()},onReachBottom:function(){this.setData({showLoading:!0}),this.detailData()},onLoad:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};getApp().MINI_MAIN_DATA=[],(0,s.dottingTest)("onLoad，起始打点时间",this),t.skuId&&t.skuId.trim?t.skuId=t.skuId.trim():(console.log("必传参数错误"),l.umpHelper.pageViewReport(l.umpHelper.pageIds.miniDetailViewed,{pageQuery:{options:t},message:"mini商详必传参数错误参数"})),this.setData({mini_skuId:t.skuId,mini_rec_broker:t.rec_broker}),!h&&(h=!1),h?(this.preMainData(),console.log("预加载请求数据")):(this.detailData(),console.log("异步请求数据")),this.detailData=(0,n.throttle)(this.detailData,800),this.onReachBottom=(0,n.throttle)(this.onReachBottom,800)},jumpDetail:function(){this.setData({jumpForbidPoint:!0});var t={sku:this.data.mini_skuId,ptag:"138567.98.2",sourceType:"wx-miniProd",pageId:m.PAGE_ID,bbtf:1},i={method:"redirectTo"};this.$goto("/pages/item/detail/detail",t,i),console.log("跳转商详参数",t)},onShow:function(){d.REPORT&&d.REPORT.pv()},onReady:function(){},onUnload:function(){h=!1,this.data.jumpForbidPoint||(this.selectComponent&&this.selectComponent("#miniList")&&this.selectComponent("#miniList").exposureMethod(),this.selectComponent&&this.selectComponent("#miniList")&&this.selectComponent("#miniList").clearExposure(),this.selectComponent&&this.selectComponent("#miniList")&&this.selectComponent("#miniList").storeGoodExpouse(),this.selectComponent&&this.selectComponent("#miniList")&&this.selectComponent("#miniList").ptagExposures())},toastEvent:function(){r.show({icon:r.ICON.SUCCESS,content:"加入购物车成功",page:this})},toastCouponEvent:function(){u.show({icon:u.ICON.NONE,content:"领券成功",page:this})},updataSucess:function(t){var a=t.detail,e=a.pageSize,o=a.itemIndex,s=a.floorIdex,n=a.favorstate;this.setData(i({},"mainData["+(e-1)+"]["+o+"].floors["+s+"].fData.favorState",n))},videoIdChange:function(t){this.setData({showVideoId:t.detail})},onPageScroll:function(t){this.littleHornCom||(this.littleHornCom=this.selectComponent("#little-horn")),this.littleHornCom&&this.littleHornCom.onPageScroll(t)}});
},{isPage:true,isComponent:true,currentFile:'pages/mini/mini.js'});require("pages/mini/mini.js");