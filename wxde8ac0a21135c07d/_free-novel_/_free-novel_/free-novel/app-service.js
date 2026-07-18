var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('free-novel/pages/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('free-novel/pages/jump',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('free-novel/pages/login',{"usingComponents":{}});	var __wxAppConsole__ = console;definePlugin("plugin://wx4550a456696a513a", function(define, require, module, exports, global, wx, App, Page, Component, Behavior, getApp, getCurrentPages, console, requireMiniProgram, WXWebAssembly, __wxCodeSpace__) {            var __vd_version_info__=__vd_version_info__||{};            if (typeof console === 'undefined') {console=__wxAppConsole__; };			
			/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx_wx4550a456696a513a=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx_wx4550a456696a513a:"+m)}
function _wl(tname,prefix){_wp(prefix+':-1:-1:-1: Template `' + tname + '` is being called recursively, will be stop.')}
$gwn=console.warn;
$gwl=console.log;
function $gwh()
{
function x()
{
}
x.prototype = 
{
hn: function( obj, all )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && ( all || obj.__wxspec__ !== 'm' || this.hn(obj.__value__) === 'h' ) ? "h" : "n";
}
return "n";
},
nh: function( obj, special )
{
return { __value__: obj, __wxspec__: special ? special : true }
},
rv: function( obj )
{
return this.hn(obj,true)==='n'?obj:this.rv(obj.__value__);
},
hm: function( obj )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && (obj.__wxspec__ === 'm' || this.hm(obj.__value__) );
}
return false;
}
}
return new x;
}
wh=$gwh();
function $gstack(s){
var tmp=s.split('\n '+' '+' '+' ');
for(var i=0;i<tmp.length;++i){
if(0==i) continue;
if(")"===tmp[i][tmp[i].length-1])
tmp[i]=tmp[i].replace(/\s\(.*\)$/,"");
else
tmp[i]="at anonymous function";
}
return tmp.join('\n '+' '+' '+' ');
}
function $gwrt( should_pass_type_info )
{
function ArithmeticEv( ops, e, s, g, o )
{
var _f = false;
var rop = ops[0][1];
var _a,_b,_c,_d, _aa, _bb;
switch( rop )
{
case '?:':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : rev( ops[3], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '&&':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : wh.rv( _a );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '||':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? wh.rv(_a) : rev( ops[2], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '+':
case '*':
case '/':
case '%':
case '|':
case '^':
case '&':
case '===':
case '==':
case '!=':
case '!==':
case '>=':
case '<=':
case '>':
case '<':
case '<<':
case '>>':
_a = rev( ops[1], e, s, g, o, _f );
_b = rev( ops[2], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
switch( rop )
{
case '+':
_d = wh.rv( _a ) + wh.rv( _b );
break;
case '*':
_d = wh.rv( _a ) * wh.rv( _b );
break;
case '/':
_d = wh.rv( _a ) / wh.rv( _b );
break;
case '%':
_d = wh.rv( _a ) % wh.rv( _b );
break;
case '|':
_d = wh.rv( _a ) | wh.rv( _b );
break;
case '^':
_d = wh.rv( _a ) ^ wh.rv( _b );
break;
case '&':
_d = wh.rv( _a ) & wh.rv( _b );
break;
case '===':
_d = wh.rv( _a ) === wh.rv( _b );
break;
case '==':
_d = wh.rv( _a ) == wh.rv( _b );
break;
case '!=':
_d = wh.rv( _a ) != wh.rv( _b );
break;
case '!==':
_d = wh.rv( _a ) !== wh.rv( _b );
break;
case '>=':
_d = wh.rv( _a ) >= wh.rv( _b );
break;
case '<=':
_d = wh.rv( _a ) <= wh.rv( _b );
break;
case '>':
_d = wh.rv( _a ) > wh.rv( _b );
break;
case '<':
_d = wh.rv( _a ) < wh.rv( _b );
break;
case '<<':
_d = wh.rv( _a ) << wh.rv( _b );
break;
case '>>':
_d = wh.rv( _a ) >> wh.rv( _b );
break;
default:
break;
}
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '-':
_a = ops.length === 3 ? rev( ops[1], e, s, g, o, _f ) : 0;
_b = ops.length === 3 ? rev( ops[2], e, s, g, o, _f ) : rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
_d = _c ? wh.rv( _a ) - wh.rv( _b ) : _a - _b;
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '!':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = !wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
case '~':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = ~wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
default:
$gwn('unrecognized op' + rop );
}
}
function rev( ops, e, s, g, o, newap )
{
var op = ops[0];
var _f = false;
if ( typeof newap !== "undefined" ) o.ap = newap;
if( typeof(op)==='object' )
{
var vop=op[0];
var _a, _aa, _b, _bb, _c, _d, _s, _e, _ta, _tb, _td;
switch(vop)
{
case 2:
return ArithmeticEv(ops,e,s,g,o);
break;
case 4: 
return rev( ops[1], e, s, g, o, _f );
break;
case 5: 
switch( ops.length )
{
case 2: 
_a = rev( ops[1],e,s,g,o,_f );
return should_pass_type_info?[_a]:[wh.rv(_a)];
return [_a];
break;
case 1: 
return [];
break;
default:
_a = rev( ops[1],e,s,g,o,_f );
_b = rev( ops[2],e,s,g,o,_f );
_a.push( 
should_pass_type_info ?
_b :
wh.rv( _b )
);
return _a;
break;
}
break;
case 6:
_a = rev(ops[1],e,s,g,o);
var ap = o.ap;
_ta = wh.hn(_a)==='h';
_aa = _ta ? wh.rv(_a) : _a;
o.is_affected |= _ta;
if( should_pass_type_info )
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return _ta ? wh.nh(undefined, 'e') : undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return (_ta || _tb) ? wh.nh(undefined, 'e') : undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return (_ta || _tb) ? (_td ? _d : wh.nh(_d, 'e')) : _d;
}
else
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return _td ? wh.rv(_d) : _d;
}
case 7: 
switch(ops[1][0])
{
case 11:
o.is_affected |= wh.hn(g)==='h';
return g;
case 3:
_s = wh.rv( s );
_e = wh.rv( e );
_b = ops[1][1];
if (g && g.f && g.f.hasOwnProperty(_b) )
{
_a = g.f;
o.ap = true;
}
else
{
_a = _s && _s.hasOwnProperty(_b) ? 
s : (_e && _e.hasOwnProperty(_b) ? e : undefined );
}
if( should_pass_type_info )
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
_d = _ta && !_td ? wh.nh(_d,'e') : _d;
return _d;
}
}
else
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
return wh.rv(_d);
}
}
return undefined;
}
break;
case 8: 
_a = {};
_a[ops[1]] = rev(ops[2],e,s,g,o,_f);
return _a;
break;
case 9: 
_a = rev(ops[1],e,s,g,o,_f);
_b = rev(ops[2],e,s,g,o,_f);
function merge( _a, _b, _ow )
{
var ka, _bbk;
_ta = wh.hn(_a)==='h';
_tb = wh.hn(_b)==='h';
_aa = wh.rv(_a);
_bb = wh.rv(_b);
for(var k in _bb)
{
if ( _ow || !_aa.hasOwnProperty(k) )
{
_aa[k] = should_pass_type_info ? (_tb ? wh.nh(_bb[k],'e') : _bb[k]) : wh.rv(_bb[k]);
}
}
return _a;
}
var _c = _a
var _ow = true
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
_a = _b
_b = _c
_ow = false
}
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
var _r = {}
return merge( merge( _r, _a, _ow ), _b, _ow );
}
else
return merge( _a, _b, _ow );
break;
case 10:
_a = rev(ops[1],e,s,g,o,_f);
_a = should_pass_type_info ? _a : wh.rv( _a );
return _a ;
break;
case 12:
var _r;
_a = rev(ops[1],e,s,g,o);
if ( !o.ap )
{
return should_pass_type_info && wh.hn(_a)==='h' ? wh.nh( _r, 'f' ) : _r;
}
var ap = o.ap;
_b = rev(ops[2],e,s,g,o,_f);
o.ap = ap;
_ta = wh.hn(_a)==='h';
_tb = _ca(_b);
_aa = wh.rv(_a);	
_bb = wh.rv(_b); snap_bb=$gdc(_bb,"nv_");
try{
_r = typeof _aa === "function" ? $gdc(_aa.apply(null, snap_bb)) : undefined;
} catch (e){
e.message = e.message.replace(/nv_/g,"");
e.stack = e.stack.substring(0,e.stack.indexOf("\n", e.stack.lastIndexOf("at nv_")));
e.stack = e.stack.replace(/\snv_/g," "); 
e.stack = $gstack(e.stack);	
if(g.debugInfo)
{
e.stack += "\n "+" "+" "+" at "+g.debugInfo[0]+":"+g.debugInfo[1]+":"+g.debugInfo[2];
console.error(e);
}
_r = undefined;
}
return should_pass_type_info && (_tb || _ta) ? wh.nh( _r, 'f' ) : _r;
}
}
else
{
if( op === 3 || op === 1) return ops[1];
else if( op === 11 ) 
{
var _a='';
for( var i = 1 ; i < ops.length ; i++ )
{
var xp = wh.rv(rev(ops[i],e,s,g,o,_f));
_a += typeof(xp) === 'undefined' ? '' : xp;
}
return _a;
}
}
}
function wrapper( ops, e, s, g, o, newap )
{
if( ops[0] == '11182016' )
{
g.debugInfo = ops[2];
return rev( ops[1], e, s, g, o, newap );
}
else
{
g.debugInfo = null;
return rev( ops, e, s, g, o, newap );
}
}
return wrapper;
}
gra=$gwrt(true); 
grb=$gwrt(false); 
function TestTest( expr, ops, e,s,g, expect_a, expect_b, expect_affected )
{
{
var o = {is_affected:false};
var a = gra( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_a )
|| o.is_affected != expect_affected )
{
console.warn( "A. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_a ) + ", " + expect_affected + " is expected" );
}
}
{
var o = {is_affected:false};
var a = grb( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_b )
|| o.is_affected != expect_affected )
{
console.warn( "B. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_b ) + ", " + expect_affected + " is expected" );
}
}
}

function wfor( to_iter, func, env, _s, global, father, itemname, indexname, keyname )
{
var _n = wh.hn( to_iter ) === 'n'; 
var scope = wh.rv( _s ); 
var has_old_item = scope.hasOwnProperty(itemname);
var has_old_index = scope.hasOwnProperty(indexname);
var old_item = scope[itemname];
var old_index = scope[indexname];
var full = Object.prototype.toString.call(wh.rv(to_iter));
var type = full[8]; 
if( type === 'N' && full[10] === 'l' ) type = 'X'; 
var _y;
if( _n )
{
if( type === 'A' ) 
{
var r_iter_item;
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
r_iter_item = wh.rv(to_iter[i]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i = 0;
var r_iter_item;
for( var k in to_iter )
{
scope[itemname] = to_iter[k];
scope[indexname] = _n ? k : wh.nh(k, 'h');
r_iter_item = wh.rv(to_iter[k]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env,scope,_y,global );
i++;
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env,scope,_y,global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < to_iter ; i++ )
{
scope[itemname] = i;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
else
{
var r_to_iter = wh.rv(to_iter);
var r_iter_item, iter_item;
if( type === 'A' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = r_to_iter[i];
iter_item = wh.hn(iter_item)==='n' ? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item
scope[indexname] = _n ? i : wh.nh(i, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i=0;
for( var k in r_to_iter )
{
iter_item = r_to_iter[k];
iter_item = wh.hn(iter_item)==='n'? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item;
scope[indexname] = _n ? k : wh.nh(k, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y=_v(key);
_(father,_y);
func( env, scope, _y, global );
i++
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = wh.nh(r_to_iter[i],'h');
scope[itemname] = iter_item;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < r_to_iter ; i++ )
{
iter_item = wh.nh(i,'h');
scope[itemname] = iter_item;
scope[indexname]= _n ? i : wh.nh(i,'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
if(has_old_item)
{
scope[itemname]=old_item;
}
else
{
delete scope[itemname];
}
if(has_old_index)
{
scope[indexname]=old_index;
}
else
{
delete scope[indexname];
}
}

function _ca(o)
{ 
if ( wh.hn(o) == 'h' ) return true;
if ( typeof o !== "object" ) return false;
for(var i in o){ 
if ( o.hasOwnProperty(i) ){
if (_ca(o[i])) return true;
}
}
return false;
}
function _da( node, attrname, opindex, raw, o )
{
var isaffected = false;
var value = $gdc( raw, "", 2 );
if ( o.ap && value && value.constructor===Function ) 
{
attrname = "$wxs:" + attrname; 
node.attr["$gdc"] = $gdc;
}
if ( o.is_affected || _ca(raw) ) 
{
node.n.push( attrname );
node.raw[attrname] = raw;
}
node.attr[attrname] = value;
}
function _r( node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _rz( z, node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _o( opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _oz( z, opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _1( opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _1z( z, opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _2( opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1( opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}
function _2z( z, opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1z( z, opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}


function _m(tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_r(tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}
function _mz(z,tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_rz(z, tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}

var nf_init=function(){
if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){
nf_init_Object();nf_init_Function();nf_init_Array();nf_init_String();nf_init_Boolean();nf_init_Number();nf_init_Math();nf_init_Date();nf_init_RegExp();
}
if(typeof __WXML_GLOBAL__!=="undefined") __WXML_GLOBAL__.wxs_nf_init=true;
};
var nf_init_Object=function(){
Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"})
Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return "[object Object]"}})
}
var nf_init_Function=function(){
Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"})
Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length;},set:function(){}});
Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return "[function Function]"}})
}
var nf_init_Array=function(){
Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join();}})
Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(s){
s=undefined==s?',':s;
var r="";
for(var i=0;i<this.length;++i){
if(0!=i) r+=s;
if(null==this[i]||undefined==this[i]) r+='';	
else if(typeof this[i]=='function') r+=this[i].nv_toString();
else if(typeof this[i]=='object'&&this[i].nv_constructor==="Array") r+=this[i].nv_join();
else r+=this[i].toString();
}
return r;
}})
Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"})
Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat})
Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop})
Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push})
Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse})
Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift})
Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice})
Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort})
Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice})
Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift})
Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf})
Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf})
Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every})
Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some})
Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach})
Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map})
Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter})
Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce})
Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight})
Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_String=function(){
Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"})
Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString})
Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf})
Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt})
Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt})
Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat})
Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf})
Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf})
Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare})
Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match})
Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace})
Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search})
Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice})
Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split})
Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring})
Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase})
Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase})
Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase})
Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase})
Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim})
Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_Boolean=function(){
Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"})
Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString})
Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})
}
var nf_init_Number=function(){
Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE})
Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE})
Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY})
Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY})
Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"})
Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString})
Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString})
Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf})
Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed})
Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential})
Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})
}
var nf_init_Math=function(){
Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E})
Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10})
Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2})
Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E})
Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E})
Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI})
Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2})
Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2})
Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs})
Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos})
Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin})
Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan})
Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2})
Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil})
Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos})
Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp})
Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor})
Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log})
Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max})
Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min})
Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow})
Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random})
Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round})
Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin})
Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt})
Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})
}
var nf_init_Date=function(){
Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"})
Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse})
Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC})
Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now})
Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString})
Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString})
Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString})
Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString})
Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString})
Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString})
Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf})
Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime})
Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear})
Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear})
Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth})
Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth})
Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate})
Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate})
Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay})
Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay})
Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours})
Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours})
Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes})
Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes})
Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds})
Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds})
Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds})
Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset})
Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime})
Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds})
Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds})
Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds})
Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes})
Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes})
Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours})
Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours})
Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate})
Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate})
Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth})
Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth})
Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear})
Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear})
Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString})
Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString})
Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})
}
var nf_init_RegExp=function(){
Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"})
Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec})
Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test})
Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString})
Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex;},set:function(v){this.lastIndex=v;}});
}
nf_init();
var nv_getDate=function(){var args=Array.prototype.slice.call(arguments);args.unshift(Date);return new(Function.prototype.bind.apply(Date, args));}
var nv_getRegExp=function(){var args=Array.prototype.slice.call(arguments);args.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp, args));}
var nv_console={}
nv_console.nv_log=function(){var res="WXSRT:";for(var i=0;i<arguments.length;++i)res+=arguments[i]+" ";console.log(res);}
var nv_parseInt = parseInt, nv_parseFloat = parseFloat, nv_isNaN = isNaN, nv_isFinite = isFinite, nv_decodeURI = decodeURI, nv_decodeURIComponent = decodeURIComponent, nv_encodeURI = encodeURI, nv_encodeURIComponent = encodeURIComponent;
function $gdc(o,p,r) {
o=wh.rv(o);
if(o===null||o===undefined) return o;
if(typeof o==="string"||typeof o==="boolean"||typeof o==="number") return o;
if(o.constructor===Object){
var copy={};
for(var k in o)
if(Object.prototype.hasOwnProperty.call(o,k))
if(undefined===p) copy[k.substring(3)]=$gdc(o[k],p,r);
else copy[p+k]=$gdc(o[k],p,r);
return copy;
}
if(o.constructor===Array){
var copy=[];
for(var i=0;i<o.length;i++) copy.push($gdc(o[i],p,r));
return copy;
}
if(o.constructor===Date){
var copy=new Date();
copy.setTime(o.getTime());
return copy;
}
if(o.constructor===RegExp){
var f="";
if(o.global) f+="g";
if(o.ignoreCase) f+="i";
if(o.multiline) f+="m";
return (new RegExp(o.source,f));
}
if(r&&typeof o==="function"){
if ( r == 1 ) return $gdc(o(),undefined, 2);
if ( r == 2 ) return o;
}
return null;
}
var nv_JSON={}
nv_JSON.nv_stringify=function(o){
JSON.stringify(o);
return JSON.stringify($gdc(o));
}
nv_JSON.nv_parse=function(o){
if(o===undefined) return undefined;
var t=JSON.parse(o);
return $gdc(t,'nv_');
}

function _af(p, a, r, c){
p.extraAttr = {"t_action": a, "t_rawid": r };
if ( typeof(c) != 'undefined' ) p.extraAttr.t_cid = c;
}

function _ai(i,p,e,me,r,c){var x=_grp(p,e,me);if(x)i.push(x);else{i.push('');_wp(me+':import:'+r+':'+c+': Path `'+p+'` not found from `'+me+'`.')}}
function _grp(p,e,me){if(p[0]!='/'){var mepart=me.split('/');mepart.pop();var ppart=p.split('/');for(var i=0;i<ppart.length;i++){if( ppart[i]=='..')mepart.pop();else if(!ppart[i]||ppart[i]=='.')continue;else mepart.push(ppart[i]);}p=mepart.join('/');}if(me[0]=='.'&&p[0]=='/')p='.'+p;if(e[p])return p;if(e[p+'.wxml'])return p+'.wxml';}
function _gd(p,c,e,d){if(!c)return;if(d[p][c])return d[p][c];for(var x=e[p].i.length-1;x>=0;x--){if(e[p].i[x]&&d[e[p].i[x]][c])return d[e[p].i[x]][c]};for(var x=e[p].ti.length-1;x>=0;x--){var q=_grp(e[p].ti[x],e,p);if(q&&d[q][c])return d[q][c]}var ii=_gapi(e,p);for(var x=0;x<ii.length;x++){if(ii[x]&&d[ii[x]][c])return d[ii[x]][c]}for(var k=e[p].j.length-1;k>=0;k--)if(e[p].j[k]){for(var q=e[e[p].j[k]].ti.length-1;q>=0;q--){var pp=_grp(e[e[p].j[k]].ti[q],e,p);if(pp&&d[pp][c]){return d[pp][c]}}}}
function _gapi(e,p){if(!p)return [];if($gaic[p]){return $gaic[p]};var ret=[],q=[],h=0,t=0,put={},visited={};q.push(p);visited[p]=true;t++;while(h<t){var a=q[h++];for(var i=0;i<e[a].ic.length;i++){var nd=e[a].ic[i];var np=_grp(nd,e,a);if(np&&!visited[np]){visited[np]=true;q.push(np);t++;}}for(var i=0;a!=p&&i<e[a].ti.length;i++){var ni=e[a].ti[i];var nm=_grp(ni,e,a);if(nm&&!put[nm]){put[nm]=true;ret.push(nm);}}}$gaic[p]=ret;return ret;}
var $ixc={};function _ic(p,ent,me,e,s,r,gg){var x=_grp(p,ent,me);ent[me].j.push(x);if(x){if($ixc[x]){_wp('-1:include:-1:-1: `'+p+'` is being included in a loop, will be stop.');return;}$ixc[x]=true;try{ent[x].f(e,s,r,gg)}catch(e){}$ixc[x]=false;}else{_wp(me+':include:-1:-1: Included path `'+p+'` not found from `'+me+'`.')}}
function _w(tn,f,line,c){_wp(f+':template:'+line+':'+c+': Template `'+tn+'` not found.');}function _ev(dom){var changed=false;delete dom.properities;delete dom.n;if(dom.children){do{changed=false;var newch = [];for(var i=0;i<dom.children.length;i++){var ch=dom.children[i];if( ch.tag=='virtual'){changed=true;for(var j=0;ch.children&&j<ch.children.length;j++){newch.push(ch.children[j]);}}else { newch.push(ch); } } dom.children = newch; }while(changed);for(var i=0;i<dom.children.length;i++){_ev(dom.children[i]);}} return dom; }
function _tsd( root )
{
if( root.tag == "wx-wx-scope" ) 
{
root.tag = "virtual";
root.wxCkey = "11";
root['wxScopeData'] = root.attr['wx:scope-data'];
delete root.n;
delete root.raw;
delete root.generics;
delete root.attr;
}
for( var i = 0 ; root.children && i < root.children.length ; i++ )
{
_tsd( root.children[i] );
}
return root;
}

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
var z=__WXML_GLOBAL__.ops_set.$gwx_wx4550a456696a513a || [];
function gz$gwx_wx4550a456696a513a_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_1)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_1
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_1);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_1
}
function gz$gwx_wx4550a456696a513a_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_2)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_2
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_2);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_2
}
function gz$gwx_wx4550a456696a513a_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_3)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_3
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'contentList']])
Z([3,'index'])
Z([3,'content-item'])
Z([[7],[3,'index']])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'chunk']],[3,'length']],[1,0]])
Z([3,'chunkIndex'])
Z([3,'chapInfo'])
Z([[6],[[7],[3,'item']],[3,'chunk']])
Z(z[5])
Z([3,'tapAudioItem'])
Z([a,[3,'audio-item '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'contentList']],[3,'length']],[1,1]]],[[2,'==='],[[7],[3,'chunkIndex']],[[2,'-'],[[6],[[6],[[7],[3,'item']],[3,'chunk']],[3,'length']],[1,1]]]],[1,'no-border'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'currentAudioChapterId']],[[6],[[7],[3,'chapInfo']],[3,'chapterId']]],[1,'audio-choose'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'chapInfo']],[3,'enableListen']],[1,''],[1,'no-audio']]])
Z([[6],[[7],[3,'chapInfo']],[3,'chapterId']])
Z([[6],[[7],[3,'chapInfo']],[3,'enableListen']])
Z([[2,'==='],[[7],[3,'currentAudioChapterId']],[[6],[[7],[3,'chapInfo']],[3,'chapterId']]])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_3);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_3
}
function gz$gwx_wx4550a456696a513a_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_4)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_4
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tapContainer'])
Z([3,'playback-rate-container'])
Z([[7],[3,'playbackRateList']])
Z([3,'index'])
Z([3,'selectRate'])
Z([3,'playback-rate-item playback-rate-divider'])
Z([[7],[3,'item']])
Z([[2,'==='],[[7],[3,'playbackRate']],[[7],[3,'item']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_4);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_4
}
function gz$gwx_wx4550a456696a513a_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_5)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_5
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hideBottomConfig']])
Z([[2,'!'],[[7],[3,'showPlayer']]])
Z([[7],[3,'showListenBtn']])
Z([3,'tapListen'])
Z([3,'listen-btn'])
Z([a,[3,'background-image: url('],[[7],[3,'listenBg']],[3,');']])
Z([[7],[3,'showGuide']])
Z([a,[3,'audio-player '],[[2,'?:'],[[7],[3,'showPlayer']],[1,'player-show'],[1,'player-hidden']]])
Z([[7],[3,'showPlayer']])
Z([[7],[3,'bookId']])
Z([[7],[3,'playStatus']])
Z([3,'#191919'])
Z([3,'rgba(0,0,0,0.06)'])
Z([3,'sliderChange'])
Z([3,'sliderChanging'])
Z(z[11])
Z([3,'audio-slider-block'])
Z([1,true])
Z([3,'audioSlider'])
Z([[7],[3,'maxStep']])
Z([3,'36'])
Z([3,'18'])
Z([a,[[7],[3,'stepTime']],[3,'/'],[[7],[3,'maxStepTime']]])
Z([3,'140'])
Z([1,false])
Z([3,'6'])
Z([3,'3'])
Z(z[17])
Z([[7],[3,'step']])
Z([[7],[3,'allChapterList']])
Z([3,'tapChapterAudio'])
Z([[7],[3,'currentAudioChapterId']])
Z(z[10])
Z([[7],[3,'showContent']])
Z([[7],[3,'stepPercent']])
Z([[7],[3,'targetOrder']])
Z([[7],[3,'useShortHeight']])
Z([[7],[3,'windowHeight']])
Z([3,'changePlaybackRate'])
Z([3,'closePlaybackRateSetting'])
Z([[7],[3,'playbackRate']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_5);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_5
}
function gz$gwx_wx4550a456696a513a_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_6)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_6
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_6);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_6
}
function gz$gwx_wx4550a456696a513a_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_7)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_7
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_7);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_7
}
function gz$gwx_wx4550a456696a513a_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_8)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_8
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hideBookContents'])
Z([[6],[[7],[3,'dragScroll']],[3,'dragEnd']])
Z(z[1])
Z([[6],[[7],[3,'dragScroll']],[3,'dragMoving']])
Z([a,[3,'modal '],[[7],[3,'animate']]])
Z([[2,'!'],[[7],[3,'showCurrentDialog']]])
Z([3,'noAction'])
Z([a,[3,'modal-main '],z[4][2]])
Z([a,[3,'background-color: '],[[6],[[7],[3,'selfThemeConfig']],[1,'background-color']],[3,';']])
Z(z[6])
Z([3,'book-content-detail'])
Z([3,'scroll-wrap scroll-wrap-container'])
Z([[7],[3,'quickScrollShow']])
Z([3,'scrollChange'])
Z([a,[3,'scroll-wrap scroll-wrap-'],[[7],[3,'scrollType']]])
Z([3,'bookScroll'])
Z([[7],[3,'scrollTop']])
Z([3,'true'])
Z([1,false])
Z([[7],[3,'contentPageList']])
Z([3,'index'])
Z([a,[3,'content-page content-page-'],[[6],[[7],[3,'themeConfig']],[3,'name']]])
Z([[7],[3,'index']])
Z([[2,'&&'],[[2,'>='],[[7],[3,'index']],[[2,'-'],[[7],[3,'currentPageId']],[1,1]]],[[2,'<='],[[7],[3,'index']],[[2,'+'],[[7],[3,'currentPageId']],[1,1]]]])
Z([3,'contentIndex'])
Z([3,'contentInfo'])
Z([[6],[[7],[3,'item']],[3,'chapterList']])
Z([[6],[[7],[3,'contentInfo']],[3,'isVolume']])
Z([[2,'==='],[[6],[[7],[3,'themeConfig']],[3,'name']],[1,'black']])
Z([3,'goToChapter'])
Z([a,[3,'chapter-item-dark '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'contentInfo']],[3,'chapterId']],[[7],[3,'currentChapterId']]],[1,'chapter-choose-dark'],[1,'']]])
Z([[6],[[7],[3,'contentInfo']],[3,'chapterId']])
Z([[6],[[7],[3,'contentInfo']],[3,'chapterUrl']])
Z([[2,'==='],[[6],[[7],[3,'contentInfo']],[3,'chapterId']],[[7],[3,'currentChapterId']]])
Z(z[29])
Z([a,[3,'chapter-item  '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'contentInfo']],[3,'chapterId']],[[7],[3,'currentChapterId']]],[1,'chapter-choose'],[1,'']]])
Z(z[31])
Z(z[32])
Z(z[33])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_8);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_8
}
function gz$gwx_wx4550a456696a513a_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_9)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_9
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_9);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_9
}
function gz$gwx_wx4550a456696a513a_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_10)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_10
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_10);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_10
}
function gz$gwx_wx4550a456696a513a_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_11)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_11
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_11);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_11
}
function gz$gwx_wx4550a456696a513a_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_12)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_12
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_12);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_12
}
function gz$gwx_wx4550a456696a513a_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_13)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_13
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_13);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_13
}
function gz$gwx_wx4550a456696a513a_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_14)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_14
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_14);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_14
}
function gz$gwx_wx4550a456696a513a_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_15)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_15
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'click'])
Z([a,[[2,'?:'],[[7],[3,'length']],[1,'custom-delete-active'],[1,'custom-delete-unactive']],[3,' custom-delete-btn']])
Z([[7],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_15);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_15
}
function gz$gwx_wx4550a456696a513a_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_16)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_16
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'clickClose'])
Z([3,'mask'])
Z([[2,'!'],[[7],[3,'showDialog']]])
Z([3,'noAction'])
Z([a,[3,'content animation-'],[[7],[3,'animate']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_16);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_16
}
function gz$gwx_wx4550a456696a513a_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_17)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_17
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_17);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_17
}
function gz$gwx_wx4550a456696a513a_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_18)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_18
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'book'])
Z([[7],[3,'bookList']])
Z([3,'book.bookId'])
Z([3,'onBookClick'])
Z(z[1])
Z([[6],[[7],[3,'book']],[3,'bookId']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'book']],[3,'collected']])
Z(z[6])
Z([[6],[[7],[3,'book']],[3,'cate3Name']])
Z(z[6])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_18);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_18
}
function gz$gwx_wx4550a456696a513a_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_19)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_19
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,''])
Z([3,'background'])
Z([[7],[3,'imageUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_19);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_19
}
function gz$gwx_wx4550a456696a513a_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_20)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_20
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_20);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_20
}
function gz$gwx_wx4550a456696a513a_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_21)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_21
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSearchBarConfirm'])
Z([a,[3,'nav-bar-search '],[[2,'?:'],[[7],[3,'isMMP']],[1,'mmp-search-width'],[1,'wx-search-width']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'swiperList']],[[2,'>'],[[6],[[7],[3,'swiperList']],[3,'length']],[1,0]]],[[6],[[7],[3,'swiperList']],[1,0]]],[[6],[[6],[[7],[3,'swiperList']],[1,0]],[3,'query']]])
Z([[7],[3,'autoplay']])
Z([3,'swiperChange'])
Z([1,true])
Z([a,[3,'nav-bar-search-swiper '],[[2,'?:'],[[7],[3,'isMMP']],[1,'mmp-swiper-width'],[1,'wx-swiper-width']]])
Z([[7],[3,'duration']])
Z([[7],[3,'interval']])
Z(z[5])
Z([[7],[3,'swiperList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'query']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_21);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_21
}
function gz$gwx_wx4550a456696a513a_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_22)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_22
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'compVisible']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_22);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_22
}
function gz$gwx_wx4550a456696a513a_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_23)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_23
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_23);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_23
}
function gz$gwx_wx4550a456696a513a_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_24)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_24
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_24);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_24
}
function gz$gwx_wx4550a456696a513a_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_25)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_25
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_25);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_25
}
function gz$gwx_wx4550a456696a513a_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_26)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_26
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_26);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_26
}
function gz$gwx_wx4550a456696a513a_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_27)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_27
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_27);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_27
}
function gz$gwx_wx4550a456696a513a_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_28)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_28
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_28);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_28
}
function gz$gwx_wx4550a456696a513a_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_29)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_29
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_29);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_29
}
function gz$gwx_wx4550a456696a513a_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_30)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_30
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'showComponent']],[[7],[3,'isSkeleton']]])
Z([3,'recommend-book'])
Z([[7],[3,'isSkeleton']])
Z([3,'bookIndex'])
Z([3,'bookInfo'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,1]],[1,2]],[1,3]],[1,4]],[1,5]]])
Z(z[3])
Z([3,'recommend-book-view'])
Z([1,true])
Z([[2,'>'],[[6],[[7],[3,'recommendBookList']],[3,'length']],[1,0]])
Z([[7],[3,'recommendBookList']])
Z([3,'index'])
Z([3,'recommend-book-list'])
Z([[7],[3,'index']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'length']],[1,0]])
Z(z[3])
Z(z[4])
Z([[7],[3,'item']])
Z(z[3])
Z([3,'onClickRecommendBook'])
Z([[7],[3,'bookInfo']])
Z(z[7])
Z([[6],[[7],[3,'bookInfo']],[3,'bookId']])
Z([[6],[[7],[3,'bookInfo']],[3,'index']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_30);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_30
}
function gz$gwx_wx4550a456696a513a_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_31)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_31
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showComp']])
Z([3,'book-container'])
Z([3,'handleClickTitle'])
Z([3,'title-area'])
Z([[7],[3,'subTitle']])
Z([[7],[3,'bookList']])
Z([3,'bookId'])
Z([3,'handleClickBook'])
Z([3,'book-item'])
Z([[7],[3,'index']])
Z([a,[3,'margin-right: '],[[2,'?:'],[[7],[3,'bookFixed']],[1,'0'],[1,'24rpx']]])
Z([[6],[[7],[3,'item']],[3,'tagUrl']])
Z([[6],[[7],[3,'item']],[3,'isBlur']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_31);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_31
}
function gz$gwx_wx4550a456696a513a_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_32)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_32
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'dataShow']])
Z([[7],[3,'bookList']])
Z([3,'bookId'])
Z([3,'handleViewNovel'])
Z([3,'bookshelf-item-container'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'isBlur']])
Z([[7],[3,'isSkeleton']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_32);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_32
}
function gz$gwx_wx4550a456696a513a_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_33)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_33
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isSkeleton']]])
Z([[6],[[7],[3,'bookInfo']],[3,'score']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_33);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_33
}
function gz$gwx_wx4550a456696a513a_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_34)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_34
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_34);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_34
}
function gz$gwx_wx4550a456696a513a_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_35)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_35
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rank-list'])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'rankBookGroup']],[3,'length']],[1,0]],[[2,'>'],[[7],[3,'rankBookCount']],[1,0]]])
Z([3,'groupIndex'])
Z([3,'bookList'])
Z([[7],[3,'rankBookGroup']])
Z([[2,'>'],[[6],[[7],[3,'bookList']],[3,'length']],[1,0]])
Z([[7],[3,'bookList']])
Z([3,'index'])
Z([3,'onClickRankBook'])
Z([[7],[3,'item']])
Z([3,'rank-book-item'])
Z([[6],[[7],[3,'item']],[3,'bookId']])
Z([[6],[[7],[3,'item']],[3,'collected']])
Z([[2,'-'],[[6],[[7],[3,'item']],[3,'rank']],[1,1]])
Z([[6],[[7],[3,'item']],[3,'rank']])
Z([[7],[3,'rankBookRequestFail']])
Z([3,'https://p0.meituan.net/travelcube/a6a94d8a4671e770555122e797f93a8240773.png'])
Z([3,'请检查网络设置或稍后重试'])
Z([3,'加载失败'])
Z([3,'134'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_35);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_35
}
function gz$gwx_wx4550a456696a513a_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_36)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_36
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bottom-config-wrap'])
Z([[2,'!'],[[7],[3,'showConfig']]])
Z([a,[3,'background-color: '],[[6],[[7],[3,'selfThemeConfig']],[1,'setterColor']],[3,';']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isMMP']]],[[7],[3,'hideBookContentPanel']]])
Z([[7],[3,'sliderMax']])
Z([[6],[[7],[3,'selfThemeConfig']],[3,'sliderActiveColor']])
Z([[6],[[7],[3,'selfThemeConfig']],[3,'sliderBgColor']])
Z([3,'showOriginPoint'])
Z([3,'changeContent'])
Z([3,'dragSlider'])
Z([[6],[[7],[3,'selfThemeConfig']],[3,'sliderBlockColor']])
Z([[7],[3,'blockSize']])
Z([3,'content-scroll'])
Z([3,'contentSlider'])
Z(z[4])
Z([[6],[[7],[3,'selfThemeConfig']],[3,'sliderOriginColor']])
Z([1,true])
Z([[7],[3,'sliderValue']])
Z([a,[3,'theme-wrap '],[[2,'?:'],[[2,'&&'],[[7],[3,'validMode']],[[2,'>'],[[6],[[7],[3,'validMode']],[3,'length']],[1,0]]],[1,'add-height'],[1,'']]])
Z([[2,'!'],[[7],[3,'setVisible']]])
Z(z[5])
Z(z[6])
Z([3,'changePhoneLight'])
Z(z[22])
Z(z[10])
Z(z[11])
Z([3,'slider-light'])
Z([1,100])
Z(z[15])
Z([[7],[3,'phoneLight']])
Z([[2,'&&'],[[7],[3,'validMode']],[[2,'>'],[[6],[[7],[3,'validMode']],[3,'length']],[1,0]]])
Z([3,'changeSetVisivle'])
Z([3,'config-btn'])
Z([[7],[3,'showSetRedDot']])
Z([3,'goToChapterById'])
Z([3,'goToCover'])
Z([3,'hideBookContents'])
Z([3,'triggerSendReport'])
Z([[7],[3,'authorName']])
Z([[7],[3,'coverImageUrl']])
Z([[7],[3,'bookName']])
Z([[7],[3,'currentChapterId']])
Z([[7],[3,'hideBookContentPanel']])
Z([[7],[3,'readingPercent']])
Z([[7],[3,'selfThemeConfig']])
Z([[7],[3,'updateInfo']])
Z([[7],[3,'volumeList']])
Z([[7],[3,'windowWidth']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_36);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_36
}
function gz$gwx_wx4550a456696a513a_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_37)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_37
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isHasUnfinishTask']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_37);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_37
}
function gz$gwx_wx4550a456696a513a_38(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_38)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_38
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_38=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_38);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_38
}
function gz$gwx_wx4550a456696a513a_39(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_39)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_39
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_39=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_39);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_39
}
function gz$gwx_wx4550a456696a513a_40(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_40)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_40
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_40=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'book-info'])
Z([3,'book-rating'])
Z([[6],[[7],[3,'bookInfo']],[3,'score']])
Z(z[2])
Z([[7],[3,'isWaiTouNewCustomerHit']])
Z([3,'book-tags'])
Z([[2,'&&'],[[6],[[7],[3,'bookInfo']],[3,'cate3Name']],[[2,'>'],[[6],[[6],[[7],[3,'bookInfo']],[3,'cate3Name']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'bookInfo']],[3,'tag']],[[2,'>'],[[6],[[6],[[7],[3,'bookInfo']],[3,'tag']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_40);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_40
}
function gz$gwx_wx4550a456696a513a_41(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_41)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_41
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_41=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_41);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_41
}
function gz$gwx_wx4550a456696a513a_42(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_42)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_42
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_42=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_42);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_42
}
function gz$gwx_wx4550a456696a513a_43(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_43)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_43
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_43=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'drag']],[3,'dragEnd']])
Z(z[0])
Z([[6],[[7],[3,'drag']],[3,'dragMoving']])
Z([3,'slider-light'])
Z([a,[3,'--height: '],[[2,'||'],[[7],[3,'sliderLineHeight']],[1,32]],[3,'rpx; --radius: '],[[2,'||'],[[7],[3,'sliderLineRadius']],[1,16]],[3,'rpx;']])
Z([[2,'&&'],[[7],[3,'showOriginPoint']],[[6],[[7],[3,'originData']],[3,'show']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_43);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_43
}
function gz$gwx_wx4550a456696a513a_44(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_44)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_44
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_44=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeModal'])
Z([3,'mask-bg'])
Z([3,'stopBuble'])
Z([3,'model'])
Z([3,'book-list'])
Z([3,'index'])
Z([3,'book'])
Z([[7],[3,'bookList']])
Z(z[5])
Z([3,'onBookClick'])
Z([3,'book-view'])
Z([[7],[3,'book']])
Z([3,'book-info'])
Z([[6],[[7],[3,'book']],[3,'cate2Name']])
Z([3,'book-cate'])
Z([[2,'==='],[[6],[[7],[3,'book']],[3,'bookStatus']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'book']],[3,'bookStatus']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'book']],[3,'bookStatus']],[1,3]])
Z([[6],[[7],[3,'book']],[3,'score']])
Z([[2,'&&'],[[6],[[7],[3,'bookList']],[3,'length']],[[2,'==='],[[7],[3,'showStopNewUserBackType']],[1,'stay']]])
Z([[2,'==='],[[7],[3,'showStopNewUserBackType']],[1,'stay']])
Z([[2,'==='],[[7],[3,'showStopNewUserBackType']],[1,'leave']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_44);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_44
}
function gz$gwx_wx4550a456696a513a_45(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_45)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_45
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_45=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'compVisible']])
Z([[7],[3,'popoverVisible']])
Z([3,'onClickCapsulePopover'])
Z([[2,'?:'],[[7],[3,'isWx']],[1,'task-capsule-popover-container-wx'],[1,'task-capsule-popover-container']])
Z([[2,'?:'],[[7],[3,'isWx']],[1,'right: -37rpx'],[[2,'?:'],[[2,'!'],[[7],[3,'playTaskCapsuleAnimation']]],[1,'right: -20rpx'],[1,'']]])
Z([[2,'!'],[[7],[3,'playTaskCapsuleAnimation']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_45);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_45
}
function gz$gwx_wx4550a456696a513a_46(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_46)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_46
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_46=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_46);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_46
}
function gz$gwx_wx4550a456696a513a_47(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_47)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_47
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_47=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_47);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_47
}
function gz$gwx_wx4550a456696a513a_48(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_48)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_48
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_48=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_48);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_48
}
function gz$gwx_wx4550a456696a513a_49(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_49)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_49
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_49=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showAside']],[[2,'!'],[[7],[3,'userClickedCloseBtn']]]],[[7],[3,'welfareVisible']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_49);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_49
}
function gz$gwx_wx4550a456696a513a_50(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_50)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_50
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_50=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_50);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_50
}
function gz$gwx_wx4550a456696a513a_51(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_51)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_51
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_51=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'high-score-container'])
Z([a,[3,'padding-top:'],[[7],[3,'navHeight']],[3,'px;']])
Z([[2,'!'],[[7],[3,'isEdit']]])
Z([[7],[3,'showNoData']])
Z([[6],[[7],[3,'noDataTips']],[3,'image']])
Z([[6],[[7],[3,'noDataTips']],[3,'subTitle']])
Z([[6],[[7],[3,'noDataTips']],[3,'title']])
Z([[2,'==='],[[6],[[7],[3,'noDataTips']],[3,'type']],[1,'requestError']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_51);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_51
}
function gz$gwx_wx4550a456696a513a_52(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_52)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_52
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_52=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'history-container'])
Z([a,[3,'padding-top:'],[[2,'?:'],[[7],[3,'isMMP']],[[7],[3,'navHeight']],[[2,'+'],[[7],[3,'navHeight']],[1,32]]],[3,'px;']])
Z([[2,'!'],[[7],[3,'isEdit']]])
Z([3,'idx'])
Z([3,'bookListData'])
Z([[7],[3,'bookList']])
Z([[7],[3,'idx']])
Z([[7],[3,'bookListData']])
Z([[6],[[7],[3,'item']],[3,'bookId']])
Z([[2,'?:'],[[7],[3,'isEdit']],[1,'selectBook'],[1,'goBookDetail']])
Z([3,'history-booklist-item-container'])
Z(z[8])
Z([[6],[[7],[3,'item']],[3,'collected']])
Z(z[6])
Z([[7],[3,'index']])
Z([3,'history-booklist-item-content'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[1,2]])
Z([[6],[[7],[3,'item']],[3,'readTime']])
Z([3,'history-booklist-item-extra'])
Z([[7],[3,'isEdit']])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[1,2]],[[2,'!'],[[7],[3,'isEdit']]]])
Z([3,'remove'])
Z([[6],[[7],[3,'selectedBooks']],[3,'length']])
Z(z[19])
Z([[7],[3,'showNoData']])
Z([[6],[[7],[3,'noDataTips']],[3,'image']])
Z([[6],[[7],[3,'noDataTips']],[3,'subTitle']])
Z([[6],[[7],[3,'noDataTips']],[3,'title']])
Z([[2,'==='],[[6],[[7],[3,'noDataTips']],[3,'type']],[1,'requestError']])
Z([3,'modalCancel'])
Z([3,'modalConfirm'])
Z([[7],[3,'showModal']])
Z([3,'确定删除所选书籍吗？'])
Z([3,'offShelfModalCancel'])
Z(z[30])
Z([[7],[3,'showOffShelfModal']])
Z([3,'抱歉，本书因版权到期已下架要从书架中删除吗？'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_52);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_52
}
function gz$gwx_wx4550a456696a513a_53(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_53)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_53
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_53=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'bookshelf-container '],[[2,'?:'],[[7],[3,'showNoData']],[1,'container-nodata-background'],[1,'']]])
Z([3,'nav-bar'])
Z([a,[3,'height: '],[[7],[3,'menuHeight']],[3,'px;']])
Z([[2,'!'],[[7],[3,'isEdit']]])
Z([3,'nav-title-box'])
Z([a,z[2][1],z[2][2],z[2][3]])
Z([[7],[3,'isMMP']])
Z(z[3])
Z(z[6])
Z([3,'nav-edit-area-mmp'])
Z([a,z[2][1],z[2][2],z[2][3]])
Z(z[3])
Z([[2,'==='],[[7],[3,'channel']],[1,'dp']])
Z([3,'onNavMoreBtnClick'])
Z([3,'nav-more-btn-mmp'])
Z([[7],[3,'showUpdatePushGuide']])
Z([[7],[3,'showNavMenuReddot']])
Z([[7],[3,'showNavMenu']])
Z([3,'onUpdatePushBtnClick'])
Z([3,'nav-menu-item-mmp'])
Z([[7],[3,'showUpdatePushReddot']])
Z(z[6])
Z(z[3])
Z([[2,'!'],[[7],[3,'showNoData']]])
Z([3,'check-box-group'])
Z([3,'idx'])
Z([3,'bookListData'])
Z([[7],[3,'bookList']])
Z([[7],[3,'idx']])
Z([[7],[3,'bookListData']])
Z([[6],[[7],[3,'item']],[3,'bookId']])
Z([[2,'?:'],[[2,'!'],[[7],[3,'isEdit']]],[1,'goBookDetail'],[1,'selectBook']])
Z([a,[3,'bookshelf-item-container '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,2]],[1,'bookshelf-booklist-unshelf'],[1,'']]])
Z(z[30])
Z(z[28])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'status']])
Z([[7],[3,'isEdit']])
Z([[6],[[7],[3,'item']],[3,'subText']])
Z(z[3])
Z([3,'remove'])
Z([[6],[[7],[3,'selectedBooks']],[3,'length']])
Z(z[37])
Z([[7],[3,'showNoData']])
Z([[6],[[7],[3,'noDataTips']],[3,'image']])
Z([[6],[[7],[3,'noDataTips']],[3,'subTitle']])
Z([[6],[[7],[3,'noDataTips']],[3,'title']])
Z([[2,'==='],[[6],[[7],[3,'noDataTips']],[3,'type']],[1,'noData']])
Z([[2,'==='],[[6],[[7],[3,'noDataTips']],[3,'type']],[1,'requestError']])
Z([3,'modalCancel'])
Z([3,'modalConfirm'])
Z([[7],[3,'showModal']])
Z([3,'确定删除所选书籍吗？'])
Z([3,'offShelfModalCancel'])
Z(z[50])
Z([[7],[3,'showOffShelfModal']])
Z([3,'抱歉，本书因版权到期已下架要从书架中删除吗？'])
Z([3,'reportAsideMC'])
Z([[7],[3,'navHeight']])
Z([3,'bookShelf'])
Z([[2,'!'],[[7],[3,'showTabBar']]])
Z([[2,'!'],[[7],[3,'userLogin']]])
Z([3,'triggerLxReport'])
Z([[7],[3,'showLeaveModal']])
Z([3,'onHideLeaveModal'])
Z([3,'onClickModalBackBtn'])
Z([[7],[3,'showUpdatePushModal']])
Z([3,'closeUpdatePushModal'])
Z([[7],[3,'token']])
Z([[2,'||'],[[7],[3,'signModalVisible']],[[7],[3,'subscribeModalVisible']]])
Z([[7],[3,'sceneTaskModalVisible']])
Z([[7],[3,'sceneTaskAmount']])
Z([3,'closeSceneTaskModal'])
Z(z[70])
Z([3,'mine'])
Z([1,false])
Z([3,'stayModal'])
Z([[7],[3,'showSceneTaskSubscribe']])
Z([3,'c_mtnovel_yj0x52a6'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_53);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_53
}
function gz$gwx_wx4550a456696a513a_54(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_54)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_54
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_54=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isError']]])
Z([3,'subIndex'])
Z([[7],[3,'tasteData']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'subCate']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'subCate']],[3,'length']],[1,0]]],[[2,'!=='],[[2,'%'],[[6],[[6],[[7],[3,'item']],[3,'subCate']],[3,'length']],[1,3]],[1,0]]])
Z([3,'https://p0.meituan.net/travelcube/a6a94d8a4671e770555122e797f93a8240773.png'])
Z([3,'请检查网络设置或稍后重试'])
Z([3,'加载失败'])
Z([3,'300'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_54);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_54
}
function gz$gwx_wx4550a456696a513a_55(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_55)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_55
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_55=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onHideTaste'])
Z([3,'trigerNavBack'])
Z([[7],[3,'fmpStartTimeForTaste']])
Z([[7],[3,'selectTasteAttach']])
Z([[2,'!=='],[[7],[3,'currentPage']],[1,'bookstore']])
Z([3,'triggerSendReport'])
Z([3,'store-container'])
Z([3,'triggerLxReport'])
Z([3,'triggerPerformanceReport'])
Z([3,'triggerTabChange'])
Z([[7],[3,'novelScene']])
Z([[7],[3,'rankBookRefreshTag']])
Z([[7],[3,'tabRefreshTag']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isHighScoreCardShow']],[[2,'!'],[[7],[3,'highScoreBookRequestFail']]]],[[6],[[7],[3,'highScoreBookList']],[3,'length']]])
Z([3,'goBookHighScore'])
Z(z[7])
Z([[7],[3,'currentTabTitle']])
Z([[7],[3,'highScoreBookList']])
Z([[7],[3,'highScoreGlobalId']])
Z(z[10])
Z([3,'recommend-book'])
Z([[2,'?:'],[[2,'>'],[[6],[[7],[3,'recommendBookList']],[3,'length']],[1,0]],[1,''],[1,'height: 600rpx']])
Z([[2,'>'],[[6],[[7],[3,'recommendBookList']],[3,'length']],[1,0]])
Z([[7],[3,'recommendBookList']])
Z([3,'index'])
Z([3,'recommend-book-list'])
Z([[7],[3,'index']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'length']],[1,0]])
Z([3,'bookIndex'])
Z([3,'bookInfo'])
Z([[7],[3,'item']])
Z(z[28])
Z([3,'onClickRecommendBook'])
Z([[7],[3,'bookInfo']])
Z([3,'recommend-book-view'])
Z([[6],[[7],[3,'bookInfo']],[3,'bookId']])
Z([[6],[[7],[3,'bookInfo']],[3,'collected']])
Z([[6],[[7],[3,'bookInfo']],[3,'index']])
Z([[7],[3,'recommendBookRequestFail']])
Z([[7],[3,'nodataImageUrl']])
Z([3,'请检查网络设置或稍后重试'])
Z([3,'加载失败'])
Z([3,'134'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'currentPage']],[1,'bookstore']],[[7],[3,'showReadingBanner']]])
Z([[7],[3,'bannerInfo']])
Z([3,'bannerMcUpload'])
Z([3,'clearBanner'])
Z([3,'jumpToReaderInComp'])
Z(z[7])
Z([3,'tab-bar'])
Z([3,'reportAsideMC'])
Z([[7],[3,'navHeight']])
Z([3,'novelIndex'])
Z([[7],[3,'showReadingBanner']])
Z([[7],[3,'showLeaveModal']])
Z([3,'onHideLeaveModal'])
Z([3,'onClickModalBackBtn'])
Z([3,'triggerLxUpload'])
Z(z[10])
Z([[7],[3,'listenAlbumVisible']])
Z([1,950])
Z([1,false])
Z([3,'audio-player'])
Z([[7],[3,'listenPageInfo']])
Z(z[60])
Z(z[61])
Z([[7],[3,'showPlayerAndInit']])
Z([1,'white'])
Z([[7],[3,'sceneTaskModalVisible']])
Z([[7],[3,'sceneTaskAmount']])
Z([3,'closeSceneTaskModal'])
Z(z[68])
Z([3,'mine'])
Z(z[61])
Z([3,'stayModal'])
Z([3,'c_mtnovel_ht799rn0'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_55);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_55
}
function gz$gwx_wx4550a456696a513a_56(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_56)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_56
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_56=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_56);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_56
}
function gz$gwx_wx4550a456696a513a_57(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_57)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_57
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_57=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_57);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_57
}
function gz$gwx_wx4550a456696a513a_58(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_58)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_58
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_58=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_58);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_58
}
function gz$gwx_wx4550a456696a513a_59(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_59)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_59
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_59=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_59);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_59
}
function gz$gwx_wx4550a456696a513a_60(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_60)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_60
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_60=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_60);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_60
}
function gz$gwx_wx4550a456696a513a_61(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_61)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_61
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_61=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isBookValid']])
Z([[7],[3,'isMMP']])
Z([[7],[3,'canShare']])
Z([[2,'==='],[[7],[3,'readingMode']],[[6],[[7],[3,'READING_MODE']],[3,'vertical']]])
Z([[7],[3,'hasLoad']])
Z([3,'nav-capsule-area nav-capsule-area-wx'])
Z([[2,'!'],[[7],[3,'isUserLoginValid']]])
Z([[7],[3,'bookId']])
Z([[7],[3,'globalId']])
Z([[7],[3,'themeConfig']])
Z([[7],[3,'audioPlayerShow']])
Z([3,'triggerSendReport'])
Z([3,'triggerTokenInvalid'])
Z(z[7])
Z([[6],[[7],[3,'themeConfig']],[3,'name']])
Z([3,'getCouponInfo'])
Z([3,'saveTaskInfo'])
Z([3,'sendCoupon'])
Z([3,'showCouponTaskEvent'])
Z(z[12])
Z([[7],[3,'customHeight']])
Z([[7],[3,'getGuideTag']])
Z(z[1])
Z([[7],[3,'novelScene']])
Z(z[9])
Z(z[3])
Z([3,'changeBottomConfigVisible'])
Z([3,'reader-container'])
Z([a,[3,'padding-top: '],[[2,'?:'],[[7],[3,'showCover']],[1,'88rpx'],[[2,'+'],[[7],[3,'contentPadding']],[1,'px']]],[3,';background-color: '],[[6],[[7],[3,'themeConfig']],[1,'background-color']]])
Z([3,'viewScroll'])
Z([3,'scroll-wrap'])
Z([[7],[3,'scrollIntoViewId']])
Z([[7],[3,'scrollTop']])
Z([3,'true'])
Z([3,'scroll-view-content'])
Z([[7],[3,'showCover']])
Z([[2,'&&'],[[7],[3,'chapterContent']],[[2,'>'],[[6],[[7],[3,'chapterContent']],[3,'length']],[1,0]]])
Z(z[1])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[12])
Z(z[20])
Z(z[21])
Z([[2,'==='],[[7],[3,'readingMode']],[[6],[[7],[3,'READING_MODE']],[3,'horizontal']]])
Z(z[1])
Z(z[23])
Z(z[9])
Z([[7],[3,'sliderInfoIsVisible']])
Z([[7],[3,'showGuide']])
Z([3,'addToShelfWithSubs'])
Z([3,'changeContent'])
Z([3,'changeWhiteBlackTheme'])
Z([3,'configDialogChange'])
Z([3,'dragSlider'])
Z([3,'changeFontSize'])
Z([3,'goToChapterById'])
Z([3,'goToCover'])
Z([3,'goToNextChapterInConfig'])
Z([3,'goToPrevChapterInConfig'])
Z([3,'hideRedDot'])
Z([3,'readerOriginPoint'])
Z([3,'changeThemeFromConfig'])
Z(z[11])
Z([3,'changeTurnEvent'])
Z(z[7])
Z([[7],[3,'collected']])
Z([[7],[3,'contentPadding']])
Z([[7],[3,'currentChapterId']])
Z([[7],[3,'turn']])
Z([[7],[3,'fontSize']])
Z([3,'readerConfig'])
Z([[7],[3,'nextChapterExist']])
Z([[7],[3,'prevChapterExist']])
Z([[7],[3,'readingPercent']])
Z([[7],[3,'shelfTop']])
Z([[2,'!'],[[7],[3,'hideBottomConfig']]])
Z([[7],[3,'showSetRedDot']])
Z([[7],[3,'sliderMax']])
Z([[7],[3,'sliderValue']])
Z(z[9])
Z([[7],[3,'windowWidth']])
Z([[7],[3,'networkError']])
Z([3,'pageRefresh'])
Z([3,'navBack'])
Z([3,'重试'])
Z(z[20])
Z([[7],[3,'customTop']])
Z([3,'网络连接失败，请稍后重试~'])
Z([3,'网络连接失败'])
Z(z[1])
Z([[7],[3,'statusBarHeight']])
Z(z[85])
Z(z[85])
Z(z[20])
Z(z[88])
Z(z[1])
Z(z[92])
Z([[7],[3,'showHookModal']])
Z([[7],[3,'hookModalBackgroundImageUrl']])
Z([3,'hideHookModal'])
Z([[7],[3,'hookModalCancelText']])
Z([[7],[3,'hookModalConfirmText']])
Z([[7],[3,'hookModalImageUrl']])
Z([[7],[3,'hookModalJumpUrl']])
Z(z[23])
Z(z[99])
Z([[7],[3,'hookModalSubTitle']])
Z([[7],[3,'hookModalTitle']])
Z([[7],[3,'typeForLx']])
Z([[7],[3,'showTaskOfCoin']])
Z([[7],[3,'taskIdKey']])
Z([[7],[3,'ttzqEnv']])
Z([[7],[3,'showCouponModal']])
Z([[7],[3,'awardInfo']])
Z([3,'closeCouponModal'])
Z(z[15])
Z([3,'triggerLxReport'])
Z([[7],[3,'showCouponTask']])
Z([[7],[3,'activityId']])
Z([3,'hideCouponTask'])
Z(z[118])
Z([[7],[3,'curTaskId']])
Z([[7],[3,'currentTime']])
Z(z[23])
Z([[7],[3,'remainingTime']])
Z([[7],[3,'showSwipeGuide']])
Z([[7],[3,'enableListen']])
Z([[7],[3,'allChapterList']])
Z([[7],[3,'audioStartChapterId']])
Z([[7],[3,'authorName']])
Z([3,'onClickAddToShelf'])
Z([3,'checkListenGuide'])
Z([3,'goToChapterForAudio'])
Z([3,'listenWordUpdate'])
Z([3,'recordAudioModeStatus'])
Z([3,'recordAudioPlayerStatus'])
Z([3,'recordUserAction'])
Z([3,'triggerAutoTurnPage'])
Z([3,'triggerLxReportForListen'])
Z([3,'triggerReportEveryTime'])
Z(z[7])
Z([[7],[3,'bookName']])
Z([[7],[3,'bookStatusText']])
Z(z[67])
Z([[7],[3,'coverImageUrl']])
Z([[7],[3,'currentChapterInfo']])
Z([[7],[3,'hideBottomConfig']])
Z([3,'audio-player'])
Z(z[45])
Z(z[49])
Z(z[79])
Z(z[92])
Z(z[14])
Z([[7],[3,'ttsSentence']])
Z([[7],[3,'showAddToShelfModal']])
Z(z[132])
Z([3,'closeAddToShelfModal'])
Z(z[11])
Z([[7],[3,'bookHeat']])
Z(z[143])
Z(z[23])
Z([[7],[3,'showLeaveModal']])
Z([3,'closeLeaveModal'])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_61);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_61
}
function gz$gwx_wx4550a456696a513a_62(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_62)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_62
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_62=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'welfare-area-container'])
Z([[2,'?:'],[[7],[3,'isTabPage']],[1,''],[1,'min-height: 100vh;']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'isTabPage',[[7],[3,'isTabPage']]],[[8],'navStyleBg',[[7],[3,'navStyleBg']]]],[[8],'navHeight',[[7],[3,'navHeight']]]],[[8],'menuHeight',[[7],[3,'menuHeight']]]],[[8],'menuTop',[[7],[3,'menuTop']]]],[[8],'showErrorPage',[[7],[3,'showErrorPage']]]])
Z([3,'navBar'])
Z([[7],[3,'showErrorPage']])
Z([[7],[3,'compVisible']])
Z([3,'closeErrorPageObserver'])
Z([3,'lxReportWithCtx'])
Z([3,'openRuleModal'])
Z([3,'openWithdrawModal'])
Z([3,'refreshCoinAmount'])
Z([3,'refreshPageData'])
Z([3,'setFMPEndTime'])
Z([[7],[3,'coinAmount']])
Z([[7],[3,'equalMoney']])
Z([[7],[3,'isTabPage']])
Z([[7],[3,'refreshKey']])
Z(z[5])
Z([3,'welfare'])
Z(z[5])
Z(z[6])
Z(z[7])
Z([3,'openSceneTaskModal'])
Z(z[9])
Z(z[10])
Z(z[11])
Z([3,'triggerPerformanceReport'])
Z([3,'updateSceneTaskAmount'])
Z([3,'updateShareInfo'])
Z(z[15])
Z(z[16])
Z([3,'closeWithdrawModal'])
Z(z[7])
Z(z[10])
Z(z[11])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z([[7],[3,'withdrawModalVisible']])
Z([[7],[3,'sceneTaskModalVisible']])
Z([[7],[3,'sceneTaskAmount']])
Z([3,'closeSceneTaskModal'])
Z(z[40])
Z([3,'mine'])
Z(z[15])
Z([3,'stayModal'])
Z([[7],[3,'showSceneTaskSubscribe']])
Z([3,'c_mtnovel_nztcclp6'])
Z([[9],[[8],'ruleList',[[7],[3,'ruleList']]],[[8],'ruleModalVisible',[[7],[3,'ruleModalVisible']]]])
Z([3,'ruleModal'])
Z(z[3])
Z(z[50])
Z([[7],[3,'ruleModalVisible']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_62);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_62
}
function gz$gwx_wx4550a456696a513a_63(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_63)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_63
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_63=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showNoticeBanner']],[[7],[3,'noticeBannerText']]])
Z([3,'sign-container'])
Z([[7],[3,'signModalVisible']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'coinFlyAnimation',[[7],[3,'coinFlyAnimation']]],[[8],'cardType',[[7],[3,'cardType']]]],[[8],'bookList',[[7],[3,'bookList']]]],[[8],'modalSubscribeButtonVisible',[[7],[3,'modalSubscribeButtonVisible']]]],[[8],'modalTitle',[[7],[3,'modalTitle']]]],[[8],'subscribeButtonTitle',[[7],[3,'subscribeButtonTitle']]]])
Z([3,'signModal'])
Z([3,'sign-section'])
Z([[7],[3,'showErrorSection']])
Z([[7],[3,'allowSubscribe']])
Z([3,'onClickSignBtn'])
Z([3,'award-list'])
Z([[7],[3,'showSkeleton']])
Z([[7],[3,'awardList']])
Z([3,'index'])
Z([[10],[[7],[3,'item']]])
Z([3,'award'])
Z([[2,'||'],[[7],[3,'signModalVisible']],[[7],[3,'subscribeModalVisible']]])
Z([3,'preventBubble'])
Z([3,'sign-area-mask'])
Z([[7],[3,'subscribeModalVisible']])
Z([[9],[[8],'platform',[[7],[3,'platform']]],[[8],'channel',[[7],[3,'channel']]]])
Z([3,'subscribeModal'])
Z(z[14])
Z([[2,'&&'],[[7],[3,'bubbleLink']],[[7],[3,'extAwardAmount']]])
Z(z[4])
Z([3,'sign-modal-container'])
Z([[7],[3,'coinFlyAnimation']])
Z([3,'coinFlyAnimiation'])
Z([[7],[3,'modalTitle']])
Z([[7],[3,'modalSubscribeButtonVisible']])
Z(z[20])
Z([[2,'==='],[[7],[3,'platform']],[1,'iOS']])
Z(z[26])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_63);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_63
}
function gz$gwx_wx4550a456696a513a_64(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_64)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_64
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_64=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showSkeleton']])
Z([3,'task-skeleton'])
Z([[8],'showProcess',[1,true]])
Z(z[1])
Z([[7],[3,'showErrorSection']])
Z([[2,'&&'],[[7],[3,'newUserTaskList']],[[2,'>'],[[6],[[7],[3,'newUserTaskList']],[3,'length']],[1,0]]])
Z([[7],[3,'newUserTaskList']])
Z([3,'index'])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'DEFAULT_TASK_ICON',[[7],[3,'DEFAULT_TASK_ICON']]]],[[8],'COIN_ICON',[[7],[3,'COIN_ICON']]]],[[8],'RECEIVED_ICON',[[7],[3,'RECEIVED_ICON']]]],[[8],'index',[[7],[3,'index']]]],[[8],'userLogin',[[7],[3,'userLogin']]]])
Z([3,'task'])
Z([[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'newUserTaskList']],[3,'length']],[1,1]]])
Z([[2,'&&'],[[7],[3,'normalTaskList']],[[2,'>'],[[6],[[7],[3,'normalTaskList']],[3,'length']],[1,0]]])
Z([[7],[3,'normalTaskList']])
Z(z[7])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'DEFAULT_TASK_ICON',[[7],[3,'DEFAULT_TASK_ICON']]]],[[8],'COIN_ICON',[[7],[3,'COIN_ICON']]]],[[8],'RECEIVED_ICON',[[7],[3,'RECEIVED_ICON']]]],[[8],'index',[[7],[3,'index']]]],[[8],'userLogin',[[7],[3,'userLogin']]]])
Z(z[9])
Z([[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'normalTaskList']],[3,'length']],[1,1]]])
Z([[7],[3,'sceneTaskModalVisible']])
Z([[7],[3,'sceneTaskAmount']])
Z([3,'closeSceneTaskModal'])
Z(z[17])
Z([3,'mine'])
Z([[7],[3,'isTabPage']])
Z([3,'guideModal'])
Z([3,'c_mtnovel_nztcclp6'])
Z([[7],[3,'settingModalVisible']])
Z([[8],'iOS',[[7],[3,'iOS']]])
Z([3,'settingGuideModal'])
Z(z[1])
Z([[4],[[5],[[5],[[5],[1,0]],[1,1]],[1,2]]])
Z(z[7])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,0]],[[7],[3,'showProcess']]])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z(z[9])
Z([3,'task-container task-observer'])
Z([[7],[3,'index']])
Z([[7],[3,'type']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'inStages']]],[[7],[3,'amount']]])
Z([[7],[3,'inStages']])
Z([[7],[3,'steps']])
Z(z[7])
Z([[9],[[9],[[10],[[7],[3,'item']]],[[8],'COIN_ICON',[[7],[3,'COIN_ICON']]]],[[8],'RECEIVED_ICON',[[7],[3,'RECEIVED_ICON']]]])
Z([3,'taskStage'])
Z(z[42])
Z([[7],[3,'canReceive']])
Z(z[27])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_64);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_64
}
function gz$gwx_wx4550a456696a513a_65(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_65)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_65
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_65=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'withdrawModalVisible']])
Z([3,'prevent'])
Z([3,'withdraw-area-mask'])
Z([3,'withdraw-area-modal'])
Z([3,'exchange-area'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'cashList']],[3,'length']],[1,0]],[1,'height: 325px;'],[1,'']])
Z([[2,'&&'],[[7],[3,'cashList']],[[2,'>'],[[6],[[7],[3,'cashList']],[3,'length']],[1,0]]])
Z([[7],[3,'cashList']])
Z([3,'index'])
Z([[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'cash'])
Z([[7],[3,'loading']])
Z([[7],[3,'isTabPage']])
Z([[7],[3,'modalVisible']])
Z(z[10])
Z([3,'onOpenModal'])
Z([3,'exchange-cash-item cash-mv'])
Z([[7],[3,'action']])
Z([[7],[3,'disabled']])
Z([[7],[3,'index']])
Z([[7],[3,'toastMsg']])
Z([[2,'?:'],[[2,'>'],[[7],[3,'index']],[1,2]],[1,'margin-top: 48rpx;'],[1,'']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,0]],[[2,'==='],[[7],[3,'type']],[1,2]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_65);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_65
}
function gz$gwx_wx4550a456696a513a_66(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_66)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_66
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_66=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'detail-container'])
Z([[2,'&&'],[[7],[3,'recordList']],[[2,'>'],[[6],[[7],[3,'recordList']],[3,'length']],[1,0]]])
Z([[9],[[9],[[8],'recordList',[[7],[3,'recordList']]],[[8],'detailType',[[7],[3,'detailType']]]],[[8],'showLoading',[[7],[3,'showLoading']]]])
Z([3,'list'])
Z([[7],[3,'hasShownAll']])
Z([[7],[3,'failModal']])
Z(z[3])
Z(z[1])
Z([3,'record'])
Z([[7],[3,'recordList']])
Z([3,'index'])
Z(z[8])
Z([1,'border-bottom: 2rpx solid #f5f5f5'])
Z([[2,'==='],[[7],[3,'detailType']],[1,1]])
Z([[2,'>'],[[6],[[7],[3,'record']],[3,'amount']],[1,0]])
Z([[2,'==='],[[7],[3,'detailType']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_66);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_66
}
function gz$gwx_wx4550a456696a513a_67(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_67)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_67
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_67=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'componentVisible']])
Z([3,'triggerPerformanceReport'])
Z([1,true])
Z([3,'triggerLxReport'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_67);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_67
}
function gz$gwx_wx4550a456696a513a_68(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_68)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_68
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_68=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'componentVisible']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_68);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_68
}
function gz$gwx_wx4550a456696a513a_69(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_69)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_69
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_69=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'historySearch'])
Z([[2,'&&'],[[7],[3,'searchHistoryList']],[[2,'>'],[[6],[[7],[3,'searchHistoryList']],[3,'length']],[1,0]]])
Z([3,'history-area'])
Z([[7],[3,'searchHistoryList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'query']])
Z([[2,'==='],[[7],[3,'labelFoldStatus']],[1,'more']])
Z([[2,'==='],[[7],[3,'labelFoldStatus']],[1,'less']])
Z([3,'search-home'])
Z([[9],[[8],'searchHistoryList',[[7],[3,'searchHistoryList']]],[[8],'labelFoldStatus',[[7],[3,'labelFoldStatus']]]])
Z(z[0])
Z([[7],[3,'showLoading']])
Z([[2,'&&'],[[7],[3,'hotwordList']],[[2,'>'],[[6],[[7],[3,'hotwordList']],[3,'length']],[1,0]]])
Z([[7],[3,'hotwordList']])
Z(z[4])
Z(z[5])
Z([[7],[3,'showDeleteModal']])
Z([3,'clickConfirm'])
Z([3,'hideModal'])
Z([3,'delete-modal'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showNetworkError']],[[2,'!'],[[2,'&&'],[[7],[3,'hotwordList']],[[2,'>'],[[6],[[7],[3,'hotwordList']],[3,'length']],[1,0]]]]],[[2,'!'],[[2,'&&'],[[7],[3,'searchHistoryList']],[[2,'>'],[[6],[[7],[3,'searchHistoryList']],[3,'length']],[1,0]]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_69);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_69
}
function gz$gwx_wx4550a456696a513a_70(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_70)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_70
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_70=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'nav-bar'])
Z([a,[3,'height: '],[[7],[3,'menuHeight']],[3,'px;']])
Z([[7],[3,'showDelInput']])
Z([[7],[3,'showSearchButtton']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_70);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_70
}
function gz$gwx_wx4550a456696a513a_71(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_71)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_71
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_71=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_71);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_71
}
function gz$gwx_wx4550a456696a513a_72(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_72)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_72
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_72=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sug-result-list-wrapper'])
Z([[2,'&&'],[[7],[3,'sugWordList']],[[2,'>'],[[6],[[7],[3,'sugWordList']],[3,'length']],[1,0]]])
Z([[7],[3,'sugWordList']])
Z([3,'index'])
Z([3,'onSugItemTap'])
Z([3,'suggest-item'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'sug'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'resultType']],[1,2]])
Z([[7],[3,'showNoData']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_72);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_72
}
function gz$gwx_wx4550a456696a513a_73(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_73)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_73
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_73=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-result-container'])
Z([3,'onDelInputTap'])
Z([3,'onKeyInput'])
Z([3,'onNavBackIconTap'])
Z([3,'onSearchBarConfirm'])
Z([3,'onSearchBarFocused'])
Z([3,'onSearchResultFocusTap'])
Z([[6],[[7],[3,'searchBarData']],[3,'focus']])
Z([[6],[[7],[3,'searchBarData']],[3,'inputValue']])
Z([[7],[3,'options']])
Z([3,'searchResult'])
Z(z[7])
Z([3,'refreshSearchResult'])
Z(z[8])
Z([3,'search'])
Z([[7],[3,'errorPageVisible']])
Z([3,'result-section'])
Z([a,[3,'min-height: calc( 100vh - '],[[2,'*'],[[7],[3,'navHeight']],[1,2]],[3,'px);']])
Z([[7],[3,'showLoading']])
Z([3,'pageIndex'])
Z([3,'pageData'])
Z([[7],[3,'pageDataList']])
Z(z[19])
Z([a,[3,'page-observer page-height-'],[[7],[3,'pageIndex']]])
Z(z[23][2])
Z([[2,'&&'],[[7],[3,'pageData']],[[2,'>'],[[6],[[7],[3,'pageData']],[3,'length']],[1,0]]])
Z([3,'cardIndex'])
Z([3,'card'])
Z([[7],[3,'pageData']])
Z(z[26])
Z([[9],[[9],[[10],[[7],[3,'card']]],[[8],'pageIndex',[[7],[3,'pageIndex']]]],[[8],'cardIndex',[[7],[3,'cardIndex']]]])
Z([3,'bookCard'])
Z([[7],[3,'hasShowAll']])
Z(z[31])
Z([3,'onClickBook'])
Z([3,'book-card-container'])
Z([[7],[3,'cardIndex']])
Z(z[23][2])
Z([[7],[3,'score']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_73);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_73
}
function gz$gwx_wx4550a456696a513a_74(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_74)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_74
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_74=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'before-search-container'])
Z([3,'onDelInputTap'])
Z([3,'onKeyInput'])
Z([3,'onSearchBarConfirm'])
Z([3,'onSearchBarFocused'])
Z([[6],[[7],[3,'searchBarData']],[3,'focus']])
Z([[7],[3,'globalId']])
Z([[6],[[7],[3,'searchBarData']],[3,'inputValue']])
Z([[7],[3,'options']])
Z([3,'searchEdu'])
Z([[6],[[7],[3,'searchBarData']],[3,'placeholder']])
Z([[7],[3,'searchId']])
Z([3,'content-container'])
Z([3,'clickLabelItem'])
Z(z[7])
Z(z[8])
Z(z[10])
Z(z[11])
Z([[7],[3,'source']])
Z(z[7])
Z(z[9])
Z(z[10])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_74);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_74
}
__WXML_GLOBAL__.ops_set.$gwx_wx4550a456696a513a=z;
__WXML_GLOBAL__.ops_init.$gwx_wx4550a456696a513a=true;
var nv_require=function(){var nnm={"m_./components/audio-player/index.wxml:formatRate":np_0,"p_./components/audio-player/moveAlbum.wxs":np_1,"p_./components/bookContent/dragScroll.wxs":np_2,"p_./components/slider/drag.wxs":np_3,"p_./components/welfare-aside/drag.wxs":np_4,"p_./pages/community/bookIntroduction/scroll.wxs":np_5,"p_./pages/community/communityHomepage/scroll.wxs":np_6,"p_./pages/reader/components/chapter-content/longPress.wxs":np_7,"p_./utils/util.dp.wxs":np_8,"p_./utils/util.wxs":np_9,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./components/audio-player/index.wxml']={};
f_['./components/audio-player/index.wxml']['formatRate'] =nv_require("m_./components/audio-player/index.wxml:formatRate");
function np_0(){var nv_module={nv_exports:{}};function nv_getRateText(nv_rate){if (nv_rate === 1){return('语速')} else {return('' + nv_rate + '倍速')}};nv_module.nv_exports = ({nv_getRateText:nv_getRateText,});return nv_module.nv_exports;}

f_['./components/audio-player/moveAlbum.wxs'] = nv_require("p_./components/audio-player/moveAlbum.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_blank = 1;return nv_module.nv_exports;}

f_['./components/bookContent/dragScroll.wxs'] = nv_require("p_./components/bookContent/dragScroll.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_quickScrollDraging = false;var nv_quickSrollTouchStartPageY = null;var nv_quickScrollStartTop = null;var nv_dragQuickTimer = null;function nv_throttle(nv_callback,nv_delay){nv_delay=undefined===nv_delay?300:nv_delay;var nv_time = 0;function nv_func(nv_arg1,nv_arg2,nv_arg3){var nv_now = Date.nv_now();if (nv_now - nv_time > nv_delay){nv_time = nv_now;nv_callback(nv_arg1,nv_arg2,nv_arg3)}};return(nv_func)};function nv_setScrollTop(nv_newVal,nv_ownerInstance,nv_jumpQuickScroll){nv_jumpQuickScroll=undefined===nv_jumpQuickScroll?false:nv_jumpQuickScroll;var nv_state = nv_ownerInstance.nv_getState();var nv_quickScrollMaxTop = nv_state.nv_quickScrollMaxTop;var nv_totalScrollTop = nv_state.nv_totalScrollTop;var nv_scrollTop = nv_state.nv_scrollTop;if (nv_scrollTop !== nv_newVal){nv_scrollTop = nv_newVal;var nv_quickScrollNode = nv_ownerInstance.nv_selectComponent('#quickScroll');if (nv_quickScrollNode && !nv_jumpQuickScroll && nv_totalScrollTop && nv_quickScrollMaxTop){var nv_quickSrollTop = (nv_newVal / nv_totalScrollTop) * nv_quickScrollMaxTop;nv_quickScrollNode.nv_setStyle(({nv_top:nv_quickSrollTop + 'px',}))}}};function nv_volumnListObserve(nv_newVal,nv_oldVal,nv_ownerInstance,nv_instance){var nv_state = nv_ownerInstance.nv_getState();var nv_totalPageHeight = 0;if (nv_newVal && nv_newVal.nv_length > 0){for(var nv_idx = 0;nv_idx < nv_newVal.nv_length;nv_idx += 1){nv_totalPageHeight += (nv_newVal[((nt_0=(nv_idx),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))].nv_pageHeight || 0)};var nv_scrollContainer = nv_ownerInstance.nv_selectComponent('#bookScroll');var nv_quickScrollNode = nv_instance;var nv_scrollRect = nv_scrollContainer.nv_getBoundingClientRect();var nv_quickScrollRect = nv_quickScrollNode.nv_getBoundingClientRect();nv_state.nv_totalScrollTop = nv_totalPageHeight - nv_scrollRect.nv_height;nv_state.nv_quickScrollMaxTop = nv_scrollRect.nv_height - nv_quickScrollRect.nv_height}};function nv_scrollTopObserve(nv_newVal,nv_oldVal,nv_ownerInstance){nv_setScrollTop(nv_newVal,nv_ownerInstance)};function nv_dragScrollEnd(nv_ownerInstance){nv_quickScrollDraging = false;nv_ownerInstance.nv_callMethod('quickScrollTouchEnd');if (nv_dragQuickTimer){nv_ownerInstance.nv_clearTimeout(nv_dragQuickTimer);nv_dragQuickTimer = null}};function nv_dragStart(nv_event,nv_ownerInstance){var nv_quickScrollInstance = nv_event.nv_instance;var nv_quickScrollRect = nv_quickScrollInstance.nv_getBoundingClientRect();var nv_scrollContainer = nv_ownerInstance.nv_selectComponent('#bookScroll');var nv_scrollRect = nv_scrollContainer.nv_getBoundingClientRect();nv_quickScrollDraging = true;nv_quickSrollTouchStartPageY = nv_event.nv_touches[(0)].nv_pageY;nv_quickScrollStartTop = nv_quickScrollRect.nv_top - nv_scrollRect.nv_top;nv_ownerInstance.nv_callMethod('quickScrollTouchStart')};function nv_dragMovingBase(nv_event,nv_ownerInstance){var nv_state = nv_ownerInstance.nv_getState();var nv_quickScrollMaxTop = nv_state.nv_quickScrollMaxTop;var nv_totalScrollTop = nv_state.nv_totalScrollTop;if (nv_quickScrollDraging){var nv_currentPageY = nv_event.nv_touches[(0)].nv_pageY;var nv_offset = nv_currentPageY - nv_quickSrollTouchStartPageY;var nv_newQSTop = Math.nv_max(Math.nv_min(nv_quickScrollStartTop + nv_offset,nv_quickScrollMaxTop),0);var nv_containerScrollTop = (nv_newQSTop / nv_quickScrollMaxTop) * nv_totalScrollTop;var nv_quickScrollNode = nv_ownerInstance.nv_selectComponent('#quickScroll');if (nv_quickScrollNode){nv_quickScrollNode.nv_setStyle(({nv_top:nv_newQSTop + 'px',}))};nv_setScrollTop(nv_containerScrollTop,nv_ownerInstance,true);nv_ownerInstance.nv_callMethod('setScrollTop',nv_containerScrollTop)} else {nv_dragScrollEnd(nv_ownerInstance)}};function nv_dragEnd(nv_evt,nv_ownerInstance){if (!nv_quickScrollDraging){return};var nv_timer = (function (){nv_dragScrollEnd(nv_ownerInstance)});if (nv_ownerInstance.nv_setTimeout){nv_dragQuickTimer = nv_ownerInstance.nv_setTimeout(nv_timer,150)} else {nv_dragScrollEnd(nv_ownerInstance)}};var nv_dragMoving = nv_throttle(nv_dragMovingBase,50);nv_module.nv_exports = ({nv_throttle:nv_throttle,nv_dragStart:nv_dragStart,nv_dragMoving:nv_dragMoving,nv_dragEnd:nv_dragEnd,nv_volumnListObserve:nv_volumnListObserve,nv_scrollTopObserve:nv_scrollTopObserve,});return nv_module.nv_exports;}

f_['./components/bookContent/index.wxml']={};
f_['./components/bookContent/index.wxml']['dragScroll'] =f_['./components/bookContent/dragScroll.wxs'] || nv_require("p_./components/bookContent/dragScroll.wxs");
f_['./components/bookContent/index.wxml']['dragScroll']();

f_['./components/slider/drag.wxs'] = nv_require("p_./components/slider/drag.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_sliderDraging = false;var nv_sliderTouchStartPageX = null;var nv_sliderStartLeft = null;var nv_isFirstOriginDrag = false;function nv_setProcessLeft(nv_val,nv_rectLeft,nv_ownerInstance){var nv_state = nv_ownerInstance.nv_getState();var nv_sliderNode = nv_ownerInstance.nv_selectComponent('#sliderBlock');var nv_sliderActiveNode = nv_ownerInstance.nv_selectComponent('#sliderActive');nv_state.nv_processLeft = nv_val;if (nv_sliderNode){var nv_left = nv_state.nv_useRect ? nv_rectLeft:nv_state.nv_processLeft;nv_sliderNode.nv_setStyle(({nv_left:nv_left + 'px',}))};if (nv_sliderActiveNode){nv_sliderActiveNode.nv_setStyle(({nv_width:nv_state.nv_processLeft + 'px',}))}};function nv_initSlider(nv_ownerInstance){var nv_state = nv_ownerInstance.nv_getState();var nv_sliderContainer = nv_ownerInstance.nv_selectComponent('#sliderWrapper');var nv_maxValue = nv_state.nv_maxValue;var nv_currProcess = nv_state.nv_currProcess || 0;if (nv_sliderContainer){var nv_slicderContainerRect = nv_sliderContainer.nv_getBoundingClientRect();nv_state.nv_sliderContainerWidth = nv_slicderContainerRect.nv_width || nv_state.nv_sliderContainerWidth;var nv_nowProcess = nv_state.nv_sliderContainerWidth * (nv_currProcess / nv_maxValue);nv_nowProcess = typeof nv_nowProcess === 'number' && nv_nowProcess >= 0 ? nv_nowProcess:0;var nv_rectLeft = nv_nowProcess;if (nv_state.nv_useRect){var nv_sliderBlock = nv_ownerInstance.nv_selectComponent('#sliderBlock');var nv_sliderBlockRect = nv_sliderBlock.nv_getBoundingClientRect();nv_state.nv_sliderBlockWidth = nv_sliderBlockRect.nv_width || nv_state.nv_sliderBlockWidth;var nv_halfBlockWidth = nv_state.nv_sliderBlockWidth / 2;nv_rectLeft = (nv_state.nv_sliderContainerWidth - nv_state.nv_sliderBlockWidth) * (nv_currProcess / nv_maxValue) + nv_halfBlockWidth;nv_rectLeft = typeof nv_rectLeft === 'number' && nv_rectLeft >= nv_halfBlockWidth ? nv_rectLeft:nv_halfBlockWidth};if (nv_state.nv_sliderContainerWidth){nv_setProcessLeft(nv_nowProcess,nv_rectLeft,nv_ownerInstance)}}};function nv_calcProcessByEvent(nv_event,nv_ownerInstance){if (nv_event.nv_touches && nv_event.nv_touches.nv_length > 0){var nv_state = nv_ownerInstance.nv_getState();var nv_maxValue = nv_state.nv_maxValue;var nv_sliderContainerWidth = nv_state.nv_sliderContainerWidth;var nv_currentPageX = nv_event.nv_touches[(0)].nv_pageX;var nv_offset = nv_currentPageX - nv_sliderTouchStartPageX;var nv_newBlockLeft = Math.nv_max(Math.nv_min(nv_sliderStartLeft + nv_offset,nv_sliderContainerWidth),0);var nv_nowProcess = Math.nv_round((nv_newBlockLeft / nv_sliderContainerWidth) * nv_maxValue);var nv_newRectLeft = nv_nowProcess;if (nv_state.nv_useRect){var nv_sliderBlockWidth = nv_state.nv_sliderBlockWidth;var nv_halfBlockWidth = nv_sliderBlockWidth / 2;nv_newRectLeft = (nv_sliderContainerWidth - nv_sliderBlockWidth) * (nv_nowProcess / nv_maxValue) + nv_halfBlockWidth};return({nv_newBlockLeft , nv_nowProcess , nv_newRectLeft})};return(null)};function nv_maxObserve(nv_newVal,nv_oldVal,nv_ownerInstance){var nv_state = nv_ownerInstance.nv_getState();nv_state.nv_maxValue = nv_newVal;nv_initSlider(nv_ownerInstance)};function nv_useRectObserve(nv_newVal,nv_oldVal,nv_ownerInstance){var nv_state = nv_ownerInstance.nv_getState();nv_state.nv_useRect = nv_newVal};function nv_disableDragObserve(nv_newVal,nv_oldVal,nv_ownerInstance){var nv_state = nv_ownerInstance.nv_getState();nv_state.nv_disableDrag = nv_newVal};function nv_processObserve(nv_newVal,nv_oldVal,nv_ownerInstance){var nv_state = nv_ownerInstance.nv_getState();if (!nv_state.nv_maxValue){return};nv_state.nv_currProcess = Math.nv_min(nv_newVal,nv_state.nv_maxValue);nv_initSlider(nv_ownerInstance)};function nv_originDataObserve(nv_newVal,nv_oldVal,nv_ownerInstance){var nv_state = nv_ownerInstance.nv_getState();nv_state.nv_originData = nv_newVal};function nv_dragStart(nv_event,nv_ownerInstance){var nv_nowProcess;var nv_state = nv_ownerInstance.nv_getState();var nv_sliderContainerWidth = nv_state.nv_sliderContainerWidth;var nv_maxValue = nv_state.nv_maxValue;if (nv_state.nv_disableDrag){nv_sliderDraging = false;return};if (!nv_sliderContainerWidth){var nv_sliderContainer = nv_ownerInstance.nv_selectComponent('#sliderWrapper');var nv_sliderContainerRect = nv_sliderContainer.nv_getBoundingClientRect();nv_state.nv_sliderContainerWidth = nv_sliderContainerRect.nv_width;nv_sliderContainerWidth = nv_sliderContainerRect.nv_width};nv_sliderDraging = true;nv_sliderTouchStartPageX = nv_event.nv_touches[(0)].nv_pageX;nv_sliderStartLeft = nv_state.nv_processLeft || 0;nv_nowProcess = Math.nv_round((nv_sliderStartLeft / nv_sliderContainerWidth) * nv_maxValue);if (!nv_state.nv_originData.nv_show){nv_ownerInstance.nv_callMethod('sliderShowOriginPoint',({nv_pointLeft:nv_sliderStartLeft,nv_startProcessValue:nv_nowProcess,}))};nv_isFirstOriginDrag = !nv_state.nv_originData.nv_show};function nv_dragMoving(nv_event,nv_ownerInstance){var nv_inhaleOriginPoint = false;if (nv_sliderDraging){var nv_obj = nv_calcProcessByEvent(nv_event,nv_ownerInstance);var nv_state = nv_ownerInstance.nv_getState();var nv_originData = nv_state.nv_originData;var nv_processLeft = nv_state.nv_processLeft || 0;var nv_sliderContainerWidth = nv_state.nv_sliderContainerWidth;var nv_sliderNode = nv_ownerInstance.nv_selectComponent('#sliderBlock');var nv_maxValue = nv_state.nv_maxValue;if (nv_obj){var nv_inhaleOffset = nv_sliderContainerWidth * 0.02;if (nv_originData.nv_show && !nv_isFirstOriginDrag && nv_obj.nv_newBlockLeft >= nv_originData.nv_left - nv_inhaleOffset && nv_obj.nv_newBlockLeft <= nv_originData.nv_left + nv_inhaleOffset){if (nv_processLeft === nv_originData.nv_left){return};nv_obj.nv_newBlockLeft = nv_originData.nv_left;nv_obj.nv_nowProcess = Math.nv_round((nv_obj.nv_newBlockLeft / nv_sliderContainerWidth) * nv_maxValue);nv_inhaleOriginPoint = true};if (nv_sliderNode){nv_setProcessLeft(nv_obj.nv_newBlockLeft,nv_obj.nv_newRectLeft,nv_ownerInstance)};nv_ownerInstance.nv_callMethod('sliderChanging',({nv_value:nv_obj.nv_nowProcess,nv_inhaleOriginPoint:nv_inhaleOriginPoint,}))}}};function nv_dragEnd(nv_event,nv_ownerInstance){if (nv_sliderDraging){var nv_state = nv_ownerInstance.nv_getState();var nv_sliderContainerWidth = nv_state.nv_sliderContainerWidth;var nv_originData = nv_state.nv_originData;var nv_processLeft = nv_state.nv_processLeft || 0;var nv_maxValue = nv_state.nv_maxValue;var nv_nowProcess = Math.nv_round((nv_processLeft / nv_sliderContainerWidth) * nv_maxValue);var nv_inhaleOriginPoint = nv_originData.nv_show && !nv_isFirstOriginDrag && nv_originData.nv_left === nv_processLeft;nv_sliderDraging = false;nv_ownerInstance.nv_callMethod('sliderChange',({nv_value:nv_nowProcess,nv_inhaleOriginPoint:nv_inhaleOriginPoint,}))}};nv_module.nv_exports = ({nv_dragStart:nv_dragStart,nv_dragMoving:nv_dragMoving,nv_dragEnd:nv_dragEnd,nv_processObserve:nv_processObserve,nv_maxObserve:nv_maxObserve,nv_originDataObserve:nv_originDataObserve,nv_useRectObserve:nv_useRectObserve,nv_disableDragObserve:nv_disableDragObserve,});return nv_module.nv_exports;}

f_['./components/slider/index.wxml']={};
f_['./components/slider/index.wxml']['drag'] =f_['./components/slider/drag.wxs'] || nv_require("p_./components/slider/drag.wxs");
f_['./components/slider/index.wxml']['drag']();

f_['./components/welfare-aside/drag.wxs'] = nv_require("p_./components/welfare-aside/drag.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_dragMoveLeftMin = null;var nv_dragMoveLeftMax = null;var nv_dragMoveTopMin = null;var nv_dragMoveTopMax = null;var nv_dragEndLeftMin = null;var nv_dragEndLeftMax = null;var nv_dragEndTopMin = null;var nv_dragEndTopMax = null;var nv_middleWidth = null;var nv_firstTouchPosition = ({nv_x:null,nv_y:null,});var nv_nodePosition = ({nv_left:null,nv_top:null,});function nv_safePositionObserver(nv_newVal){if (nv_newVal){nv_dragMoveLeftMin = nv_newVal.nv_dragMoveLeftMin;nv_dragMoveLeftMax = nv_newVal.nv_dragMoveLeftMax;nv_dragMoveTopMin = nv_newVal.nv_dragMoveTopMin;nv_dragMoveTopMax = nv_newVal.nv_dragMoveTopMax;nv_dragEndLeftMin = nv_newVal.nv_dragEndLeftMin;nv_dragEndLeftMax = nv_newVal.nv_dragEndLeftMax;nv_dragEndTopMin = nv_newVal.nv_dragEndTopMin;nv_dragEndTopMax = nv_newVal.nv_dragEndTopMax;nv_middleWidth = nv_newVal.nv_middleWidth}};function nv_dragStart(nv_event,nv_ownerInstance){var nv_albumNode = nv_ownerInstance.nv_selectComponent('#asideContainer');if (nv_albumNode){var nv_rect = nv_albumNode.nv_getBoundingClientRect();nv_nodePosition.nv_left = nv_rect.nv_left;nv_nodePosition.nv_top = nv_rect.nv_top;var nv_touchItem = nv_event.nv_touches[(0)] || ({});nv_firstTouchPosition.nv_x = nv_touchItem.nv_clientX;nv_firstTouchPosition.nv_y = nv_touchItem.nv_clientY}};function nv_dragMoving(nv_event,nv_ownerInstance){var nv_albumNode = nv_ownerInstance.nv_selectComponent('#asideContainer');if (nv_albumNode){var nv_touchItem = nv_event.nv_touches[(0)] || ({});var nv_currentX = nv_touchItem.nv_clientX;var nv_currentY = nv_touchItem.nv_clientY;var nv_newLeft = nv_currentX - nv_firstTouchPosition.nv_x + nv_nodePosition.nv_left;var nv_newTop = nv_currentY - nv_firstTouchPosition.nv_y + nv_nodePosition.nv_top;if (nv_newLeft >= nv_dragMoveLeftMin && nv_newLeft <= nv_dragMoveLeftMax && nv_newTop >= nv_dragMoveTopMin && nv_newTop <= nv_dragMoveTopMax){nv_albumNode.nv_setStyle(({nv_top:nv_newTop + 'px',nv_left:nv_newLeft + 'px',}))}}};function nv_dragEnd(nv_event,nv_ownerInstance){var nv_albumNode = nv_ownerInstance.nv_selectComponent('#asideContainer');if (nv_albumNode){var nv_touchItem = nv_event.nv_changedTouches[(0)] || ({});var nv_currentX = nv_touchItem.nv_clientX;var nv_currentY = nv_touchItem.nv_clientY;var nv_newLeft = nv_currentX - nv_firstTouchPosition.nv_x + nv_nodePosition.nv_left;var nv_newTop = nv_currentY - nv_firstTouchPosition.nv_y + nv_nodePosition.nv_top;if (nv_newLeft <= nv_middleWidth){nv_newLeft = nv_dragEndLeftMin} else {nv_newLeft = nv_dragEndLeftMax};if (nv_newTop < nv_dragEndTopMin){nv_newTop = nv_dragEndTopMin} else if (nv_newTop > nv_dragEndTopMax){nv_newTop = nv_dragEndTopMax};nv_albumNode.nv_setStyle(({nv_top:nv_newTop + 'px',nv_left:nv_newLeft + 'px',}));nv_ownerInstance.nv_callMethod('updateGlobalAsidePosition',({nv_top:nv_newTop + 'px',nv_left:nv_newLeft + 'px',nv_userDraged:true,}))}};nv_module.nv_exports = ({nv_dragStart:nv_dragStart,nv_dragMoving:nv_dragMoving,nv_dragEnd:nv_dragEnd,nv_safePositionObserver:nv_safePositionObserver,});return nv_module.nv_exports;}

f_['./components/welfare-aside/index.wxml']={};
f_['./components/welfare-aside/index.wxml']['dragModule'] =f_['./components/welfare-aside/drag.wxs'] || nv_require("p_./components/welfare-aside/drag.wxs");
f_['./components/welfare-aside/index.wxml']['dragModule']();

f_['./pages/bookHistory/index.wxml']={};
f_['./pages/bookHistory/index.wxml']['tool'] =f_['./utils/util.wxs'] || nv_require("p_./utils/util.wxs");
f_['./pages/bookHistory/index.wxml']['tool']();

f_['./pages/bookShelf/index.wxml']={};
f_['./pages/bookShelf/index.wxml']['tool'] =f_['./utils/util.wxs'] || nv_require("p_./utils/util.wxs");
f_['./pages/bookShelf/index.wxml']['tool']();

f_['./pages/community/bookIntroduction/scroll.wxs'] = nv_require("p_./pages/community/bookIntroduction/scroll.wxs");
function np_5(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({});return nv_module.nv_exports;}

f_['./pages/community/communityHomepage/scroll.wxs'] = nv_require("p_./pages/community/communityHomepage/scroll.wxs");
function np_6(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({});return nv_module.nv_exports;}

f_['./pages/reader/components/chapter-content/longPress.wxs'] = nv_require("p_./pages/reader/components/chapter-content/longPress.wxs");
function np_7(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({});return nv_module.nv_exports;}

f_['./utils/util.dp.wxs'] = nv_require("p_./utils/util.dp.wxs");
function np_8(){var nv_module={nv_exports:{}};function nv_indexOf(nv_array,nv_value){return(nv_array.nv_indexOf(nv_value))};nv_module.nv_exports.nv_indexOf = nv_indexOf;return nv_module.nv_exports;}

f_['./utils/util.wxs'] = nv_require("p_./utils/util.wxs");
function np_9(){var nv_module={nv_exports:{}};function nv_indexOf(nv_array,nv_value){return(nv_array.nv_indexOf(nv_value))};nv_module.nv_exports.nv_indexOf = nv_indexOf;return nv_module.nv_exports;}

var x=['./components/addToShelfModal/index.wxml','./components/app-subscribe/index.wxml','./components/audio-player/components/audio-content/index.wxml','./components/audio-player/components/playbackRateSelector/index.wxml','./components/audio-player/index.wxml','./components/book-comment-textarea/index.wxml','./components/book-end-recommend/index.wxml','./components/bookContent/index.wxml','./components/bookstoreLeaveModal/index.wxml','./components/cash-task-card/index.wxml','./components/chapter-end-recommend/index.wxml','./components/coupon-guide/index.wxml','./components/coupon-modal/index.wxml','./components/coupon-task/index.wxml','./components/delete-btn/index.wxml','./components/drawer/index.wxml','./components/enterGuideModal/index.wxml','./components/highScoreCard/index.wxml','./components/hookModal/index.wxml','./components/index-add-favorite-btn/index.wxml','./components/index-search-bar/index.wxml','./components/listen-task-capsule/index.wxml','./components/listenCard/index.wxml','./components/login-reminder/index.wxml','./components/modal/index.wxml','./components/newUserWelfareModal/index.wxml','./components/nodata/index.wxml','./components/notValidBook/index.wxml','./components/novel-tab-bar/index.wxml','./components/public/book-feed/index.wxml','./components/public/novel-mine/index.wxml','./components/public/recommend-for-entertainment/index.wxml','./components/public/recommend-list-book-comp/index.wxml','./components/rank-list-book/index.wxml','./components/rank-list/index.wxml','./components/reader-config/index.wxml','./components/readerLeaveModal/index.wxml','./components/reading-area/index.wxml','./components/readingBanner/index.wxml','./components/recommend-list-book/index.wxml','./components/scene-task-modal/index.wxml','./components/select-taste/index.wxml','./components/slider/index.wxml','./components/stopNewUserBackModal/index.wxml','./components/task-capsule/index.wxml','./components/task-of-coin/index.wxml','./components/taskWelfareLimit/index.wxml','./components/updatePushModal/index.wxml','./components/welfare-aside/index.wxml','./custom-tab-bar/index.wxml','./pages/bookHighScore/index.wxml','./pages/bookHistory/index.wxml','./pages/bookShelf/index.wxml','./pages/changeTaste/index.wxml','./pages/index/index.wxml','./pages/inform/index.wxml','./pages/reader/components/audio-listen/index.wxml','./pages/reader/components/audio-volume/index.wxml','./pages/reader/components/bottom-task-modal/index.wxml','./pages/reader/components/cover-book-comment/index.wxml','./pages/reader/index.wxml','./pages/welfareArea/components/base/index.wxml','./pages/welfareArea/components/signArea/index.wxml','./pages/welfareArea/components/taskArea/index.wxml','./pages/welfareArea/components/withdrawArea/index.wxml','./pages/welfareArea/detail/index.wxml','./pages/welfareArea/index/index.wxml','./pages/welfareArea/lite/index.wxml','./search/components/before-search/index.wxml','./search/components/search-bar/index.wxml','./search/components/searchHistoryDeleteModal/index.wxml','./search/components/sug-list/index.wxml','./search/pages/search/index.wxml','./search/pages/searchEdu/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_3()
var oD=_v()
_(r,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_mz(z,'view',['class',2,'id',1],[],hG,cF,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,4,hG,cF,gg)){lK.wxVkey=1
var aL=_v()
_(lK,aL)
var tM=function(bO,eN,oP,gg){
var oR=_mz(z,'view',['bindtap',9,'class',1,'data-chapter-id',2,'data-enable-listen',3],[],bO,eN,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,13,bO,eN,gg)){fS.wxVkey=1
}
var cT=_v()
_(oR,cT)
if(_oz(z,14,bO,eN,gg)){cT.wxVkey=1
}
fS.wxXCkey=1
cT.wxXCkey=1
_(oP,oR)
return oP
}
aL.wxXCkey=2
_2z(z,7,tM,hG,cF,gg,aL,'chapInfo','chunkIndex','chunkIndex')
}
else{lK.wxVkey=2
}
lK.wxXCkey=1
_(oH,oJ)
return oH
}
oD.wxXCkey=2
_2z(z,0,fE,e,s,gg,oD,'item','index','index')
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_4()
var oV=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var cW=_v()
_(oV,cW)
var oX=function(aZ,lY,t1,gg){
var b3=_mz(z,'view',['catchtap',4,'class',1,'id',2],[],aZ,lY,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,7,aZ,lY,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
_(t1,b3)
return t1
}
cW.wxXCkey=2
_2z(z,2,oX,e,s,gg,cW,'item','index','index')
_(r,oV)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_5()
var o6=_n('view')
_rz(z,o6,'hidden',0,e,s,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,1,e,s,gg)){f7.wxVkey=1
var c8=_v()
_(f7,c8)
if(_oz(z,2,e,s,gg)){c8.wxVkey=1
var h9=_mz(z,'view',['bindtap',3,'class',1,'style',2],[],e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,6,e,s,gg)){o0.wxVkey=1
}
o0.wxXCkey=1
_(c8,h9)
}
else{c8.wxVkey=2
}
c8.wxXCkey=1
}
var cAB=_n('view')
_rz(z,cAB,'class',7,e,s,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,8,e,s,gg)){oBB.wxVkey=1
var lCB=_mz(z,'listenTaskCapsule',['bookId',9,'playStatus',1],[],e,s,gg)
_(oBB,lCB)
}
var aDB=_mz(z,'mtSlider',['activeColor',11,'backgroundColor',1,'bindchange',2,'bindchanging',3,'blockColor',4,'class',5,'highlightActive',6,'id',7,'max',8,'rectHeight',9,'rectRadius',10,'rectText',11,'rectWidth',12,'showOriginPoint',13,'sliderLineHeight',14,'sliderLineRadius',15,'useRect',16,'value',17],[],e,s,gg)
_(cAB,aDB)
var tEB=_mz(z,'audio-content',['allChapterList',29,'bind:tapChapterAudio',1,'currentAudioChapterId',2,'playStatus',3,'showContent',4,'stepPercent',5,'targetOrder',6,'useShortHeight',7,'windowHeight',8],[],e,s,gg)
_(cAB,tEB)
var eFB=_mz(z,'playbackRateSelector',['bind:changePlaybackRate',38,'bind:closePlaybackRateSetting',1,'playbackRate',2],[],e,s,gg)
_(cAB,eFB)
oBB.wxXCkey=1
oBB.wxXCkey=3
_(o6,cAB)
f7.wxXCkey=1
_(r,o6)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_7()
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_8()
var oJB=_mz(z,'view',['bindtap',0,'bindtouchcancel',1,'bindtouchend',1,'bindtouchmove',2,'class',3,'hidden',4],[],e,s,gg)
var fKB=_mz(z,'view',['catchtap',6,'class',1,'style',2],[],e,s,gg)
var cLB=_mz(z,'view',['catchtap',9,'class',1],[],e,s,gg)
var hMB=_n('view')
_rz(z,hMB,'class',11,e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,12,e,s,gg)){oNB.wxVkey=1
}
var cOB=_mz(z,'scroll-view',['bindscroll',13,'class',1,'id',2,'scrollTop',3,'scrollY',4,'showScrollbar',5],[],e,s,gg)
var oPB=_v()
_(cOB,oPB)
var lQB=function(tSB,aRB,eTB,gg){
var oVB=_mz(z,'view',['class',21,'id',1],[],tSB,aRB,gg)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,23,tSB,aRB,gg)){xWB.wxVkey=1
var oXB=_v()
_(xWB,oXB)
var fYB=function(h1B,cZB,o2B,gg){
var o4B=_v()
_(o2B,o4B)
if(_oz(z,27,h1B,cZB,gg)){o4B.wxVkey=1
}
else{o4B.wxVkey=2
var l5B=_v()
_(o4B,l5B)
if(_oz(z,28,h1B,cZB,gg)){l5B.wxVkey=1
var a6B=_mz(z,'view',['bindtap',29,'class',1,'data-chapter-id',2,'data-chapter-url',3],[],h1B,cZB,gg)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,33,h1B,cZB,gg)){t7B.wxVkey=1
}
t7B.wxXCkey=1
_(l5B,a6B)
}
else{l5B.wxVkey=2
var e8B=_mz(z,'view',['bindtap',34,'class',1,'data-chapter-id',2,'data-chapter-url',3],[],h1B,cZB,gg)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,38,h1B,cZB,gg)){b9B.wxVkey=1
}
b9B.wxXCkey=1
_(l5B,e8B)
}
l5B.wxXCkey=1
}
o4B.wxXCkey=1
return o2B
}
oXB.wxXCkey=2
_2z(z,26,fYB,tSB,aRB,gg,oXB,'contentInfo','contentIndex','')
}
else{xWB.wxVkey=2
}
xWB.wxXCkey=1
_(eTB,oVB)
return eTB
}
oPB.wxXCkey=2
_2z(z,19,lQB,e,s,gg,oPB,'item','index','index')
_(hMB,cOB)
oNB.wxXCkey=1
_(cLB,hMB)
_(fKB,cLB)
_(oJB,fKB)
_(r,oJB)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_9()
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_10()
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_11()
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_12()
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_13()
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_14()
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_15()
var cGC=_v()
_(r,cGC)
if(_oz(z,0,e,s,gg)){cGC.wxVkey=1
var oHC=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,3,e,s,gg)){lIC.wxVkey=1
}
lIC.wxXCkey=1
_(cGC,oHC)
}
cGC.wxXCkey=1
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_16()
var tKC=_mz(z,'view',['bindtap',0,'class',1,'hidden',1],[],e,s,gg)
var eLC=_mz(z,'view',['catch:tap',3,'class',1],[],e,s,gg)
var bMC=_n('slot')
_(eLC,bMC)
_(tKC,eLC)
_(r,tKC)
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_17()
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_18()
var oPC=_v()
_(r,oPC)
var fQC=function(hSC,cRC,oTC,gg){
var oVC=_mz(z,'view',['bindtap',4,'class',1,'data-book-id',2,'data-book-index',3,'data-collected',4],[],hSC,cRC,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,9,hSC,cRC,gg)){lWC.wxVkey=1
var eZC=_v()
_(lWC,eZC)
if(_oz(z,10,hSC,cRC,gg)){eZC.wxVkey=1
}
eZC.wxXCkey=1
}
var aXC=_v()
_(oVC,aXC)
if(_oz(z,11,hSC,cRC,gg)){aXC.wxVkey=1
}
var tYC=_v()
_(oVC,tYC)
if(_oz(z,12,hSC,cRC,gg)){tYC.wxVkey=1
}
lWC.wxXCkey=1
aXC.wxXCkey=1
tYC.wxXCkey=1
_(oTC,oVC)
return oTC
}
oPC.wxXCkey=2
_2z(z,2,fQC,e,s,gg,oPC,'book','index','book.bookId')
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_19()
var o2C=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var x3C=_v()
_(o2C,x3C)
if(_oz(z,2,e,s,gg)){x3C.wxVkey=1
}
x3C.wxXCkey=1
_(r,o2C)
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_20()
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_21()
var c6C=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,2,e,s,gg)){h7C.wxVkey=1
var o8C=_mz(z,'swiper',['autoplay',3,'bindchange',1,'circular',2,'class',3,'duration',4,'interval',5,'vertical',6],[],e,s,gg)
var c9C=_v()
_(o8C,c9C)
var o0C=function(aBD,lAD,tCD,gg){
var bED=_v()
_(tCD,bED)
if(_oz(z,12,aBD,lAD,gg)){bED.wxVkey=1
}
bED.wxXCkey=1
return tCD
}
c9C.wxXCkey=2
_2z(z,10,o0C,e,s,gg,c9C,'item','index','index')
_(h7C,o8C)
}
else{h7C.wxVkey=2
}
h7C.wxXCkey=1
_(r,c6C)
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_22()
var xGD=_v()
_(r,xGD)
if(_oz(z,0,e,s,gg)){xGD.wxVkey=1
}
xGD.wxXCkey=1
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_23()
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_24()
return r
}
e_[x[23]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_25()
var hKD=_v()
_(r,hKD)
if(_oz(z,0,e,s,gg)){hKD.wxVkey=1
}
hKD.wxXCkey=1
return r
}
e_[x[24]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_26()
return r
}
e_[x[25]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_27()
var oND=_n('slot')
_(r,oND)
return r
}
e_[x[26]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_28()
return r
}
e_[x[27]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_29()
return r
}
e_[x[28]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_30()
var eRD=_v()
_(r,eRD)
if(_oz(z,0,e,s,gg)){eRD.wxVkey=1
var bSD=_n('view')
_rz(z,bSD,'class',1,e,s,gg)
var oTD=_v()
_(bSD,oTD)
if(_oz(z,2,e,s,gg)){oTD.wxVkey=1
var xUD=_v()
_(oTD,xUD)
var oVD=function(cXD,fWD,hYD,gg){
var c1D=_mz(z,'recommendListBookComp',['class',7,'isSkeleton',1],[],cXD,fWD,gg)
_(hYD,c1D)
return hYD
}
xUD.wxXCkey=4
_2z(z,5,oVD,e,s,gg,xUD,'bookInfo','bookIndex','bookIndex')
}
else if(_oz(z,9,e,s,gg)){oTD.wxVkey=2
var o2D=_v()
_(oTD,o2D)
var l3D=function(t5D,a4D,e6D,gg){
var o8D=_mz(z,'view',['class',12,'data-index',1],[],t5D,a4D,gg)
var x9D=_v()
_(o8D,x9D)
if(_oz(z,14,t5D,a4D,gg)){x9D.wxVkey=1
var o0D=_v()
_(x9D,o0D)
var fAE=function(hCE,cBE,oDE,gg){
var oFE=_mz(z,'recommendListBookComp',['bindtap',19,'bookInfo',1,'class',2,'data-book-id',3,'data-index',4,'isSkeleton',5],[],hCE,cBE,gg)
_(oDE,oFE)
return oDE
}
o0D.wxXCkey=4
_2z(z,17,fAE,t5D,a4D,gg,o0D,'bookInfo','bookIndex','bookIndex')
}
else{x9D.wxVkey=2
}
x9D.wxXCkey=1
x9D.wxXCkey=3
_(e6D,o8D)
return e6D
}
o2D.wxXCkey=4
_2z(z,10,l3D,e,s,gg,o2D,'item','index','index')
}
oTD.wxXCkey=1
oTD.wxXCkey=3
oTD.wxXCkey=3
_(eRD,bSD)
}
eRD.wxXCkey=1
eRD.wxXCkey=3
return r
}
e_[x[29]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_31()
var aHE=_v()
_(r,aHE)
if(_oz(z,0,e,s,gg)){aHE.wxVkey=1
var tIE=_n('view')
_rz(z,tIE,'class',1,e,s,gg)
var eJE=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,4,e,s,gg)){bKE.wxVkey=1
}
bKE.wxXCkey=1
_(tIE,eJE)
var oLE=_v()
_(tIE,oLE)
var xME=function(fOE,oNE,cPE,gg){
var oRE=_mz(z,'view',['bindtap',7,'class',1,'data-index',2,'style',3],[],fOE,oNE,gg)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,11,fOE,oNE,gg)){cSE.wxVkey=1
}
var oTE=_v()
_(oRE,oTE)
if(_oz(z,12,fOE,oNE,gg)){oTE.wxVkey=1
}
cSE.wxXCkey=1
oTE.wxXCkey=1
_(cPE,oRE)
return cPE
}
oLE.wxXCkey=2
_2z(z,5,xME,e,s,gg,oLE,'item','index','bookId')
_(aHE,tIE)
}
aHE.wxXCkey=1
return r
}
e_[x[30]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_32()
var aVE=_v()
_(r,aVE)
if(_oz(z,0,e,s,gg)){aVE.wxVkey=1
var tWE=_v()
_(aVE,tWE)
var eXE=function(oZE,bYE,x1E,gg){
var f3E=_mz(z,'view',['bindtap',3,'class',1,'data-index',2],[],oZE,bYE,gg)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,6,oZE,bYE,gg)){c4E.wxVkey=1
}
c4E.wxXCkey=1
_(x1E,f3E)
return x1E
}
tWE.wxXCkey=2
_2z(z,1,eXE,e,s,gg,tWE,'item','index','bookId')
}
else if(_oz(z,7,e,s,gg)){aVE.wxVkey=2
}
aVE.wxXCkey=1
return r
}
e_[x[31]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_33()
var o6E=_v()
_(r,o6E)
if(_oz(z,0,e,s,gg)){o6E.wxVkey=1
var c7E=_v()
_(o6E,c7E)
if(_oz(z,1,e,s,gg)){c7E.wxVkey=1
}
c7E.wxXCkey=1
}
else{o6E.wxVkey=2
}
o6E.wxXCkey=1
return r
}
e_[x[32]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_34()
return r
}
e_[x[33]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_35()
var a0E=_n('view')
_rz(z,a0E,'class',0,e,s,gg)
var tAF=_v()
_(a0E,tAF)
if(_oz(z,1,e,s,gg)){tAF.wxVkey=1
var eBF=_v()
_(tAF,eBF)
var bCF=function(xEF,oDF,oFF,gg){
var cHF=_v()
_(oFF,cHF)
if(_oz(z,5,xEF,oDF,gg)){cHF.wxVkey=1
var hIF=_v()
_(cHF,hIF)
var oJF=function(oLF,cKF,lMF,gg){
var tOF=_mz(z,'rank-list-book',['bindtap',8,'bookInfo',1,'class',2,'data-book-Id',3,'data-collected',4,'data-index',5,'rank',6],[],oLF,cKF,gg)
_(lMF,tOF)
return lMF
}
hIF.wxXCkey=4
_2z(z,6,oJF,xEF,oDF,gg,hIF,'item','index','index')
}
cHF.wxXCkey=1
cHF.wxXCkey=3
return oFF
}
eBF.wxXCkey=4
_2z(z,4,bCF,e,s,gg,eBF,'bookList','groupIndex','')
}
else if(_oz(z,15,e,s,gg)){tAF.wxVkey=2
var ePF=_mz(z,'nodata',['imageUrl',16,'subTitle',1,'title',2,'top',3],[],e,s,gg)
_(tAF,ePF)
}
else{tAF.wxVkey=3
}
tAF.wxXCkey=1
tAF.wxXCkey=3
tAF.wxXCkey=3
_(r,a0E)
return r
}
e_[x[34]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m35=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_36()
var oRF=_mz(z,'view',['class',0,'hidden',1,'style',1],[],e,s,gg)
var xSF=_v()
_(oRF,xSF)
if(_oz(z,3,e,s,gg)){xSF.wxVkey=1
}
var oTF=_v()
_(oRF,oTF)
if(_oz(z,4,e,s,gg)){oTF.wxVkey=1
var fUF=_mz(z,'mtSlider',['activeColor',5,'backgroundColor',1,'bind:showOriginPoint',2,'bindchange',3,'bindchanging',4,'blockColor',5,'blockSize',6,'class',7,'id',8,'max',9,'originColor',10,'showOriginPoint',11,'value',12],[],e,s,gg)
_(oTF,fUF)
}
var cVF=_mz(z,'view',['class',18,'hidden',1],[],e,s,gg)
var oXF=_mz(z,'mtSlider',['activeColor',20,'backgroundColor',1,'bindchange',2,'bindchanging',3,'blockColor',4,'blockSize',5,'class',6,'max',7,'originColor',8,'value',9],[],e,s,gg)
_(cVF,oXF)
var hWF=_v()
_(cVF,hWF)
if(_oz(z,30,e,s,gg)){hWF.wxVkey=1
}
hWF.wxXCkey=1
_(oRF,cVF)
var cYF=_mz(z,'view',['catchtap',31,'class',1],[],e,s,gg)
var oZF=_v()
_(cYF,oZF)
if(_oz(z,33,e,s,gg)){oZF.wxVkey=1
}
oZF.wxXCkey=1
_(oRF,cYF)
var l1F=_mz(z,'bookContent',['bind:goToChapterById',34,'bind:goToCover',1,'bind:hideBookContents',2,'bind:triggerSendReport',3,'bookAuthor',4,'bookCover',5,'bookTitle',6,'currentChapterId',7,'hideBookContentPanel',8,'readingPercent',9,'themeConfig',10,'updateInfo',11,'volumeList',12,'windowWidth',13],[],e,s,gg)
_(oRF,l1F)
xSF.wxXCkey=1
oTF.wxXCkey=1
oTF.wxXCkey=3
_(r,oRF)
return r
}
e_[x[35]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_37()
var t3F=_v()
_(r,t3F)
if(_oz(z,0,e,s,gg)){t3F.wxVkey=1
}
t3F.wxXCkey=1
return r
}
e_[x[36]]={f:m36,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m37=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_38()
return r
}
e_[x[37]]={f:m37,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m38=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_39()
return r
}
e_[x[38]]={f:m38,j:[],i:[],ti:[],ic:[]}
d_[x[39]]={}
var m39=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_40()
var x7F=_n('view')
_rz(z,x7F,'class',0,e,s,gg)
var f9F=_n('view')
_rz(z,f9F,'class',1,e,s,gg)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,2,e,s,gg)){c0F.wxVkey=1
}
var hAG=_v()
_(f9F,hAG)
if(_oz(z,3,e,s,gg)){hAG.wxVkey=1
}
c0F.wxXCkey=1
hAG.wxXCkey=1
_(x7F,f9F)
var o8F=_v()
_(x7F,o8F)
if(_oz(z,4,e,s,gg)){o8F.wxVkey=1
var oBG=_n('view')
_rz(z,oBG,'class',5,e,s,gg)
var cCG=_v()
_(oBG,cCG)
if(_oz(z,6,e,s,gg)){cCG.wxVkey=1
}
var oDG=_v()
_(oBG,oDG)
if(_oz(z,7,e,s,gg)){oDG.wxVkey=1
}
cCG.wxXCkey=1
oDG.wxXCkey=1
_(o8F,oBG)
}
else{o8F.wxVkey=2
}
o8F.wxXCkey=1
_(r,x7F)
return r
}
e_[x[39]]={f:m39,j:[],i:[],ti:[],ic:[]}
d_[x[40]]={}
var m40=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_41()
return r
}
e_[x[40]]={f:m40,j:[],i:[],ti:[],ic:[]}
d_[x[41]]={}
var m41=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_42()
return r
}
e_[x[41]]={f:m41,j:[],i:[],ti:[],ic:[]}
d_[x[42]]={}
var m42=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_43()
var eHG=_mz(z,'view',['bind:touchcancel',0,'bind:touchend',1,'bind:touchmove',1,'class',2,'style',3],[],e,s,gg)
var bIG=_v()
_(eHG,bIG)
if(_oz(z,5,e,s,gg)){bIG.wxVkey=1
}
bIG.wxXCkey=1
_(r,eHG)
return r
}
e_[x[42]]={f:m42,j:[],i:[],ti:[],ic:[]}
d_[x[43]]={}
var m43=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_44()
var xKG=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oLG=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
var hOG=_mz(z,'scroll-view',['scrollY',-1,'class',4],[],e,s,gg)
var cQG=_v()
_(hOG,cQG)
var oRG=function(aTG,lSG,tUG,gg){
var bWG=_mz(z,'view',['catchtap',9,'class',1,'data-book',2],[],aTG,lSG,gg)
var oXG=_n('view')
_rz(z,oXG,'class',12,aTG,lSG,gg)
var xYG=_v()
_(oXG,xYG)
if(_oz(z,13,aTG,lSG,gg)){xYG.wxVkey=1
var f1G=_n('view')
_rz(z,f1G,'class',14,aTG,lSG,gg)
var c2G=_v()
_(f1G,c2G)
if(_oz(z,15,aTG,lSG,gg)){c2G.wxVkey=1
}
var h3G=_v()
_(f1G,h3G)
if(_oz(z,16,aTG,lSG,gg)){h3G.wxVkey=1
}
var o4G=_v()
_(f1G,o4G)
if(_oz(z,17,aTG,lSG,gg)){o4G.wxVkey=1
}
c2G.wxXCkey=1
h3G.wxXCkey=1
o4G.wxXCkey=1
_(xYG,f1G)
}
var oZG=_v()
_(oXG,oZG)
if(_oz(z,18,aTG,lSG,gg)){oZG.wxVkey=1
}
xYG.wxXCkey=1
oZG.wxXCkey=1
_(bWG,oXG)
_(tUG,bWG)
return tUG
}
cQG.wxXCkey=2
_2z(z,7,oRG,e,s,gg,cQG,'book','index','index')
var oPG=_v()
_(hOG,oPG)
if(_oz(z,19,e,s,gg)){oPG.wxVkey=1
}
oPG.wxXCkey=1
_(oLG,hOG)
var fMG=_v()
_(oLG,fMG)
if(_oz(z,20,e,s,gg)){fMG.wxVkey=1
}
var cNG=_v()
_(oLG,cNG)
if(_oz(z,21,e,s,gg)){cNG.wxVkey=1
}
fMG.wxXCkey=1
cNG.wxXCkey=1
_(xKG,oLG)
_(r,xKG)
return r
}
e_[x[43]]={f:m43,j:[],i:[],ti:[],ic:[]}
d_[x[44]]={}
var m44=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_45()
var o6G=_v()
_(r,o6G)
if(_oz(z,0,e,s,gg)){o6G.wxVkey=1
var l7G=_v()
_(o6G,l7G)
if(_oz(z,1,e,s,gg)){l7G.wxVkey=1
var a8G=_mz(z,'view',['bindtap',2,'class',1,'style',2],[],e,s,gg)
var t9G=_v()
_(a8G,t9G)
if(_oz(z,5,e,s,gg)){t9G.wxVkey=1
}
t9G.wxXCkey=1
_(l7G,a8G)
}
l7G.wxXCkey=1
}
o6G.wxXCkey=1
return r
}
e_[x[44]]={f:m44,j:[],i:[],ti:[],ic:[]}
d_[x[45]]={}
var m45=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_46()
var bAH=_v()
_(r,bAH)
if(_oz(z,0,e,s,gg)){bAH.wxVkey=1
}
bAH.wxXCkey=1
return r
}
e_[x[45]]={f:m45,j:[],i:[],ti:[],ic:[]}
d_[x[46]]={}
var m46=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_47()
return r
}
e_[x[46]]={f:m46,j:[],i:[],ti:[],ic:[]}
d_[x[47]]={}
var m47=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_48()
return r
}
e_[x[47]]={f:m47,j:[],i:[],ti:[],ic:[]}
d_[x[48]]={}
var m48=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_49()
var fEH=_v()
_(r,fEH)
if(_oz(z,0,e,s,gg)){fEH.wxVkey=1
}
fEH.wxXCkey=1
return r
}
e_[x[48]]={f:m48,j:[],i:[],ti:[],ic:[]}
d_[x[49]]={}
var m49=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_50()
return r
}
e_[x[49]]={f:m49,j:[],i:[],ti:[],ic:[]}
d_[x[50]]={}
var m50=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_51()
var oHH=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cIH=_v()
_(oHH,cIH)
if(_oz(z,2,e,s,gg)){cIH.wxVkey=1
}
var oJH=_v()
_(oHH,oJH)
if(_oz(z,3,e,s,gg)){oJH.wxVkey=1
var lKH=_mz(z,'nodata',['imageUrl',4,'subTitle',1,'title',2],[],e,s,gg)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,7,e,s,gg)){aLH.wxVkey=1
}
aLH.wxXCkey=1
_(oJH,lKH)
}
cIH.wxXCkey=1
oJH.wxXCkey=1
oJH.wxXCkey=3
_(r,oHH)
return r
}
e_[x[50]]={f:m50,j:[],i:[],ti:[],ic:[]}
d_[x[51]]={}
var m51=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_52()
var eNH=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var bOH=_v()
_(eNH,bOH)
if(_oz(z,2,e,s,gg)){bOH.wxVkey=1
}
var xQH=_v()
_(eNH,xQH)
var oRH=function(cTH,fSH,hUH,gg){
var cWH=_v()
_(hUH,cWH)
var oXH=function(aZH,lYH,t1H,gg){
var b3H=_mz(z,'view',['bindtap',9,'class',1,'data-bookid',2,'data-collected',3,'data-idx',4,'data-index',5],[],aZH,lYH,gg)
var o4H=_n('view')
_rz(z,o4H,'class',15,aZH,lYH,gg)
var x5H=_v()
_(o4H,x5H)
if(_oz(z,16,aZH,lYH,gg)){x5H.wxVkey=1
var o6H=_v()
_(x5H,o6H)
if(_oz(z,17,aZH,lYH,gg)){o6H.wxVkey=1
}
o6H.wxXCkey=1
}
else{x5H.wxVkey=2
}
x5H.wxXCkey=1
_(b3H,o4H)
var f7H=_n('view')
_rz(z,f7H,'class',18,aZH,lYH,gg)
var c8H=_v()
_(f7H,c8H)
if(_oz(z,19,aZH,lYH,gg)){c8H.wxVkey=1
}
var h9H=_v()
_(f7H,h9H)
if(_oz(z,20,aZH,lYH,gg)){h9H.wxVkey=1
}
c8H.wxXCkey=1
h9H.wxXCkey=1
_(b3H,f7H)
_(t1H,b3H)
return t1H
}
cWH.wxXCkey=2
_2z(z,7,oXH,cTH,fSH,gg,cWH,'item','index','{{item.bookId}}')
return hUH
}
xQH.wxXCkey=2
_2z(z,5,oRH,e,s,gg,xQH,'bookListData','idx','{{idx}}')
var o0H=_mz(z,'delete-btn',['bindclick',21,'length',1,'show',2],[],e,s,gg)
_(eNH,o0H)
var oPH=_v()
_(eNH,oPH)
if(_oz(z,24,e,s,gg)){oPH.wxVkey=1
var cAI=_mz(z,'nodata',['imageUrl',25,'subTitle',1,'title',2],[],e,s,gg)
var oBI=_v()
_(cAI,oBI)
if(_oz(z,28,e,s,gg)){oBI.wxVkey=1
}
oBI.wxXCkey=1
_(oPH,cAI)
}
var lCI=_mz(z,'modal',['bindcancel',29,'bindconfirm',1,'show',2,'title',3],[],e,s,gg)
_(eNH,lCI)
var aDI=_mz(z,'modal',['bindcancel',33,'bindconfirm',1,'show',2,'title',3],[],e,s,gg)
_(eNH,aDI)
bOH.wxXCkey=1
oPH.wxXCkey=1
oPH.wxXCkey=3
_(r,eNH)
return r
}
e_[x[51]]={f:m51,j:[],i:[],ti:[],ic:[]}
d_[x[52]]={}
var m52=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_53()
var oJI=_n('view')
_rz(z,oJI,'class',0,e,s,gg)
var oNI=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var cOI=_v()
_(oNI,cOI)
if(_oz(z,3,e,s,gg)){cOI.wxVkey=1
}
var lQI=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var aRI=_v()
_(lQI,aRI)
if(_oz(z,6,e,s,gg)){aRI.wxVkey=1
var tSI=_v()
_(aRI,tSI)
if(_oz(z,7,e,s,gg)){tSI.wxVkey=1
}
tSI.wxXCkey=1
}
else{aRI.wxVkey=2
}
aRI.wxXCkey=1
_(oNI,lQI)
var oPI=_v()
_(oNI,oPI)
if(_oz(z,8,e,s,gg)){oPI.wxVkey=1
var eTI=_mz(z,'view',['class',9,'style',1],[],e,s,gg)
var bUI=_v()
_(eTI,bUI)
if(_oz(z,11,e,s,gg)){bUI.wxVkey=1
var oVI=_v()
_(bUI,oVI)
if(_oz(z,12,e,s,gg)){oVI.wxVkey=1
}
else{oVI.wxVkey=2
var xWI=_mz(z,'view',['catchtap',13,'class',1],[],e,s,gg)
var oXI=_v()
_(xWI,oXI)
if(_oz(z,15,e,s,gg)){oXI.wxVkey=1
}
var fYI=_v()
_(xWI,fYI)
if(_oz(z,16,e,s,gg)){fYI.wxVkey=1
}
var cZI=_v()
_(xWI,cZI)
if(_oz(z,17,e,s,gg)){cZI.wxVkey=1
var h1I=_mz(z,'view',['catchtap',18,'class',1],[],e,s,gg)
var o2I=_v()
_(h1I,o2I)
if(_oz(z,20,e,s,gg)){o2I.wxVkey=1
}
o2I.wxXCkey=1
_(cZI,h1I)
}
oXI.wxXCkey=1
fYI.wxXCkey=1
cZI.wxXCkey=1
_(oVI,xWI)
}
oVI.wxXCkey=1
}
else{bUI.wxVkey=2
}
bUI.wxXCkey=1
_(oPI,eTI)
}
cOI.wxXCkey=1
oPI.wxXCkey=1
_(oJI,oNI)
var fKI=_v()
_(oJI,fKI)
if(_oz(z,21,e,s,gg)){fKI.wxVkey=1
}
else{fKI.wxVkey=2
var c3I=_v()
_(fKI,c3I)
if(_oz(z,22,e,s,gg)){c3I.wxVkey=1
}
c3I.wxXCkey=1
}
var cLI=_v()
_(oJI,cLI)
if(_oz(z,23,e,s,gg)){cLI.wxVkey=1
var o4I=_n('view')
_rz(z,o4I,'class',24,e,s,gg)
var a6I=_v()
_(o4I,a6I)
var t7I=function(b9I,e8I,o0I,gg){
var oBJ=_v()
_(o0I,oBJ)
var fCJ=function(hEJ,cDJ,oFJ,gg){
var oHJ=_mz(z,'view',['bindtap',31,'class',1,'data-bookid',2,'data-idx',3,'data-index',4,'data-status',5],[],hEJ,cDJ,gg)
var lIJ=_v()
_(oHJ,lIJ)
if(_oz(z,37,hEJ,cDJ,gg)){lIJ.wxVkey=1
}
var aJJ=_v()
_(oHJ,aJJ)
if(_oz(z,38,hEJ,cDJ,gg)){aJJ.wxVkey=1
}
lIJ.wxXCkey=1
aJJ.wxXCkey=1
_(oFJ,oHJ)
return oFJ
}
oBJ.wxXCkey=2
_2z(z,29,fCJ,b9I,e8I,gg,oBJ,'item','index','{{item.bookId}}')
return o0I
}
a6I.wxXCkey=2
_2z(z,27,t7I,e,s,gg,a6I,'bookListData','idx','{{idx}}')
var l5I=_v()
_(o4I,l5I)
if(_oz(z,39,e,s,gg)){l5I.wxVkey=1
}
l5I.wxXCkey=1
_(cLI,o4I)
}
var tKJ=_mz(z,'delete-btn',['bindclick',40,'length',1,'show',2],[],e,s,gg)
_(oJI,tKJ)
var hMI=_v()
_(oJI,hMI)
if(_oz(z,43,e,s,gg)){hMI.wxVkey=1
var eLJ=_mz(z,'nodata',['imageUrl',44,'subTitle',1,'title',2],[],e,s,gg)
var bMJ=_v()
_(eLJ,bMJ)
if(_oz(z,47,e,s,gg)){bMJ.wxVkey=1
}
var oNJ=_v()
_(eLJ,oNJ)
if(_oz(z,48,e,s,gg)){oNJ.wxVkey=1
}
bMJ.wxXCkey=1
oNJ.wxXCkey=1
_(hMI,eLJ)
}
var xOJ=_mz(z,'modal',['bindcancel',49,'bindconfirm',1,'show',2,'title',3],[],e,s,gg)
_(oJI,xOJ)
var oPJ=_mz(z,'modal',['bindcancel',53,'bindconfirm',1,'show',2,'title',3],[],e,s,gg)
_(oJI,oPJ)
fKI.wxXCkey=1
cLI.wxXCkey=1
hMI.wxXCkey=1
hMI.wxXCkey=3
_(r,oJI)
var fQJ=_mz(z,'welfare-aside',['bind:reportAsideMC',57,'navHeight',1,'pageSource',2],[],e,s,gg)
_(r,fQJ)
var cRJ=_n('view')
_rz(z,cRJ,'hidden',60,e,s,gg)
var hSJ=_v()
_(cRJ,hSJ)
if(_oz(z,61,e,s,gg)){hSJ.wxVkey=1
}
var oTJ=_n('novel-tab-bar')
_rz(z,oTJ,'bind:triggerLxReport',62,e,s,gg)
_(cRJ,oTJ)
hSJ.wxXCkey=1
_(r,cRJ)
var eFI=_v()
_(r,eFI)
if(_oz(z,63,e,s,gg)){eFI.wxVkey=1
var cUJ=_mz(z,'bookstoreLeaveModal',['bind:hideModal',64,'bind:navBack',1],[],e,s,gg)
_(eFI,cUJ)
}
var bGI=_v()
_(r,bGI)
if(_oz(z,66,e,s,gg)){bGI.wxVkey=1
var oVJ=_mz(z,'updatePushModal',['bind:closeUpdatePushModal',67,'token',1],[],e,s,gg)
_(bGI,oVJ)
}
var oHI=_v()
_(r,oHI)
if(_oz(z,69,e,s,gg)){oHI.wxVkey=1
}
var xII=_v()
_(r,xII)
if(_oz(z,70,e,s,gg)){xII.wxVkey=1
var lWJ=_mz(z,'scene-task-modal',['amount',71,'bind:closeSceneTaskModal',1,'compVisible',2,'entranceType',3,'isTabPage',4,'modalType',5,'showSceneTaskSubscribe',6,'sourcePageCid',7],[],e,s,gg)
_(xII,lWJ)
}
eFI.wxXCkey=1
eFI.wxXCkey=3
bGI.wxXCkey=1
bGI.wxXCkey=3
oHI.wxXCkey=1
xII.wxXCkey=1
xII.wxXCkey=3
return r
}
e_[x[52]]={f:m52,j:[],i:[],ti:[],ic:[]}
d_[x[53]]={}
var m53=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_54()
var tYJ=_v()
_(r,tYJ)
if(_oz(z,0,e,s,gg)){tYJ.wxVkey=1
var eZJ=_v()
_(tYJ,eZJ)
var b1J=function(x3J,o2J,o4J,gg){
var c6J=_v()
_(o4J,c6J)
if(_oz(z,3,x3J,o2J,gg)){c6J.wxVkey=1
}
c6J.wxXCkey=1
return o4J
}
eZJ.wxXCkey=2
_2z(z,2,b1J,e,s,gg,eZJ,'item','subIndex','')
}
else{tYJ.wxVkey=2
var h7J=_mz(z,'nodata',['imageUrl',4,'subTitle',1,'title',2,'top',3],[],e,s,gg)
_(tYJ,h7J)
}
tYJ.wxXCkey=1
tYJ.wxXCkey=3
return r
}
e_[x[53]]={f:m53,j:[],i:[],ti:[],ic:[]}
d_[x[54]]={}
var m54=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_55()
var tCK=_mz(z,'select-taste',['bind:hideTasteEvent',0,'bind:trigerNavBack',1,'fmpStartTime',1,'shouldAttach',2],[],e,s,gg)
_(r,tCK)
var eDK=_n('view')
_rz(z,eDK,'hidden',4,e,s,gg)
var bEK=_n('index-search-bar')
_rz(z,bEK,'bind:triggerSendReport',5,e,s,gg)
_(eDK,bEK)
var oFK=_n('view')
_rz(z,oFK,'class',6,e,s,gg)
var oHK=_mz(z,'rank-list',['bind:triggerLxReport',7,'bind:triggerPerformanceReport',1,'bind:triggerTabChange',2,'novelScene',3,'rankBookRefreshTag',4,'tabRefreshTag',5],[],e,s,gg)
_(oFK,oHK)
var xGK=_v()
_(oFK,xGK)
if(_oz(z,13,e,s,gg)){xGK.wxVkey=1
var fIK=_mz(z,'highScoreCard',['bind:goBookHighScore',14,'bind:triggerLxReport',1,'pureCurrentTabTitle',2,'pureHighScoreBookList',3,'pureHighScoreGlobalId',4,'pureNovelScene',5],[],e,s,gg)
_(xGK,fIK)
}
var cJK=_mz(z,'view',['class',20,'style',1],[],e,s,gg)
var hKK=_v()
_(cJK,hKK)
if(_oz(z,22,e,s,gg)){hKK.wxVkey=1
var oLK=_v()
_(hKK,oLK)
var cMK=function(lOK,oNK,aPK,gg){
var eRK=_mz(z,'view',['class',25,'id',1],[],lOK,oNK,gg)
var bSK=_v()
_(eRK,bSK)
if(_oz(z,27,lOK,oNK,gg)){bSK.wxVkey=1
var oTK=_v()
_(bSK,oTK)
var xUK=function(fWK,oVK,cXK,gg){
var oZK=_mz(z,'recommend-list-book',['bindtap',32,'bookInfo',1,'class',2,'data-book-id',3,'data-collected',4,'data-index',5],[],fWK,oVK,gg)
_(cXK,oZK)
return cXK
}
oTK.wxXCkey=4
_2z(z,30,xUK,lOK,oNK,gg,oTK,'bookInfo','bookIndex','bookIndex')
}
else{bSK.wxVkey=2
}
bSK.wxXCkey=1
bSK.wxXCkey=3
_(aPK,eRK)
return aPK
}
oLK.wxXCkey=4
_2z(z,23,cMK,e,s,gg,oLK,'item','index','index')
}
else if(_oz(z,38,e,s,gg)){hKK.wxVkey=2
var c1K=_mz(z,'nodata',['imageUrl',39,'subTitle',1,'title',2,'top',3],[],e,s,gg)
_(hKK,c1K)
}
hKK.wxXCkey=1
hKK.wxXCkey=3
hKK.wxXCkey=3
_(oFK,cJK)
xGK.wxXCkey=1
xGK.wxXCkey=3
_(eDK,oFK)
_(r,eDK)
var c9J=_v()
_(r,c9J)
if(_oz(z,43,e,s,gg)){c9J.wxVkey=1
var o2K=_mz(z,'readingBanner',['bannerInfo',44,'bind:bannerMcUpload',1,'bind:hideBanner',2,'bind:jumpToReaderInComp',3],[],e,s,gg)
_(c9J,o2K)
}
var l3K=_mz(z,'novel-tab-bar',['bind:triggerLxReport',48,'class',1],[],e,s,gg)
_(r,l3K)
var a4K=_mz(z,'welfare-aside',['bind:reportAsideMC',50,'navHeight',1,'pageSource',2,'showReadingBanner',3],[],e,s,gg)
_(r,a4K)
var o0J=_v()
_(r,o0J)
if(_oz(z,54,e,s,gg)){o0J.wxVkey=1
var t5K=_mz(z,'bookstoreLeaveModal',['bind:hideModal',55,'bind:navBack',1,'bind:triggerLxUpload',2,'novelScene',3],[],e,s,gg)
_(o0J,t5K)
}
var lAK=_v()
_(r,lAK)
if(_oz(z,59,e,s,gg)){lAK.wxVkey=1
var e6K=_mz(z,'audioPlayer',['albumZIndex',60,'hideBottomConfig',1,'id',2,'listenPageInfo',3,'playerZIndex',4,'showListenBtn',5,'showPlayerAndInit',6,'themeName',7],[],e,s,gg)
_(lAK,e6K)
}
var aBK=_v()
_(r,aBK)
if(_oz(z,68,e,s,gg)){aBK.wxVkey=1
var b7K=_mz(z,'scene-task-modal',['amount',69,'bind:closeSceneTaskModal',1,'compVisible',2,'entranceType',3,'isTabPage',4,'modalType',5,'sourcePageCid',6],[],e,s,gg)
_(aBK,b7K)
}
c9J.wxXCkey=1
c9J.wxXCkey=3
o0J.wxXCkey=1
o0J.wxXCkey=3
lAK.wxXCkey=1
lAK.wxXCkey=3
aBK.wxXCkey=1
aBK.wxXCkey=3
return r
}
e_[x[54]]={f:m54,j:[],i:[],ti:[],ic:[]}
d_[x[55]]={}
var m55=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_56()
return r
}
e_[x[55]]={f:m55,j:[],i:[],ti:[],ic:[]}
d_[x[56]]={}
var m56=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_57()
return r
}
e_[x[56]]={f:m56,j:[],i:[],ti:[],ic:[]}
d_[x[57]]={}
var m57=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_58()
return r
}
e_[x[57]]={f:m57,j:[],i:[],ti:[],ic:[]}
d_[x[58]]={}
var m58=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_59()
return r
}
e_[x[58]]={f:m58,j:[],i:[],ti:[],ic:[]}
d_[x[59]]={}
var m59=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_60()
return r
}
e_[x[59]]={f:m59,j:[],i:[],ti:[],ic:[]}
d_[x[60]]={}
var m60=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_61()
var oDL=_v()
_(r,oDL)
if(_oz(z,0,e,s,gg)){oDL.wxVkey=1
var xML=_v()
_(oDL,xML)
if(_oz(z,1,e,s,gg)){xML.wxVkey=1
var oRL=_v()
_(xML,oRL)
if(_oz(z,2,e,s,gg)){oRL.wxVkey=1
}
var cSL=_v()
_(xML,cSL)
if(_oz(z,3,e,s,gg)){cSL.wxVkey=1
}
oRL.wxXCkey=1
cSL.wxXCkey=1
}
else{xML.wxVkey=2
var oTL=_v()
_(xML,oTL)
if(_oz(z,4,e,s,gg)){oTL.wxVkey=1
var lUL=_n('view')
_rz(z,lUL,'class',5,e,s,gg)
var aVL=_v()
_(lUL,aVL)
if(_oz(z,6,e,s,gg)){aVL.wxVkey=1
var tWL=_mz(z,'loginReminder',['bookId',7,'globalId',1,'themeConfig',2],[],e,s,gg)
_(aVL,tWL)
}
else{aVL.wxVkey=2
var eXL=_mz(z,'taskCapsule',['audioPlayerShow',10,'bind:triggerSendReport',1,'bind:triggerTokenInvalid',2,'bookId',3,'themeConfigName',4],[],e,s,gg)
_(aVL,eXL)
var bYL=_mz(z,'couponGuide',['bind:getCouponInfo',15,'bind:saveTaskInfo',1,'bind:sendCoupon',2,'bind:showCouponTask',3,'bind:triggerTokenInvalid',4,'customHeight',5,'getGuideTag',6,'isMMP',7,'novelScene',8,'themeConfig',9],[],e,s,gg)
_(aVL,bYL)
}
aVL.wxXCkey=1
aVL.wxXCkey=3
aVL.wxXCkey=3
_(oTL,lUL)
}
oTL.wxXCkey=1
oTL.wxXCkey=3
}
var oNL=_v()
_(oDL,oNL)
if(_oz(z,25,e,s,gg)){oNL.wxVkey=1
var oZL=_mz(z,'view',['bindtap',26,'class',1,'style',2],[],e,s,gg)
var x1L=_mz(z,'scroll-view',['bindscroll',29,'class',1,'scrollIntoView',2,'scrollTop',3,'scrollY',4],[],e,s,gg)
var o2L=_n('view')
_rz(z,o2L,'class',34,e,s,gg)
var f3L=_v()
_(o2L,f3L)
if(_oz(z,35,e,s,gg)){f3L.wxVkey=1
}
var c4L=_v()
_(o2L,c4L)
if(_oz(z,36,e,s,gg)){c4L.wxVkey=1
}
f3L.wxXCkey=1
c4L.wxXCkey=1
_(x1L,o2L)
_(oZL,x1L)
_(oNL,oZL)
}
var fOL=_v()
_(oDL,fOL)
if(_oz(z,37,e,s,gg)){fOL.wxVkey=1
var h5L=_mz(z,'couponGuide',['bind:getCouponInfo',38,'bind:saveTaskInfo',1,'bind:sendCoupon',2,'bind:showCouponTask',3,'bind:triggerTokenInvalid',4,'customHeight',5,'getGuideTag',6,'isCanvasBelow',7,'isMMP',8,'novelScene',9,'themeConfig',10],[],e,s,gg)
_(fOL,h5L)
}
var cPL=_v()
_(oDL,cPL)
if(_oz(z,49,e,s,gg)){cPL.wxVkey=1
}
var hQL=_v()
_(oDL,hQL)
if(_oz(z,50,e,s,gg)){hQL.wxVkey=1
}
var o6L=_mz(z,'readerConfig',['bind:addShelf',51,'bind:changeContent',1,'bind:changeWhiteBlackTheme',2,'bind:dialogChange',3,'bind:dragSlider',4,'bind:fontSizeChange',5,'bind:goToChapterById',6,'bind:goToCover',7,'bind:goToNextChapterInConfig',8,'bind:goToPrevChapterInConfig',9,'bind:hideRedDot',10,'bind:showOriginPoint',11,'bind:themeChange',12,'bind:triggerSendReport',13,'bind:turnChange',14,'bookId',15,'collected',16,'contentPadding',17,'currentChapterId',18,'currentTurn',19,'fontSize',20,'id',21,'nextChapterExist',22,'prevChapterExist',23,'readingPercent',24,'shelfTop',25,'showConfig',26,'showSetRedDot',27,'sliderMax',28,'sliderValue',29,'themeConfig',30,'windowWidth',31],[],e,s,gg)
_(oDL,o6L)
xML.wxXCkey=1
xML.wxXCkey=3
oNL.wxXCkey=1
fOL.wxXCkey=1
fOL.wxXCkey=3
cPL.wxXCkey=1
hQL.wxXCkey=1
}
else if(_oz(z,83,e,s,gg)){oDL.wxVkey=2
var c7L=_mz(z,'notValidBook',['bind:btnClick',84,'bind:navBack',1,'btnInfo',2,'customHeight',3,'customTop',4,'errorInfo',5,'errorTitle',6,'isMMP',7,'statusBarHeight',8],[],e,s,gg)
_(oDL,c7L)
}
else{oDL.wxVkey=3
var o8L=_mz(z,'notValidBook',['bind:btnClick',93,'bind:navBack',1,'customHeight',2,'customTop',3,'isMMP',4,'statusBarHeight',5],[],e,s,gg)
_(oDL,o8L)
}
var cEL=_v()
_(r,cEL)
if(_oz(z,99,e,s,gg)){cEL.wxVkey=1
var l9L=_mz(z,'hookModal',['backgroundImageUrl',100,'bind:hideHookModal',1,'cancelText',2,'confirmText',3,'imageUrl',4,'jumpUrl',5,'novelScene',6,'showModal',7,'subTitle',8,'title',9,'typeForLx',10],[],e,s,gg)
_(cEL,l9L)
}
var oFL=_v()
_(r,oFL)
if(_oz(z,111,e,s,gg)){oFL.wxVkey=1
var a0L=_mz(z,'taskOfCoin',['taskIdKey',112,'ttzqEnv',1],[],e,s,gg)
_(oFL,a0L)
}
var lGL=_v()
_(r,lGL)
if(_oz(z,114,e,s,gg)){lGL.wxVkey=1
var tAM=_mz(z,'couponModal',['awardInfo',115,'bind:closeCouponModal',1,'bind:retryCouponInfo',2,'bind:triggerLxReport',3],[],e,s,gg)
_(lGL,tAM)
}
var aHL=_v()
_(r,aHL)
if(_oz(z,119,e,s,gg)){aHL.wxVkey=1
var eBM=_mz(z,'couponTask',['activityId',120,'bind:hideCouponTask',1,'bind:triggerLxReport',2,'curTaskId',3,'currentTime',4,'novelScene',5,'remainingTime',6],[],e,s,gg)
_(aHL,eBM)
}
var tIL=_v()
_(r,tIL)
if(_oz(z,127,e,s,gg)){tIL.wxVkey=1
}
var eJL=_v()
_(r,eJL)
if(_oz(z,128,e,s,gg)){eJL.wxVkey=1
var bCM=_mz(z,'audioPlayer',['allChapterList',129,'audioStartChapterId',1,'authorName',2,'bind:addToShelf',3,'bind:checkListenGuide',4,'bind:goToChapterForAudio',5,'bind:listenWordUpdate',6,'bind:recordAudioModeStatus',7,'bind:recordAudioPlayerStatus',8,'bind:recordUserAction',9,'bind:triggerAutoTurnPage',10,'bind:triggerLxReportForListen',11,'bind:triggerReportEveryTime',12,'bookId',13,'bookName',14,'bookStatusText',15,'collected',16,'coverImageUrl',17,'currentChapterInfo',18,'hideBottomConfig',19,'id',20,'isReadModeHorizental',21,'sliderInfoIsVisible',22,'sliderMax',23,'statusBarHeight',24,'themeName',25,'ttsSentence',26],[],e,s,gg)
_(eJL,bCM)
}
var bKL=_v()
_(r,bKL)
if(_oz(z,156,e,s,gg)){bKL.wxVkey=1
var oDM=_mz(z,'addToShelfModal',['bind:addToShelf',157,'bind:closeAddToShelfModal',1,'bind:triggerSendReport',2,'bookHeat',3,'bookTitle',4,'novelScene',5],[],e,s,gg)
_(bKL,oDM)
}
var oLL=_v()
_(r,oLL)
if(_oz(z,163,e,s,gg)){oLL.wxVkey=1
var xEM=_mz(z,'readerLeaveModal',['bind:closeLeaveModal',164,'bind:triggerSendReport',1],[],e,s,gg)
_(oLL,xEM)
}
oDL.wxXCkey=1
oDL.wxXCkey=3
oDL.wxXCkey=3
oDL.wxXCkey=3
cEL.wxXCkey=1
cEL.wxXCkey=3
oFL.wxXCkey=1
oFL.wxXCkey=3
lGL.wxXCkey=1
lGL.wxXCkey=3
aHL.wxXCkey=1
aHL.wxXCkey=3
tIL.wxXCkey=1
eJL.wxXCkey=1
eJL.wxXCkey=3
bKL.wxXCkey=1
bKL.wxXCkey=3
oLL.wxXCkey=1
oLL.wxXCkey=3
return r
}
e_[x[60]]={f:m60,j:[],i:[],ti:[],ic:[]}
d_[x[61]]={}
d_[x[61]]["navBar"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_62()
var b=x[61]+':navBar'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/base/index.wxml"],"",1)
if(p_[b]){_wl(b,x[61]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[61]]["ruleModal"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_62()
var b=x[61]+':ruleModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/base/index.wxml"],"",1)
if(p_[b]){_wl(b,x[61]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,53,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m61=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_62()
var fGM=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var hIM=_v()
_(fGM,hIM)
var oJM=_oz(z,3,e,s,gg)
var cKM=_gd(x[61],oJM,e_,d_)
if(cKM){
var oLM=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
hIM.wxXCkey=3
cKM(oLM,oLM,hIM,gg)
gg.f=cur_globalf
}
else _w(oJM,x[61],1,101)
var cHM=_v()
_(fGM,cHM)
if(_oz(z,4,e,s,gg)){cHM.wxVkey=1
}
else{cHM.wxVkey=2
var lMM=_v()
_(cHM,lMM)
if(_oz(z,5,e,s,gg)){lMM.wxVkey=1
var bQM=_mz(z,'sign-area',['bind:closeErrorPageObserver',6,'bind:lxReportWithCtx',1,'bind:openRuleModal',2,'bind:openWithdrawModal',3,'bind:refreshCoinAmount',4,'bind:refreshPageData',5,'bind:setFMPEndTime',6,'coinAmount',7,'equalMoney',8,'isTabPage',9,'refreshKey',10],[],e,s,gg)
_(lMM,bQM)
}
var aNM=_v()
_(cHM,aNM)
if(_oz(z,17,e,s,gg)){aNM.wxVkey=1
var oRM=_n('cash-task-card')
_rz(z,oRM,'cardType',18,e,s,gg)
_(aNM,oRM)
}
var tOM=_v()
_(cHM,tOM)
if(_oz(z,19,e,s,gg)){tOM.wxVkey=1
var xSM=_mz(z,'task-area',['bind:closeErrorPageObserver',20,'bind:lxReportWithCtx',1,'bind:openSceneTaskModal',2,'bind:openWithdrawModal',3,'bind:refreshCoinAmount',4,'bind:refreshPageData',5,'bind:triggerPerformanceReport',6,'bind:updateSceneTaskAmount',7,'bind:updateShareInfo',8,'isTabPage',9,'refreshKey',10],[],e,s,gg)
_(tOM,xSM)
}
var oTM=_mz(z,'withdraw-area',['bind:closeWithdrawModal',31,'bind:lxReportWithCtx',1,'bind:refreshCoinAmount',2,'bind:refreshPageData',3,'coinAmount',4,'equalMoney',5,'isTabPage',6,'refreshKey',7,'withdrawModalVisible',8],[],e,s,gg)
_(cHM,oTM)
var ePM=_v()
_(cHM,ePM)
if(_oz(z,40,e,s,gg)){ePM.wxVkey=1
var fUM=_mz(z,'scene-task-modal',['amount',41,'bind:closeSceneTaskModal',1,'compVisible',2,'entranceType',3,'isTabPage',4,'modalType',5,'showSceneTaskSubscribe',6,'sourcePageCid',7],[],e,s,gg)
_(ePM,fUM)
}
lMM.wxXCkey=1
lMM.wxXCkey=3
aNM.wxXCkey=1
aNM.wxXCkey=3
tOM.wxXCkey=1
tOM.wxXCkey=3
ePM.wxXCkey=1
ePM.wxXCkey=3
}
var cVM=_v()
_(fGM,cVM)
var hWM=_oz(z,50,e,s,gg)
var oXM=_gd(x[61],hWM,e_,d_)
if(oXM){
var cYM=_1z(z,49,e,s,gg) || {}
var cur_globalf=gg.f
cVM.wxXCkey=3
oXM(cYM,cYM,cVM,gg)
gg.f=cur_globalf
}
else _w(hWM,x[61],1,2208)
cHM.wxXCkey=1
cHM.wxXCkey=3
_(r,fGM)
return r
}
e_[x[61]]={f:m61,j:[],i:[],ti:[],ic:[]}
d_[x[62]]={}
d_[x[62]]["award"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_63()
var b=x[62]+':award'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/signArea/index.wxml"],"",1)
if(p_[b]){_wl(b,x[62]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,22,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[62]]["signModal"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_63()
var b=x[62]+':signModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/signArea/index.wxml"],"",1)
if(p_[b]){_wl(b,x[62]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',24,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,25,e,s,gg)){xC.wxVkey=1
var cF=_v()
_(xC,cF)
var hG=_oz(z,26,e,s,gg)
var oH=_gd(x[62],hG,e_,d_)
if(oH){
var cI={}
var cur_globalf=gg.f
cF.wxXCkey=3
oH(cI,cI,cF,gg)
gg.f=cur_globalf
}
else _w(hG,x[62],1,3687)
}
var oD=_v()
_(oB,oD)
if(_oz(z,27,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,28,e,s,gg)){fE.wxVkey=1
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
d_[x[62]]["subscribeModal"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_63()
var b=x[62]+':subscribeModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/signArea/index.wxml"],"",1)
if(p_[b]){_wl(b,x[62]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,30,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[62]]["coinFlyAnimiation"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_63()
var b=x[62]+':coinFlyAnimiation'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/signArea/index.wxml"],"",1)
if(p_[b]){_wl(b,x[62]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m62=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_63()
var l1M=_v()
_(r,l1M)
if(_oz(z,0,e,s,gg)){l1M.wxVkey=1
}
var t3M=_n('view')
_rz(z,t3M,'class',1,e,s,gg)
var e4M=_v()
_(t3M,e4M)
if(_oz(z,2,e,s,gg)){e4M.wxVkey=1
var b5M=_v()
_(e4M,b5M)
var o6M=_oz(z,4,e,s,gg)
var x7M=_gd(x[62],o6M,e_,d_)
if(x7M){
var o8M=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
b5M.wxXCkey=3
x7M(o8M,o8M,b5M,gg)
gg.f=cur_globalf
}
else _w(o6M,x[62],1,832)
}
var f9M=_n('view')
_rz(z,f9M,'class',5,e,s,gg)
var c0M=_v()
_(f9M,c0M)
if(_oz(z,6,e,s,gg)){c0M.wxVkey=1
}
else{c0M.wxVkey=2
var hAN=_v()
_(c0M,hAN)
if(_oz(z,7,e,s,gg)){hAN.wxVkey=1
}
var oBN=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
var cCN=_v()
_(oBN,cCN)
if(_oz(z,10,e,s,gg)){cCN.wxVkey=1
}
else{cCN.wxVkey=2
var oDN=_v()
_(cCN,oDN)
var lEN=function(tGN,aFN,eHN,gg){
var oJN=_v()
_(eHN,oJN)
var xKN=_oz(z,14,tGN,aFN,gg)
var oLN=_gd(x[62],xKN,e_,d_)
if(oLN){
var fMN=_1z(z,13,tGN,aFN,gg) || {}
var cur_globalf=gg.f
oJN.wxXCkey=3
oLN(fMN,fMN,oJN,gg)
gg.f=cur_globalf
}
else _w(xKN,x[62],1,2519)
return eHN
}
oDN.wxXCkey=2
_2z(z,11,lEN,e,s,gg,oDN,'item','index','index')
}
cCN.wxXCkey=1
_(c0M,oBN)
hAN.wxXCkey=1
}
c0M.wxXCkey=1
_(t3M,f9M)
e4M.wxXCkey=1
_(r,t3M)
var a2M=_v()
_(r,a2M)
if(_oz(z,15,e,s,gg)){a2M.wxVkey=1
var cNN=_mz(z,'view',['catchtouchmove',16,'class',1],[],e,s,gg)
var hON=_v()
_(cNN,hON)
if(_oz(z,18,e,s,gg)){hON.wxVkey=1
var oPN=_v()
_(hON,oPN)
var cQN=_oz(z,20,e,s,gg)
var oRN=_gd(x[62],cQN,e_,d_)
if(oRN){
var lSN=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
oPN.wxXCkey=3
oRN(lSN,lSN,oPN,gg)
gg.f=cur_globalf
}
else _w(cQN,x[62],1,2975)
}
hON.wxXCkey=1
_(a2M,cNN)
}
l1M.wxXCkey=1
a2M.wxXCkey=1
return r
}
e_[x[62]]={f:m62,j:[],i:[],ti:[],ic:[]}
d_[x[63]]={}
d_[x[63]]["task-skeleton"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_64()
var b=x[63]+':task-skeleton'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/taskArea/index.wxml"],"",1)
if(p_[b]){_wl(b,x[63]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
if(_oz(z,31,fE,oD,gg)){oH.wxVkey=1
}
var cI=_v()
_(cF,cI)
if(_oz(z,32,fE,oD,gg)){cI.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
return cF
}
oB.wxXCkey=2
_2z(z,29,xC,e,s,gg,oB,'item','index','index')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[63]]["task"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_64()
var b=x[63]+':task'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/taskArea/index.wxml"],"",1)
if(p_[b]){_wl(b,x[63]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',34,'data-index',1,'data-type',2],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,37,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,38,e,s,gg)){oD.wxVkey=1
var fE=_v()
_(oD,fE)
var cF=function(oH,hG,cI,gg){
var lK=_v()
_(cI,lK)
var aL=_oz(z,42,oH,hG,gg)
var tM=_gd(x[63],aL,e_,d_)
if(tM){
var eN=_1z(z,41,oH,hG,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[63],1,4370)
return cI
}
fE.wxXCkey=2
_2z(z,39,cF,e,s,gg,fE,'item','index','index')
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
d_[x[63]]["taskStage"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_64()
var b=x[63]+':taskStage'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/taskArea/index.wxml"],"",1)
if(p_[b]){_wl(b,x[63]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,44,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[63]]["settingGuideModal"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_64()
var b=x[63]+':settingGuideModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/taskArea/index.wxml"],"",1)
if(p_[b]){_wl(b,x[63]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m63=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_64()
var tUN=_v()
_(r,tUN)
if(_oz(z,0,e,s,gg)){tUN.wxVkey=1
var bWN=_v()
_(tUN,bWN)
var oXN=_oz(z,1,e,s,gg)
var xYN=_gd(x[63],oXN,e_,d_)
if(xYN){
var oZN={}
var cur_globalf=gg.f
bWN.wxXCkey=3
xYN(oZN,oZN,bWN,gg)
gg.f=cur_globalf
}
else _w(oXN,x[63],1,45)
var f1N=_v()
_(tUN,f1N)
var c2N=_oz(z,3,e,s,gg)
var h3N=_gd(x[63],c2N,e_,d_)
if(h3N){
var o4N=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
f1N.wxXCkey=3
h3N(o4N,o4N,f1N,gg)
gg.f=cur_globalf
}
else _w(c2N,x[63],1,86)
}
else{tUN.wxVkey=2
var c5N=_v()
_(tUN,c5N)
if(_oz(z,4,e,s,gg)){c5N.wxVkey=1
}
else{c5N.wxVkey=2
var o6N=_v()
_(c5N,o6N)
if(_oz(z,5,e,s,gg)){o6N.wxVkey=1
var t9N=_v()
_(o6N,t9N)
var e0N=function(oBO,bAO,xCO,gg){
var cFO=_v()
_(xCO,cFO)
var hGO=_oz(z,9,oBO,bAO,gg)
var oHO=_gd(x[63],hGO,e_,d_)
if(oHO){
var cIO=_1z(z,8,oBO,bAO,gg) || {}
var cur_globalf=gg.f
cFO.wxXCkey=3
oHO(cIO,cIO,cFO,gg)
gg.f=cur_globalf
}
else _w(hGO,x[63],1,675)
var fEO=_v()
_(xCO,fEO)
if(_oz(z,10,oBO,bAO,gg)){fEO.wxVkey=1
}
fEO.wxXCkey=1
return xCO
}
t9N.wxXCkey=2
_2z(z,6,e0N,e,s,gg,t9N,'item','index','index')
}
var l7N=_v()
_(c5N,l7N)
if(_oz(z,11,e,s,gg)){l7N.wxVkey=1
var oJO=_v()
_(l7N,oJO)
var lKO=function(tMO,aLO,eNO,gg){
var xQO=_v()
_(eNO,xQO)
var oRO=_oz(z,15,tMO,aLO,gg)
var fSO=_gd(x[63],oRO,e_,d_)
if(fSO){
var cTO=_1z(z,14,tMO,aLO,gg) || {}
var cur_globalf=gg.f
xQO.wxXCkey=3
fSO(cTO,cTO,xQO,gg)
gg.f=cur_globalf
}
else _w(oRO,x[63],1,1103)
var oPO=_v()
_(eNO,oPO)
if(_oz(z,16,tMO,aLO,gg)){oPO.wxVkey=1
}
oPO.wxXCkey=1
return eNO
}
oJO.wxXCkey=2
_2z(z,12,lKO,e,s,gg,oJO,'item','index','index')
}
var a8N=_v()
_(c5N,a8N)
if(_oz(z,17,e,s,gg)){a8N.wxVkey=1
var hUO=_mz(z,'scene-task-modal',['amount',18,'bind:closeSceneTaskModal',1,'compVisible',2,'entranceType',3,'isTabPage',4,'modalType',5,'sourcePageCid',6],[],e,s,gg)
_(a8N,hUO)
}
o6N.wxXCkey=1
l7N.wxXCkey=1
a8N.wxXCkey=1
a8N.wxXCkey=3
}
c5N.wxXCkey=1
c5N.wxXCkey=3
}
var eVN=_v()
_(r,eVN)
if(_oz(z,25,e,s,gg)){eVN.wxVkey=1
var oVO=_v()
_(eVN,oVO)
var cWO=_oz(z,27,e,s,gg)
var oXO=_gd(x[63],cWO,e_,d_)
if(oXO){
var lYO=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
oVO.wxXCkey=3
oXO(lYO,lYO,oVO,gg)
gg.f=cur_globalf
}
else _w(cWO,x[63],1,1719)
}
tUN.wxXCkey=1
tUN.wxXCkey=3
eVN.wxXCkey=1
return r
}
e_[x[63]]={f:m63,j:[],i:[],ti:[],ic:[]}
d_[x[64]]={}
d_[x[64]]["cash"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_65()
var b=x[64]+':cash'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/withdrawArea/index.wxml"],"",1)
if(p_[b]){_wl(b,x[64]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',15,'class',1,'data-action',2,'data-disabled',3,'data-index',4,'data-toast-msg',5,'style',6],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,22,e,s,gg)){xC.wxVkey=1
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
var m64=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_65()
var t1O=_v()
_(r,t1O)
if(_oz(z,0,e,s,gg)){t1O.wxVkey=1
var b3O=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var o4O=_n('view')
_rz(z,o4O,'class',3,e,s,gg)
var o6O=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var f7O=_v()
_(o6O,f7O)
if(_oz(z,6,e,s,gg)){f7O.wxVkey=1
var c8O=_v()
_(f7O,c8O)
var h9O=function(cAP,o0O,oBP,gg){
var aDP=_v()
_(oBP,aDP)
var tEP=_oz(z,10,cAP,o0O,gg)
var eFP=_gd(x[64],tEP,e_,d_)
if(eFP){
var bGP=_1z(z,9,cAP,o0O,gg) || {}
var cur_globalf=gg.f
aDP.wxXCkey=3
eFP(bGP,bGP,aDP,gg)
gg.f=cur_globalf
}
else _w(tEP,x[64],1,1573)
return oBP
}
c8O.wxXCkey=2
_2z(z,7,h9O,e,s,gg,c8O,'item','index','index')
}
else{f7O.wxVkey=2
var oHP=_v()
_(f7O,oHP)
if(_oz(z,11,e,s,gg)){oHP.wxVkey=1
}
oHP.wxXCkey=1
}
f7O.wxXCkey=1
_(o4O,o6O)
var x5O=_v()
_(o4O,x5O)
if(_oz(z,12,e,s,gg)){x5O.wxVkey=1
}
x5O.wxXCkey=1
_(b3O,o4O)
_(t1O,b3O)
}
var e2O=_v()
_(r,e2O)
if(_oz(z,13,e,s,gg)){e2O.wxVkey=1
}
t1O.wxXCkey=1
e2O.wxXCkey=1
return r
}
e_[x[64]]={f:m64,j:[],i:[],ti:[],ic:[]}
d_[x[65]]={}
d_[x[65]]["list"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_66()
var b=x[65]+':list'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/detail/index.wxml"],"",1)
if(p_[b]){_wl(b,x[65]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,7,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_mz(z,'view',['class',11,'style',1],[],cF,fE,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,13,cF,fE,gg)){oJ.wxVkey=1
var aL=_v()
_(oJ,aL)
if(_oz(z,14,cF,fE,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,15,cF,fE,gg)){lK.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(hG,cI)
return hG
}
xC.wxXCkey=2
_2z(z,9,oD,e,s,gg,xC,'record','index','index')
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m65=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_66()
var fKP=_n('view')
_rz(z,fKP,'class',0,e,s,gg)
var cLP=_v()
_(fKP,cLP)
if(_oz(z,1,e,s,gg)){cLP.wxVkey=1
var oNP=_v()
_(cLP,oNP)
var cOP=_oz(z,3,e,s,gg)
var oPP=_gd(x[65],cOP,e_,d_)
if(oPP){
var lQP=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
oNP.wxXCkey=3
oPP(lQP,lQP,oNP,gg)
gg.f=cur_globalf
}
else _w(cOP,x[65],1,1533)
var hMP=_v()
_(cLP,hMP)
if(_oz(z,4,e,s,gg)){hMP.wxVkey=1
}
hMP.wxXCkey=1
}
else{cLP.wxVkey=2
}
cLP.wxXCkey=1
_(r,fKP)
var oJP=_v()
_(r,oJP)
if(_oz(z,5,e,s,gg)){oJP.wxVkey=1
}
oJP.wxXCkey=1
return r
}
e_[x[65]]={f:m65,j:[],i:[],ti:[],ic:[]}
d_[x[66]]={}
var m66=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_67()
var tSP=_v()
_(r,tSP)
if(_oz(z,0,e,s,gg)){tSP.wxVkey=1
var eTP=_mz(z,'base-component',['bind:triggerPerformanceReport',1,'isTabPage',1],[],e,s,gg)
_(tSP,eTP)
}
var bUP=_n('novel-tab-bar')
_rz(z,bUP,'bind:triggerLxReport',3,e,s,gg)
_(r,bUP)
tSP.wxXCkey=1
tSP.wxXCkey=3
return r
}
e_[x[66]]={f:m66,j:[],i:[],ti:[],ic:[]}
d_[x[67]]={}
var m67=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_68()
var xWP=_v()
_(r,xWP)
if(_oz(z,0,e,s,gg)){xWP.wxVkey=1
var oXP=_n('base-component')
_rz(z,oXP,'isTabPage',1,e,s,gg)
_(xWP,oXP)
}
xWP.wxXCkey=1
xWP.wxXCkey=3
return r
}
e_[x[67]]={f:m67,j:[],i:[],ti:[],ic:[]}
d_[x[68]]={}
d_[x[68]]["historySearch"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_69()
var b=x[68]+':historySearch'
r.wxVkey=b
gg.f=$gdc(f_["./search/components/before-search/index.wxml"],"",1)
if(p_[b]){_wl(b,x[68]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var cF=_v()
_(xC,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
if(_oz(z,5,cI,oH,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
return oJ
}
cF.wxXCkey=2
_2z(z,3,hG,e,s,gg,cF,'item','index','index')
var oD=_v()
_(xC,oD)
if(_oz(z,6,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,7,e,s,gg)){fE.wxVkey=1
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
var m68=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_69()
var cZP=_n('view')
_rz(z,cZP,'class',8,e,s,gg)
var o4P=_v()
_(cZP,o4P)
var l5P=_oz(z,10,e,s,gg)
var a6P=_gd(x[68],l5P,e_,d_)
if(a6P){
var t7P=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
o4P.wxXCkey=3
a6P(t7P,t7P,o4P,gg)
gg.f=cur_globalf
}
else _w(l5P,x[68],1,1145)
var h1P=_v()
_(cZP,h1P)
if(_oz(z,11,e,s,gg)){h1P.wxVkey=1
}
else{h1P.wxVkey=2
var e8P=_v()
_(h1P,e8P)
if(_oz(z,12,e,s,gg)){e8P.wxVkey=1
var b9P=_v()
_(e8P,b9P)
var o0P=function(oBQ,xAQ,fCQ,gg){
var hEQ=_v()
_(fCQ,hEQ)
if(_oz(z,15,oBQ,xAQ,gg)){hEQ.wxVkey=1
}
hEQ.wxXCkey=1
return fCQ
}
b9P.wxXCkey=2
_2z(z,13,o0P,e,s,gg,b9P,'item','index','index')
}
e8P.wxXCkey=1
}
var o2P=_v()
_(cZP,o2P)
if(_oz(z,16,e,s,gg)){o2P.wxVkey=1
var oFQ=_mz(z,'delete-modal',['bind:clickConfirm',17,'bind:hideModal',1,'class',2],[],e,s,gg)
_(o2P,oFQ)
}
var c3P=_v()
_(cZP,c3P)
if(_oz(z,20,e,s,gg)){c3P.wxVkey=1
}
h1P.wxXCkey=1
o2P.wxXCkey=1
o2P.wxXCkey=3
c3P.wxXCkey=1
_(r,cZP)
return r
}
e_[x[68]]={f:m68,j:[],i:[],ti:[],ic:[]}
d_[x[69]]={}
var m69=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_70()
var oHQ=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var lIQ=_v()
_(oHQ,lIQ)
if(_oz(z,2,e,s,gg)){lIQ.wxVkey=1
}
var aJQ=_v()
_(oHQ,aJQ)
if(_oz(z,3,e,s,gg)){aJQ.wxVkey=1
}
lIQ.wxXCkey=1
aJQ.wxXCkey=1
_(r,oHQ)
return r
}
e_[x[69]]={f:m69,j:[],i:[],ti:[],ic:[]}
d_[x[70]]={}
var m70=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_71()
return r
}
e_[x[70]]={f:m70,j:[],i:[],ti:[],ic:[]}
d_[x[71]]={}
var m71=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_72()
var bMQ=_n('view')
_rz(z,bMQ,'class',0,e,s,gg)
var oNQ=_v()
_(bMQ,oNQ)
if(_oz(z,1,e,s,gg)){oNQ.wxVkey=1
var xOQ=_v()
_(oNQ,xOQ)
var oPQ=function(cRQ,fQQ,hSQ,gg){
var cUQ=_mz(z,'view',['bindtap',4,'class',1,'data-index',2,'data-item',3,'data-pos',4],[],cRQ,fQQ,gg)
var oVQ=_v()
_(cUQ,oVQ)
if(_oz(z,9,cRQ,fQQ,gg)){oVQ.wxVkey=1
}
oVQ.wxXCkey=1
_(hSQ,cUQ)
return hSQ
}
xOQ.wxXCkey=2
_2z(z,2,oPQ,e,s,gg,xOQ,'item','index','index')
}
else if(_oz(z,10,e,s,gg)){oNQ.wxVkey=2
}
oNQ.wxXCkey=1
_(r,bMQ)
return r
}
e_[x[71]]={f:m71,j:[],i:[],ti:[],ic:[]}
d_[x[72]]={}
d_[x[72]]["bookCard"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_73()
var b=x[72]+':bookCard'
r.wxVkey=b
gg.f=$gdc(f_["./search/pages/search/index.wxml"],"",1)
if(p_[b]){_wl(b,x[72]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',34,'class',1,'data-card-index',2,'data-page-index',3],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,38,e,s,gg)){xC.wxVkey=1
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
var m72=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_73()
var aXQ=_n('view')
_rz(z,aXQ,'class',0,e,s,gg)
var eZQ=_mz(z,'search-bar',['bind:onDelInputTap',1,'bind:onKeyInput',1,'bind:onNavBackIconTap',2,'bind:onSearchBarConfirm',3,'bind:onSearchBarFocused',4,'bind:onSearchResultFocusTap',5,'focus',6,'inputValue',7,'options',8,'pageType',9],[],e,s,gg)
_(aXQ,eZQ)
var tYQ=_v()
_(aXQ,tYQ)
if(_oz(z,11,e,s,gg)){tYQ.wxVkey=1
var b1Q=_mz(z,'sug-list',['bind:refreshSearchResult',12,'inputValue',1,'pageType',2],[],e,s,gg)
_(tYQ,b1Q)
}
else{tYQ.wxVkey=2
var o2Q=_n('view')
var x3Q=_v()
_(o2Q,x3Q)
if(_oz(z,15,e,s,gg)){x3Q.wxVkey=1
}
else{x3Q.wxVkey=2
var o4Q=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var f5Q=_v()
_(o4Q,f5Q)
if(_oz(z,18,e,s,gg)){f5Q.wxVkey=1
}
else{f5Q.wxVkey=2
var h7Q=_v()
_(f5Q,h7Q)
var o8Q=function(o0Q,c9Q,lAR,gg){
var tCR=_mz(z,'view',['class',23,'data-page-index',1],[],o0Q,c9Q,gg)
var eDR=_v()
_(tCR,eDR)
if(_oz(z,25,o0Q,c9Q,gg)){eDR.wxVkey=1
var bER=_v()
_(eDR,bER)
var oFR=function(oHR,xGR,fIR,gg){
var hKR=_v()
_(fIR,hKR)
var oLR=_oz(z,31,oHR,xGR,gg)
var cMR=_gd(x[72],oLR,e_,d_)
if(cMR){
var oNR=_1z(z,30,oHR,xGR,gg) || {}
var cur_globalf=gg.f
hKR.wxXCkey=3
cMR(oNR,oNR,hKR,gg)
gg.f=cur_globalf
}
else _w(oLR,x[72],1,2382)
return fIR
}
bER.wxXCkey=2
_2z(z,28,oFR,o0Q,c9Q,gg,bER,'card','cardIndex','cardIndex')
}
else{eDR.wxVkey=2
}
eDR.wxXCkey=1
_(lAR,tCR)
return lAR
}
h7Q.wxXCkey=2
_2z(z,21,o8Q,e,s,gg,h7Q,'pageData','pageIndex','pageIndex')
}
var c6Q=_v()
_(o4Q,c6Q)
if(_oz(z,32,e,s,gg)){c6Q.wxVkey=1
}
f5Q.wxXCkey=1
c6Q.wxXCkey=1
_(x3Q,o4Q)
}
x3Q.wxXCkey=1
_(tYQ,o2Q)
}
tYQ.wxXCkey=1
tYQ.wxXCkey=3
_(r,aXQ)
return r
}
e_[x[72]]={f:m72,j:[],i:[],ti:[],ic:[]}
d_[x[73]]={}
var m73=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_74()
var aPR=_n('view')
_rz(z,aPR,'class',0,e,s,gg)
var tQR=_mz(z,'search-bar',['bind:onDelInputTap',1,'bind:onKeyInput',1,'bind:onSearchBarConfirm',2,'bind:onSearchBarFocused',3,'focus',4,'globalId',5,'inputValue',6,'options',7,'pageType',8,'placeholder',9,'searchId',10],[],e,s,gg)
_(aPR,tQR)
var eRR=_n('view')
_rz(z,eRR,'id',12,e,s,gg)
var bSR=_mz(z,'before-search',['bind:clickLabelItem',13,'inputValue',1,'options',2,'placeholder',3,'searchId',4,'source',5],[],e,s,gg)
_(eRR,bSR)
var oTR=_mz(z,'sug-list',['inputValue',19,'pageType',1,'placeholder',2,'searchId',3],[],e,s,gg)
_(eRR,oTR)
_(aPR,eRR)
_(r,aPR)
return r
}
e_[x[73]]={f:m73,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
return root;
}
}
}

				global.__wxAppCode__['plugin-private://wx4550a456696a513a/app.json'] = {"pages":["pages/index/index","pages/bookShelf/index","pages/reader/index","pages/welfareArea/index/index"],"subPackages":[{"root":"pages/bookHighScore","pages":["index"]},{"root":"pages/bookHistory","pages":["index"]},{"root":"pages/changeTaste","pages":["index"]},{"root":"pages/inform","pages":["index"]},{"root":"pages/welfareArea/detail","pages":["index"]},{"root":"pages/welfareArea/lite","pages":["index"]},{"root":"search","pages":["pages/searchEdu/index","pages/search/index"]}],"window":{"backgroundTextStyle":"light","navigationBarBackgroundColor":"#fff","navigationBarTitleText":"","navigationBarTextStyle":"black"},"__warning__":"无效的 page.json [\"pages\"]、page.json [\"subPackages\"]、page.json [\"window\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/app.wxml'] = [$gwx_wx4550a456696a513a, './app.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/app.wxml'] = $gwx_wx4550a456696a513a( './app.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/addToShelfModal/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/addToShelfModal/index.wxml'] = [$gwx_wx4550a456696a513a, './components/addToShelfModal/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/addToShelfModal/index.wxml'] = $gwx_wx4550a456696a513a( './components/addToShelfModal/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/app-subscribe/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/app-subscribe/index.wxml'] = [$gwx_wx4550a456696a513a, './components/app-subscribe/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/app-subscribe/index.wxml'] = $gwx_wx4550a456696a513a( './components/app-subscribe/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/audio-player/components/audio-content/index.json'] = {};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/audio-player/components/audio-content/index.wxml'] = [$gwx_wx4550a456696a513a, './components/audio-player/components/audio-content/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/audio-player/components/audio-content/index.wxml'] = $gwx_wx4550a456696a513a( './components/audio-player/components/audio-content/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/audio-player/components/playbackRateSelector/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/audio-player/components/playbackRateSelector/index.wxml'] = [$gwx_wx4550a456696a513a, './components/audio-player/components/playbackRateSelector/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/audio-player/components/playbackRateSelector/index.wxml'] = $gwx_wx4550a456696a513a( './components/audio-player/components/playbackRateSelector/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/audio-player/index.json'] = {"usingComponents":{"audio-content":"./components/audio-content/index","playbackRateSelector":"./components/playbackRateSelector/index","listenTaskCapsule":"../listen-task-capsule/index","mtSlider":"../slider/index"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/audio-player/index.wxml'] = [$gwx_wx4550a456696a513a, './components/audio-player/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/audio-player/index.wxml'] = $gwx_wx4550a456696a513a( './components/audio-player/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/book-comment-textarea/index.json'] = {};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/book-comment-textarea/index.wxml'] = [$gwx_wx4550a456696a513a, './components/book-comment-textarea/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/book-comment-textarea/index.wxml'] = $gwx_wx4550a456696a513a( './components/book-comment-textarea/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/book-end-recommend/index.json'] = {};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/book-end-recommend/index.wxml'] = [$gwx_wx4550a456696a513a, './components/book-end-recommend/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/book-end-recommend/index.wxml'] = $gwx_wx4550a456696a513a( './components/book-end-recommend/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/bookContent/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/bookContent/index.wxml'] = [$gwx_wx4550a456696a513a, './components/bookContent/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/bookContent/index.wxml'] = $gwx_wx4550a456696a513a( './components/bookContent/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/bookstoreLeaveModal/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/bookstoreLeaveModal/index.wxml'] = [$gwx_wx4550a456696a513a, './components/bookstoreLeaveModal/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/bookstoreLeaveModal/index.wxml'] = $gwx_wx4550a456696a513a( './components/bookstoreLeaveModal/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/cash-task-card/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/cash-task-card/index.wxml'] = [$gwx_wx4550a456696a513a, './components/cash-task-card/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/cash-task-card/index.wxml'] = $gwx_wx4550a456696a513a( './components/cash-task-card/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/chapter-end-recommend/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/chapter-end-recommend/index.wxml'] = [$gwx_wx4550a456696a513a, './components/chapter-end-recommend/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/chapter-end-recommend/index.wxml'] = $gwx_wx4550a456696a513a( './components/chapter-end-recommend/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/coupon-guide/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/coupon-guide/index.wxml'] = [$gwx_wx4550a456696a513a, './components/coupon-guide/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/coupon-guide/index.wxml'] = $gwx_wx4550a456696a513a( './components/coupon-guide/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/coupon-modal/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/coupon-modal/index.wxml'] = [$gwx_wx4550a456696a513a, './components/coupon-modal/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/coupon-modal/index.wxml'] = $gwx_wx4550a456696a513a( './components/coupon-modal/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/coupon-task/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/coupon-task/index.wxml'] = [$gwx_wx4550a456696a513a, './components/coupon-task/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/coupon-task/index.wxml'] = $gwx_wx4550a456696a513a( './components/coupon-task/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/delete-btn/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/delete-btn/index.wxml'] = [$gwx_wx4550a456696a513a, './components/delete-btn/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/delete-btn/index.wxml'] = $gwx_wx4550a456696a513a( './components/delete-btn/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/drawer/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/drawer/index.wxml'] = [$gwx_wx4550a456696a513a, './components/drawer/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/drawer/index.wxml'] = $gwx_wx4550a456696a513a( './components/drawer/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/enterGuideModal/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/enterGuideModal/index.wxml'] = [$gwx_wx4550a456696a513a, './components/enterGuideModal/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/enterGuideModal/index.wxml'] = $gwx_wx4550a456696a513a( './components/enterGuideModal/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/highScoreCard/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/highScoreCard/index.wxml'] = [$gwx_wx4550a456696a513a, './components/highScoreCard/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/highScoreCard/index.wxml'] = $gwx_wx4550a456696a513a( './components/highScoreCard/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/hookModal/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/hookModal/index.wxml'] = [$gwx_wx4550a456696a513a, './components/hookModal/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/hookModal/index.wxml'] = $gwx_wx4550a456696a513a( './components/hookModal/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/index-add-favorite-btn/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/index-add-favorite-btn/index.wxml'] = [$gwx_wx4550a456696a513a, './components/index-add-favorite-btn/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/index-add-favorite-btn/index.wxml'] = $gwx_wx4550a456696a513a( './components/index-add-favorite-btn/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/index-search-bar/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/index-search-bar/index.wxml'] = [$gwx_wx4550a456696a513a, './components/index-search-bar/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/index-search-bar/index.wxml'] = $gwx_wx4550a456696a513a( './components/index-search-bar/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/listen-task-capsule/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/listen-task-capsule/index.wxml'] = [$gwx_wx4550a456696a513a, './components/listen-task-capsule/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/listen-task-capsule/index.wxml'] = $gwx_wx4550a456696a513a( './components/listen-task-capsule/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/listenCard/index.json'] = {};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/listenCard/index.wxml'] = [$gwx_wx4550a456696a513a, './components/listenCard/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/listenCard/index.wxml'] = $gwx_wx4550a456696a513a( './components/listenCard/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/login-reminder/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/login-reminder/index.wxml'] = [$gwx_wx4550a456696a513a, './components/login-reminder/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/login-reminder/index.wxml'] = $gwx_wx4550a456696a513a( './components/login-reminder/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/modal/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/modal/index.wxml'] = [$gwx_wx4550a456696a513a, './components/modal/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/modal/index.wxml'] = $gwx_wx4550a456696a513a( './components/modal/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/newUserWelfareModal/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/newUserWelfareModal/index.wxml'] = [$gwx_wx4550a456696a513a, './components/newUserWelfareModal/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/newUserWelfareModal/index.wxml'] = $gwx_wx4550a456696a513a( './components/newUserWelfareModal/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/nodata/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/nodata/index.wxml'] = [$gwx_wx4550a456696a513a, './components/nodata/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/nodata/index.wxml'] = $gwx_wx4550a456696a513a( './components/nodata/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/notValidBook/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/notValidBook/index.wxml'] = [$gwx_wx4550a456696a513a, './components/notValidBook/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/notValidBook/index.wxml'] = $gwx_wx4550a456696a513a( './components/notValidBook/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/novel-tab-bar/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/novel-tab-bar/index.wxml'] = [$gwx_wx4550a456696a513a, './components/novel-tab-bar/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/novel-tab-bar/index.wxml'] = $gwx_wx4550a456696a513a( './components/novel-tab-bar/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/book-feed/index.json'] = {"component":true,"usingComponents":{"recommendListBookComp":"../recommend-list-book-comp/index"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/book-feed/index.wxml'] = [$gwx_wx4550a456696a513a, './components/public/book-feed/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/book-feed/index.wxml'] = $gwx_wx4550a456696a513a( './components/public/book-feed/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/novel-mine/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/novel-mine/index.wxml'] = [$gwx_wx4550a456696a513a, './components/public/novel-mine/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/novel-mine/index.wxml'] = $gwx_wx4550a456696a513a( './components/public/novel-mine/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/recommend-for-entertainment/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/recommend-for-entertainment/index.wxml'] = [$gwx_wx4550a456696a513a, './components/public/recommend-for-entertainment/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/recommend-for-entertainment/index.wxml'] = $gwx_wx4550a456696a513a( './components/public/recommend-for-entertainment/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/recommend-list-book-comp/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/recommend-list-book-comp/index.wxml'] = [$gwx_wx4550a456696a513a, './components/public/recommend-list-book-comp/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/recommend-list-book-comp/index.wxml'] = $gwx_wx4550a456696a513a( './components/public/recommend-list-book-comp/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/rank-list-book/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/rank-list-book/index.wxml'] = [$gwx_wx4550a456696a513a, './components/rank-list-book/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/rank-list-book/index.wxml'] = $gwx_wx4550a456696a513a( './components/rank-list-book/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/rank-list/index.json'] = {"component":true,"usingComponents":{"rank-list-book":"../rank-list-book/index","nodata":"../nodata/index"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/rank-list/index.wxml'] = [$gwx_wx4550a456696a513a, './components/rank-list/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/rank-list/index.wxml'] = $gwx_wx4550a456696a513a( './components/rank-list/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/reader-config/index.json'] = {"component":true,"usingComponents":{"bookContent":"../../components/bookContent/index","mtSlider":"../slider/index"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/reader-config/index.wxml'] = [$gwx_wx4550a456696a513a, './components/reader-config/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/reader-config/index.wxml'] = $gwx_wx4550a456696a513a( './components/reader-config/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/readerLeaveModal/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/readerLeaveModal/index.wxml'] = [$gwx_wx4550a456696a513a, './components/readerLeaveModal/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/readerLeaveModal/index.wxml'] = $gwx_wx4550a456696a513a( './components/readerLeaveModal/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/reading-area/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/reading-area/index.wxml'] = [$gwx_wx4550a456696a513a, './components/reading-area/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/reading-area/index.wxml'] = $gwx_wx4550a456696a513a( './components/reading-area/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/readingBanner/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/readingBanner/index.wxml'] = [$gwx_wx4550a456696a513a, './components/readingBanner/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/readingBanner/index.wxml'] = $gwx_wx4550a456696a513a( './components/readingBanner/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/recommend-list-book/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/recommend-list-book/index.wxml'] = [$gwx_wx4550a456696a513a, './components/recommend-list-book/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/recommend-list-book/index.wxml'] = $gwx_wx4550a456696a513a( './components/recommend-list-book/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/scene-task-modal/index.json'] = {"component":true,"usingComponents":{"app-subscribe":"../app-subscribe/index"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/scene-task-modal/index.wxml'] = [$gwx_wx4550a456696a513a, './components/scene-task-modal/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/scene-task-modal/index.wxml'] = $gwx_wx4550a456696a513a( './components/scene-task-modal/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/select-taste/index.json'] = {};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/select-taste/index.wxml'] = [$gwx_wx4550a456696a513a, './components/select-taste/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/select-taste/index.wxml'] = $gwx_wx4550a456696a513a( './components/select-taste/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/slider/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/slider/index.wxml'] = [$gwx_wx4550a456696a513a, './components/slider/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/slider/index.wxml'] = $gwx_wx4550a456696a513a( './components/slider/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/stopNewUserBackModal/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/stopNewUserBackModal/index.wxml'] = [$gwx_wx4550a456696a513a, './components/stopNewUserBackModal/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/stopNewUserBackModal/index.wxml'] = $gwx_wx4550a456696a513a( './components/stopNewUserBackModal/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/task-capsule/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/task-capsule/index.wxml'] = [$gwx_wx4550a456696a513a, './components/task-capsule/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/task-capsule/index.wxml'] = $gwx_wx4550a456696a513a( './components/task-capsule/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/task-of-coin/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/task-of-coin/index.wxml'] = [$gwx_wx4550a456696a513a, './components/task-of-coin/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/task-of-coin/index.wxml'] = $gwx_wx4550a456696a513a( './components/task-of-coin/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/taskWelfareLimit/index.json'] = {};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/taskWelfareLimit/index.wxml'] = [$gwx_wx4550a456696a513a, './components/taskWelfareLimit/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/taskWelfareLimit/index.wxml'] = $gwx_wx4550a456696a513a( './components/taskWelfareLimit/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/updatePushModal/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/updatePushModal/index.wxml'] = [$gwx_wx4550a456696a513a, './components/updatePushModal/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/updatePushModal/index.wxml'] = $gwx_wx4550a456696a513a( './components/updatePushModal/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/welfare-aside/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/welfare-aside/index.wxml'] = [$gwx_wx4550a456696a513a, './components/welfare-aside/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/components/welfare-aside/index.wxml'] = $gwx_wx4550a456696a513a( './components/welfare-aside/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/custom-tab-bar/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/custom-tab-bar/index.wxml'] = [$gwx_wx4550a456696a513a, './custom-tab-bar/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/custom-tab-bar/index.wxml'] = $gwx_wx4550a456696a513a( './custom-tab-bar/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/bookHighScore/index.json'] = {"navigationStyle":"custom","usingComponents":{"nodata":"../../components/nodata/index","modal":"../../components/modal/index","delete-btn":"../../components/delete-btn/index","audioPlayer":"../../components/audio-player/index"},"hideCapsuleButtons":true,"__warning__":"无效的 page.json [\"hideCapsuleButtons\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/bookHighScore/index.wxml'] = [$gwx_wx4550a456696a513a, './pages/bookHighScore/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/bookHighScore/index.wxml'] = $gwx_wx4550a456696a513a( './pages/bookHighScore/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/bookHistory/index.json'] = {"navigationStyle":"custom","usingComponents":{"nodata":"../../components/nodata/index","modal":"../../components/modal/index","delete-btn":"../../components/delete-btn/index","audioPlayer":"../../components/audio-player/index"},"hideCapsuleButtons":true,"__warning__":"无效的 page.json [\"hideCapsuleButtons\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/bookHistory/index.wxml'] = [$gwx_wx4550a456696a513a, './pages/bookHistory/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/bookHistory/index.wxml'] = $gwx_wx4550a456696a513a( './pages/bookHistory/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/bookShelf/index.json'] = {"navigationStyle":"custom","enablePullDownRefresh":true,"backgroundTextStyle":"dark","usingComponents":{"novel-tab-bar":"../../components/novel-tab-bar/index","nodata":"../../components/nodata/index","modal":"../../components/modal/index","delete-btn":"../../components/delete-btn/index","welfare-aside":"../../components/welfare-aside/index","bookstoreLeaveModal":"../../components/bookstoreLeaveModal/index","audioPlayer":"../../components/audio-player/index","updatePushModal":"../../components/updatePushModal/index","scene-task-modal":"../../components/scene-task-modal/index"},"backgroundColor":"#FFFFFF","backgroundColorBottom":"#FFFFFF","hideCapsuleButtons":true,"__warning__":"无效的 page.json [\"hideCapsuleButtons\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/bookShelf/index.wxml'] = [$gwx_wx4550a456696a513a, './pages/bookShelf/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/bookShelf/index.wxml'] = $gwx_wx4550a456696a513a( './pages/bookShelf/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/changeTaste/index.json'] = {"navigationStyle":"custom","enablePullDownRefresh":false,"usingComponents":{"nodata":"../../components/nodata/index","audioPlayer":"../../components/audio-player/index"},"hideCapsuleButtons":true,"__warning__":"无效的 page.json [\"hideCapsuleButtons\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/changeTaste/index.wxml'] = [$gwx_wx4550a456696a513a, './pages/changeTaste/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/changeTaste/index.wxml'] = $gwx_wx4550a456696a513a( './pages/changeTaste/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/index/index.json'] = {"navigationStyle":"custom","enablePullDownRefresh":true,"backgroundTextStyle":"dark","usingComponents":{"index-search-bar":"../../components/index-search-bar/index","recommend-list-book":"../../components/recommend-list-book/index","select-taste":"../../components/select-taste/index","nodata":"../../components/nodata/index","bookstoreLeaveModal":"../../components/bookstoreLeaveModal/index","readingBanner":"../../components/readingBanner/index","rank-list":"../../components/rank-list/index","welfare-aside":"../../components/welfare-aside/index","novel-tab-bar":"../../components/novel-tab-bar/index","custom-tab-bar":"../../custom-tab-bar/index","audioPlayer":"../../components/audio-player/index","scene-task-modal":"../../components/scene-task-modal/index","listenCard":"../../components/listenCard/index","highScoreCard":"../../components/highScoreCard/index","reading-area":"../../components/reading-area/index","index-add-favorite-btn":"../../components/index-add-favorite-btn/index"},"backgroundColor":"#FFD100","backgroundColorBottom":"#F5F5F5","hideCapsuleButtons":true,"__warning__":"无效的 page.json [\"hideCapsuleButtons\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/index/index.wxml'] = [$gwx_wx4550a456696a513a, './pages/index/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/index/index.wxml'] = $gwx_wx4550a456696a513a( './pages/index/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/inform/index.json'] = {"navigationBarTitleText":"举报反馈"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/inform/index.wxml'] = [$gwx_wx4550a456696a513a, './pages/inform/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/inform/index.wxml'] = $gwx_wx4550a456696a513a( './pages/inform/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/audio-listen/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/audio-listen/index.wxml'] = [$gwx_wx4550a456696a513a, './pages/reader/components/audio-listen/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/audio-listen/index.wxml'] = $gwx_wx4550a456696a513a( './pages/reader/components/audio-listen/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/audio-volume/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/audio-volume/index.wxml'] = [$gwx_wx4550a456696a513a, './pages/reader/components/audio-volume/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/audio-volume/index.wxml'] = $gwx_wx4550a456696a513a( './pages/reader/components/audio-volume/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/bottom-task-modal/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/bottom-task-modal/index.wxml'] = [$gwx_wx4550a456696a513a, './pages/reader/components/bottom-task-modal/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/bottom-task-modal/index.wxml'] = $gwx_wx4550a456696a513a( './pages/reader/components/bottom-task-modal/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/cover-book-comment/index.json'] = {};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/cover-book-comment/index.wxml'] = [$gwx_wx4550a456696a513a, './pages/reader/components/cover-book-comment/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/cover-book-comment/index.wxml'] = $gwx_wx4550a456696a513a( './pages/reader/components/cover-book-comment/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/index.json'] = {"navigationStyle":"custom","enablePullDownRefresh":false,"disableScroll":true,"usingComponents":{"notValidBook":"../../components/notValidBook/index","hookModal":"../../components/hookModal/index","taskOfCoin":"../../components/task-of-coin/index","couponModal":"../../components/coupon-modal/index","couponGuide":"../../components/coupon-guide/index","couponTask":"../../components/coupon-task/index","audioPlayer":"../../components/audio-player/index","taskCapsule":"../../components/task-capsule/index","readerConfig":"../../components/reader-config/index","mtDrawer":"../../components/drawer/index","loginReminder":"../../components/login-reminder/index","newUserWelfareModal":"../../components/newUserWelfareModal/index","stopNewUserBackModal":"../../components/stopNewUserBackModal/index","readerLeaveModal":"../../components/readerLeaveModal/index","chapterEndRecommend":"../../components/chapter-end-recommend/index","bookEndRecommend":"../../components/book-end-recommend/index","cover-book-comment":"../reader/components/cover-book-comment/index","addToShelfModal":"../../components/addToShelfModal/index","audioListen":"./components/audio-listen/index","bookCommentTextarea":"../../components/book-comment-textarea/index","audioVolume":"./components/audio-volume/index","enterGuideModal":"../../components/enterGuideModal/index","bottomTaskModal":"./components/bottom-task-modal/index","taskWelfareLimit":"../../components/taskWelfareLimit/index","appSubscribe":"../../components/app-subscribe/index"},"hideCapsuleButtons":true,"initialRenderingCache":"dynamic","initialRenderingSnapshot":true,"__warning__":"无效的 page.json [\"hideCapsuleButtons\"]、page.json [\"initialRenderingSnapshot\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/index.wxml'] = [$gwx_wx4550a456696a513a, './pages/reader/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/index.wxml'] = $gwx_wx4550a456696a513a( './pages/reader/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/base/index.json'] = {"component":true,"usingComponents":{"sign-area":"../signArea/index","task-area":"../taskArea/index","withdraw-area":"../withdrawArea/index","novel-tab-bar":"../../../../components/novel-tab-bar/index","scene-task-modal":"../../../../components/scene-task-modal/index","cash-task-card":"../../../../components/cash-task-card/index"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/base/index.wxml'] = [$gwx_wx4550a456696a513a, './pages/welfareArea/components/base/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/base/index.wxml'] = $gwx_wx4550a456696a513a( './pages/welfareArea/components/base/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/signArea/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/signArea/index.wxml'] = [$gwx_wx4550a456696a513a, './pages/welfareArea/components/signArea/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/signArea/index.wxml'] = $gwx_wx4550a456696a513a( './pages/welfareArea/components/signArea/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/taskArea/index.json'] = {"component":true,"usingComponents":{"scene-task-modal":"../../../../components/scene-task-modal/index"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/taskArea/index.wxml'] = [$gwx_wx4550a456696a513a, './pages/welfareArea/components/taskArea/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/taskArea/index.wxml'] = $gwx_wx4550a456696a513a( './pages/welfareArea/components/taskArea/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/withdrawArea/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/withdrawArea/index.wxml'] = [$gwx_wx4550a456696a513a, './pages/welfareArea/components/withdrawArea/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/withdrawArea/index.wxml'] = $gwx_wx4550a456696a513a( './pages/welfareArea/components/withdrawArea/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/detail/index.json'] = {"navigationStyle":"custom","navigationBarTextStyle":"black","hideCapsuleButtons":true,"usingComponents":{"audioPlayer":"../../../components/audio-player/index"},"__warning__":"无效的 page.json [\"hideCapsuleButtons\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/detail/index.wxml'] = [$gwx_wx4550a456696a513a, './pages/welfareArea/detail/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/detail/index.wxml'] = $gwx_wx4550a456696a513a( './pages/welfareArea/detail/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/index/index.json'] = {"navigationStyle":"custom","enablePullDownRefresh":true,"usingComponents":{"base-component":"../components/base/index","novel-tab-bar":"../../../components/novel-tab-bar/index","audioPlayer":"../../../components/audio-player/index"},"navigationBarTextStyle":"black","hideCapsuleButtons":true,"__warning__":"无效的 page.json [\"hideCapsuleButtons\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/index/index.wxml'] = [$gwx_wx4550a456696a513a, './pages/welfareArea/index/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/index/index.wxml'] = $gwx_wx4550a456696a513a( './pages/welfareArea/index/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/lite/index.json'] = {"navigationStyle":"custom","enablePullDownRefresh":true,"usingComponents":{"base-component":"../components/base/index","audioPlayer":"../../../components/audio-player/index"},"navigationBarTextStyle":"black","hideCapsuleButtons":true,"__warning__":"无效的 page.json [\"hideCapsuleButtons\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/lite/index.wxml'] = [$gwx_wx4550a456696a513a, './pages/welfareArea/lite/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/lite/index.wxml'] = $gwx_wx4550a456696a513a( './pages/welfareArea/lite/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/plugin.json'] = {"publicComponents":{"book-feed":"components/public/book-feed/index","recommend-for-entertainment":"components/public/recommend-for-entertainment/index","novel-mine":"components/public/novel-mine/index"},"pages":{"index":"pages/index/index","bookShelf":"pages/bookShelf/index","bookHistory":"pages/bookHistory/index","bookHighScore":"pages/bookHighScore/index","reader":"pages/reader/index","inform":"pages/inform/index","changeTaste":"pages/changeTaste/index","searchEdu":"search/pages/searchEdu/index","search":"search/pages/search/index","welfareArea/index":"pages/welfareArea/index/index","welfareArea/detail":"pages/welfareArea/detail/index","welfareArea/lite":"pages/welfareArea/lite/index"},"main":"export.js"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/plugin.wxml'] = [$gwx_wx4550a456696a513a, './plugin.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/plugin.wxml'] = $gwx_wx4550a456696a513a( './plugin.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/project.config.json'] = {"description":"项目配置文件","packOptions":{"ignore":[]},"setting":{"bundle":false,"userConfirmedBundleSwitch":false,"urlCheck":true,"scopeDataCheck":false,"coverView":true,"es6":true,"postcss":true,"compileHotReLoad":false,"lazyloadPlaceholderEnable":false,"preloadBackgroundData":false,"minified":true,"autoAudits":false,"newFeature":false,"uglifyFileName":false,"uploadWithSourceMap":true,"useIsolateContext":true,"nodeModules":false,"enhance":true,"useMultiFrameRuntime":true,"useApiHook":true,"useApiHostProcess":true,"showShadowRootInWxmlPanel":true,"packNpmManually":false,"enableEngineNative":false,"packNpmRelationList":[],"minifyWXSS":true,"showES6CompileOption":false},"compileType":"miniprogram","libVersion":"2.21.1","appid":"wx9dc6c28696e86c51","projectname":"miniprogram-1","debugOptions":{"hidedInDevtools":[]},"scripts":{},"staticServerOptions":{"baseURL":"","servePath":""},"isGameTourist":false,"condition":{"search":{"list":[]},"conversation":{"list":[]},"game":{"list":[]},"plugin":{"list":[]},"gamePlugin":{"list":[]},"miniprogram":{"list":[]}},"__warning__":"无效的 page.json [\"description\"]、page.json [\"packOptions\"]、page.json [\"setting\"]、page.json [\"compileType\"]、page.json [\"libVersion\"]、page.json [\"appid\"]、page.json [\"projectname\"]、page.json [\"debugOptions\"]、page.json [\"scripts\"]、page.json [\"staticServerOptions\"]、page.json [\"isGameTourist\"]、page.json [\"condition\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/project.config.wxml'] = [$gwx_wx4550a456696a513a, './project.config.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/project.config.wxml'] = $gwx_wx4550a456696a513a( './project.config.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/before-search/index.json'] = {"component":true,"usingComponents":{"delete-modal":"../searchHistoryDeleteModal/index"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/before-search/index.wxml'] = [$gwx_wx4550a456696a513a, './search/components/before-search/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/before-search/index.wxml'] = $gwx_wx4550a456696a513a( './search/components/before-search/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/search-bar/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/search-bar/index.wxml'] = [$gwx_wx4550a456696a513a, './search/components/search-bar/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/search-bar/index.wxml'] = $gwx_wx4550a456696a513a( './search/components/search-bar/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/searchHistoryDeleteModal/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/searchHistoryDeleteModal/index.wxml'] = [$gwx_wx4550a456696a513a, './search/components/searchHistoryDeleteModal/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/searchHistoryDeleteModal/index.wxml'] = $gwx_wx4550a456696a513a( './search/components/searchHistoryDeleteModal/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/sug-list/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/sug-list/index.wxml'] = [$gwx_wx4550a456696a513a, './search/components/sug-list/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/sug-list/index.wxml'] = $gwx_wx4550a456696a513a( './search/components/sug-list/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/search/pages/search/index.json'] = {"navigationStyle":"custom","hideCapsuleButtons":true,"usingComponents":{"search-bar":"../../components/search-bar/index","sug-list":"../../components/sug-list/index","audioPlayer":"../../../components/audio-player/index"},"__warning__":"无效的 page.json [\"hideCapsuleButtons\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/search/pages/search/index.wxml'] = [$gwx_wx4550a456696a513a, './search/pages/search/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/search/pages/search/index.wxml'] = $gwx_wx4550a456696a513a( './search/pages/search/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/search/pages/searchEdu/index.json'] = {"navigationStyle":"custom","hideCapsuleButtons":true,"usingComponents":{"search-bar":"../../components/search-bar/index","before-search":"../../components/before-search/index","sug-list":"../../components/sug-list/index","audioPlayer":"../../../components/audio-player/index"},"__warning__":"无效的 page.json [\"hideCapsuleButtons\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/search/pages/searchEdu/index.wxml'] = [$gwx_wx4550a456696a513a, './search/pages/searchEdu/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/search/pages/searchEdu/index.wxml'] = $gwx_wx4550a456696a513a( './search/pages/searchEdu/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4550a456696a513a/sitemap.json'] = {"desc":"关于本文件的更多信息，请参考文档 https://developers.weixin.qq.com/miniprogram/dev/framework/sitemap.html","rules":[{"action":"allow","page":"*"}],"__warning__":"无效的 page.json [\"desc\"]、page.json [\"rules\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4550a456696a513a/sitemap.wxml'] = [$gwx_wx4550a456696a513a, './sitemap.wxml' ];else global.__wxAppCode__['plugin-private://wx4550a456696a513a/sitemap.wxml'] = $gwx_wx4550a456696a513a( './sitemap.wxml' );
	
				define("@babel/runtime/helpers/Arrayincludes.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
Array.prototype.includes||Object.defineProperty(Array.prototype,"includes",{value:function(r,e){if(null==this)throw new TypeError('"this" is null or not defined');var t=Object(this),n=t.length>>>0;if(0==n)return!1;for(var i,o,a=0|e,u=Math.max(0<=a?a:n-Math.abs(a),0);u<n;){if((i=t[u])===(o=r)||"number"==typeof i&&"number"==typeof o&&isNaN(i)&&isNaN(o))return!0;u++}return!1}});
 
 			}); 
		define("@babel/runtime/helpers/Objectentries.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
Object.entries||(Object.entries=function(e){for(var r=Object.keys(e),t=r.length,n=new Array(t);t--;)n[t]=[r[t],e[r[t]]];return n}); 
 			}); 
		define("@babel/runtime/helpers/arrayLikeToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _arrayLikeToArray(r,a){(null==a||a>r.length)&&(a=r.length);for(var e=0,n=new Array(a);e<a;e++)n[e]=r[e];return n}module.exports=_arrayLikeToArray; 
 			}); 
		define("@babel/runtime/helpers/arrayWithHoles.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _arrayWithHoles(r){if(Array.isArray(r))return r}module.exports=_arrayWithHoles; 
 			}); 
		define("@babel/runtime/helpers/arrayWithoutHoles.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var arrayLikeToArray=require("./arrayLikeToArray");function _arrayWithoutHoles(r){if(Array.isArray(r))return arrayLikeToArray(r)}module.exports=_arrayWithoutHoles; 
 			}); 
		define("@babel/runtime/helpers/assertThisInitialized.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _assertThisInitialized(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}module.exports=_assertThisInitialized; 
 			}); 
		define("@babel/runtime/helpers/asyncToGenerator.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function asyncGeneratorStep(n,e,r,t,o,a,c){try{var i=n[a](c),u=i.value}catch(n){return void r(n)}i.done?e(u):Promise.resolve(u).then(t,o)}function _asyncToGenerator(n){return function(){var e=this,r=arguments;return new Promise((function(t,o){var a=n.apply(e,r);function c(n){asyncGeneratorStep(a,t,o,c,i,"next",n)}function i(n){asyncGeneratorStep(a,t,o,c,i,"throw",n)}c(void 0)}))}}module.exports=_asyncToGenerator; 
 			}); 
		define("@babel/runtime/helpers/classCallCheck.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _classCallCheck(a,l){if(!(a instanceof l))throw new TypeError("Cannot call a class as a function")}module.exports=_classCallCheck; 
 			}); 
		define("@babel/runtime/helpers/createClass.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _defineProperties(e,r){for(var t=0;t<r.length;t++){var n=r[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}function _createClass(e,r,t){return r&&_defineProperties(e.prototype,r),t&&_defineProperties(e,t),e}module.exports=_createClass; 
 			}); 
		define("@babel/runtime/helpers/createSuper.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var getPrototypeOf=require("./getPrototypeOf"),isNativeReflectConstruct=require("./isNativeReflectConstruct"),possibleConstructorReturn=require("./possibleConstructorReturn");function _createSuper(t){var e=isNativeReflectConstruct();return function(){var r,o=getPrototypeOf(t);if(e){var s=getPrototypeOf(this).constructor;r=Reflect.construct(o,arguments,s)}else r=o.apply(this,arguments);return possibleConstructorReturn(this,r)}}module.exports=_createSuper; 
 			}); 
		define("@babel/runtime/helpers/defineProperty.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _defineProperty(e,r,n){return r in e?Object.defineProperty(e,r,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[r]=n,e}module.exports=_defineProperty; 
 			}); 
		define("@babel/runtime/helpers/extends.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _extends(){return module.exports=_extends=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},_extends.apply(this,arguments)}module.exports=_extends; 
 			}); 
		define("@babel/runtime/helpers/get.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var superPropBase=require("./superPropBase");function _get(e,t,r){return"undefined"!=typeof Reflect&&Reflect.get?module.exports=_get=Reflect.get:module.exports=_get=function(e,t,r){var o=superPropBase(e,t);if(o){var u=Object.getOwnPropertyDescriptor(o,t);return u.get?u.get.call(r):u.value}},_get(e,t,r||e)}module.exports=_get; 
 			}); 
		define("@babel/runtime/helpers/getPrototypeOf.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _getPrototypeOf(t){return module.exports=_getPrototypeOf=Object.setPrototypeOf?Object.getPrototypeOf:function(t){return t.__proto__||Object.getPrototypeOf(t)},_getPrototypeOf(t)}module.exports=_getPrototypeOf; 
 			}); 
		define("@babel/runtime/helpers/inherits.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var setPrototypeOf=require("./setPrototypeOf");function _inherits(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),t&&setPrototypeOf(e,t)}module.exports=_inherits; 
 			}); 
		define("@babel/runtime/helpers/interopRequireDefault.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _interopRequireDefault(e){return e&&e.__esModule?e:{default:e}}module.exports=_interopRequireDefault; 
 			}); 
		define("@babel/runtime/helpers/isNativeReflectConstruct.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _isNativeReflectConstruct(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Date.prototype.toString.call(Reflect.construct(Date,[],(function(){}))),!0}catch(t){return!1}}module.exports=_isNativeReflectConstruct; 
 			}); 
		define("@babel/runtime/helpers/iterableToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _iterableToArray(r){if("undefined"!=typeof Symbol&&Symbol.iterator in Object(r))return Array.from(r)}module.exports=_iterableToArray; 
 			}); 
		define("@babel/runtime/helpers/iterableToArrayLimit.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _iterableToArrayLimit(r,t){if("undefined"!=typeof Symbol&&Symbol.iterator in Object(r)){var e=[],i=!0,o=!1,l=void 0;try{for(var n,a=r[Symbol.iterator]();!(i=(n=a.next()).done)&&(e.push(n.value),!t||e.length!==t);i=!0);}catch(r){o=!0,l=r}finally{try{i||null==a.return||a.return()}finally{if(o)throw l}}return e}}module.exports=_iterableToArrayLimit; 
 			}); 
		define("@babel/runtime/helpers/nonIterableRest.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _nonIterableRest(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}module.exports=_nonIterableRest; 
 			}); 
		define("@babel/runtime/helpers/nonIterableSpread.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _nonIterableSpread(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}module.exports=_nonIterableSpread; 
 			}); 
		define("@babel/runtime/helpers/objectDestructuringEmpty.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _objectDestructuringEmpty(t){if(null==t)throw new TypeError("Cannot destructure undefined")}module.exports=_objectDestructuringEmpty; 
 			}); 
		define("@babel/runtime/helpers/objectSpread2.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var defineProperty=require("./defineProperty");function ownKeys(e,r){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);r&&(o=o.filter((function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable}))),t.push.apply(t,o)}return t}function _objectSpread2(e){for(var r=1;r<arguments.length;r++){var t=null!=arguments[r]?arguments[r]:{};r%2?ownKeys(Object(t),!0).forEach((function(r){defineProperty(e,r,t[r])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):ownKeys(Object(t)).forEach((function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))}))}return e}module.exports=_objectSpread2; 
 			}); 
		define("@babel/runtime/helpers/objectWithoutProperties.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var objectWithoutPropertiesLoose=require("./objectWithoutPropertiesLoose");function _objectWithoutProperties(e,t){if(null==e)return{};var o,r,i=objectWithoutPropertiesLoose(e,t);if(Object.getOwnPropertySymbols){var p=Object.getOwnPropertySymbols(e);for(r=0;r<p.length;r++)o=p[r],t.indexOf(o)>=0||Object.prototype.propertyIsEnumerable.call(e,o)&&(i[o]=e[o])}return i}module.exports=_objectWithoutProperties; 
 			}); 
		define("@babel/runtime/helpers/objectWithoutPropertiesLoose.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _objectWithoutPropertiesLoose(e,o){if(null==e)return{};var t,r,i={},n=Object.keys(e);for(r=0;r<n.length;r++)t=n[r],o.indexOf(t)>=0||(i[t]=e[t]);return i}module.exports=_objectWithoutPropertiesLoose; 
 			}); 
		define("@babel/runtime/helpers/possibleConstructorReturn.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var _typeof=require("./typeof"),assertThisInitialized=require("./assertThisInitialized");function _possibleConstructorReturn(e,t){return!t||"object"!==_typeof(t)&&"function"!=typeof t?assertThisInitialized(e):t}module.exports=_possibleConstructorReturn; 
 			}); 
		define("@babel/runtime/helpers/setPrototypeOf.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _setPrototypeOf(t,o){return module.exports=_setPrototypeOf=Object.setPrototypeOf||function(t,o){return t.__proto__=o,t},_setPrototypeOf(t,o)}module.exports=_setPrototypeOf; 
 			}); 
		define("@babel/runtime/helpers/slicedToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var arrayWithHoles=require("./arrayWithHoles"),iterableToArrayLimit=require("./iterableToArrayLimit"),unsupportedIterableToArray=require("./unsupportedIterableToArray"),nonIterableRest=require("./nonIterableRest");function _slicedToArray(r,e){return arrayWithHoles(r)||iterableToArrayLimit(r,e)||unsupportedIterableToArray(r,e)||nonIterableRest()}module.exports=_slicedToArray; 
 			}); 
		define("@babel/runtime/helpers/superPropBase.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var getPrototypeOf=require("./getPrototypeOf");function _superPropBase(e,r){for(;!Object.prototype.hasOwnProperty.call(e,r)&&null!==(e=getPrototypeOf(e)););return e}module.exports=_superPropBase; 
 			}); 
		define("@babel/runtime/helpers/toConsumableArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var arrayWithoutHoles=require("./arrayWithoutHoles"),iterableToArray=require("./iterableToArray"),unsupportedIterableToArray=require("./unsupportedIterableToArray"),nonIterableSpread=require("./nonIterableSpread");function _toConsumableArray(r){return arrayWithoutHoles(r)||iterableToArray(r)||unsupportedIterableToArray(r)||nonIterableSpread()}module.exports=_toConsumableArray; 
 			}); 
		define("@babel/runtime/helpers/typeof.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _typeof(o){return"function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?module.exports=_typeof=function(o){return typeof o}:module.exports=_typeof=function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},_typeof(o)}module.exports=_typeof; 
 			}); 
		define("@babel/runtime/helpers/unsupportedIterableToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var arrayLikeToArray=require("./arrayLikeToArray");function _unsupportedIterableToArray(r,e){if(r){if("string"==typeof r)return arrayLikeToArray(r,e);var t=Object.prototype.toString.call(r).slice(8,-1);return"Object"===t&&r.constructor&&(t=r.constructor.name),"Map"===t||"Set"===t?Array.from(r):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?arrayLikeToArray(r,e):void 0}}module.exports=_unsupportedIterableToArray; 
 			}); 
		define("@babel/runtime/regenerator.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
!function(t){"use strict";var r,e=Object.prototype,n=e.hasOwnProperty,o="function"==typeof Symbol?Symbol:{},i=o.iterator||"@@iterator",a=o.asyncIterator||"@@asyncIterator",c=o.toStringTag||"@@toStringTag",u="object"==typeof module,h=t.regeneratorRuntime;if(h)u&&(module.exports=h);else{(h=t.regeneratorRuntime=u?module.exports:{}).wrap=w;var f="suspendedStart",s="suspendedYield",l="executing",p="completed",y={},v={};v[i]=function(){return this};var d=Object.getPrototypeOf,g=d&&d(d(P([])));g&&g!==e&&n.call(g,i)&&(v=g);var m=b.prototype=x.prototype=Object.create(v);E.prototype=m.constructor=b,b.constructor=E,b[c]=E.displayName="GeneratorFunction",h.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===E||"GeneratorFunction"===(r.displayName||r.name))},h.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,b):(t.__proto__=b,c in t||(t[c]="GeneratorFunction")),t.prototype=Object.create(m),t},h.awrap=function(t){return{__await:t}},_(j.prototype),j.prototype[a]=function(){return this},h.AsyncIterator=j,h.async=function(t,r,e,n){var o=new j(w(t,r,e,n));return h.isGeneratorFunction(r)?o:o.next().then(function(t){return t.done?t.value:o.next()})},_(m),m[c]="Generator",m[i]=function(){return this},m.toString=function(){return"[object Generator]"},h.keys=function(t){var r=[];for(var e in t)r.push(e);return r.reverse(),function e(){for(;r.length;){var n=r.pop();if(n in t)return e.value=n,e.done=!1,e}return e.done=!0,e}},h.values=P,N.prototype={constructor:N,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=r,this.done=!1,this.delegate=null,this.method="next",this.arg=r,this.tryEntries.forEach(G),!t)for(var e in this)"t"===e.charAt(0)&&n.call(this,e)&&!isNaN(+e.slice(1))&&(this[e]=r)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var e=this;function o(n,o){return c.type="throw",c.arg=t,e.next=n,o&&(e.method="next",e.arg=r),!!o}for(var i=this.tryEntries.length-1;i>=0;--i){var a=this.tryEntries[i],c=a.completion;if("root"===a.tryLoc)return o("end");if(a.tryLoc<=this.prev){var u=n.call(a,"catchLoc"),h=n.call(a,"finallyLoc");if(u&&h){if(this.prev<a.catchLoc)return o(a.catchLoc,!0);if(this.prev<a.finallyLoc)return o(a.finallyLoc)}else if(u){if(this.prev<a.catchLoc)return o(a.catchLoc,!0)}else{if(!h)throw new Error("try statement without catch or finally");if(this.prev<a.finallyLoc)return o(a.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var o=this.tryEntries[e];if(o.tryLoc<=this.prev&&n.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=r&&r<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=r,i?(this.method="next",this.next=i.finallyLoc,y):this.complete(a)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),y},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),G(e),y}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;G(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,e,n){return this.delegate={iterator:P(t),resultName:e,nextLoc:n},"next"===this.method&&(this.arg=r),y}}}function w(t,r,e,n){var o=r&&r.prototype instanceof x?r:x,i=Object.create(o.prototype),a=new N(n||[]);return i._invoke=function(t,r,e){var n=f;return function(o,i){if(n===l)throw new Error("Generator is already running");if(n===p){if("throw"===o)throw i;return F()}for(e.method=o,e.arg=i;;){var a=e.delegate;if(a){var c=O(a,e);if(c){if(c===y)continue;return c}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if(n===f)throw n=p,e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);n=l;var u=L(t,r,e);if("normal"===u.type){if(n=e.done?p:s,u.arg===y)continue;return{value:u.arg,done:e.done}}"throw"===u.type&&(n=p,e.method="throw",e.arg=u.arg)}}}(t,e,a),i}function L(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}function x(){}function E(){}function b(){}function _(t){["next","throw","return"].forEach(function(r){t[r]=function(t){return this._invoke(r,t)}})}function j(t){var r;this._invoke=function(e,o){function i(){return new Promise(function(r,i){!function r(e,o,i,a){var c=L(t[e],t,o);if("throw"!==c.type){var u=c.arg,h=u.value;return h&&"object"==typeof h&&n.call(h,"__await")?Promise.resolve(h.__await).then(function(t){r("next",t,i,a)},function(t){r("throw",t,i,a)}):Promise.resolve(h).then(function(t){u.value=t,i(u)},function(t){return r("throw",t,i,a)})}a(c.arg)}(e,o,r,i)})}return r=r?r.then(i,i):i()}}function O(t,e){var n=t.iterator[e.method];if(n===r){if(e.delegate=null,"throw"===e.method){if(t.iterator.return&&(e.method="return",e.arg=r,O(t,e),"throw"===e.method))return y;e.method="throw",e.arg=new TypeError("The iterator does not provide a 'throw' method")}return y}var o=L(n,t.iterator,e.arg);if("throw"===o.type)return e.method="throw",e.arg=o.arg,e.delegate=null,y;var i=o.arg;return i?i.done?(e[t.resultName]=i.value,e.next=t.nextLoc,"return"!==e.method&&(e.method="next",e.arg=r),e.delegate=null,y):i:(e.method="throw",e.arg=new TypeError("iterator result is not an object"),e.delegate=null,y)}function k(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function G(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function N(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(k,this),this.reset(!0)}function P(t){if(t){var e=t[i];if(e)return e.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var o=-1,a=function e(){for(;++o<t.length;)if(n.call(t,o))return e.value=t[o],e.done=!1,e;return e.value=r,e.done=!0,e};return a.next=a}}return{next:F}}function F(){return{value:r,done:!0}}}(function(){return this||"object"==typeof self&&self}()||Function("return this")()); 
 			}); 
		define("audio-manager/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../@babel/runtime/helpers/objectSpread2"),e=require("../@babel/runtime/helpers/typeof"),i=require("../@babel/runtime/helpers/classCallCheck"),o=require("../@babel/runtime/helpers/createClass"),a=require("../utils/constants.js").NOOP,u="undefined"!=typeof mmp,n={onAudioStatus:"onAudioStatus",onAudioPerf:"onAudioPerf",onAudioTimeRecord:"onAudioTimeRecord"},r={background:"background",foreground:"foreground"},s=function(){function s(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.playRecordDuration,o=t.eventListener,a=void 0===o?{}:o;i(this,s),this.playRecordDuration=e,this.initAudio(),this.initEventListener(a)}return o(s,[{key:"initAudio",value:function(){this.playList=[],this.audioStatus="",this.playRecord={pageModule:"",pageStatus:r.foreground,startTime:null},this.audioContext=wx.createInnerAudioContext({useWebAudioImplement:!1,_mt:{backgroundAudio:!0}}),"function"==typeof wx.setInnerAudioOption&&wx.setInnerAudioOption({mixWithOther:!0,obeyMuteSwitch:!1,speakerOn:!0}),this.audioContext.onPlay(this.handlePlay.bind(this)),this.audioContext.onPause(this.handlePause.bind(this)),this.audioContext.onStop(this.handleStop.bind(this)),this.audioContext.onEnded(this.handleEnded.bind(this)),this.audioContext.onTimeUpdate(this.handleTimeUpdate.bind(this)),this.audioContext.onError(this.handleError.bind(this)),this.audioContext.onWaiting(this.handleWaiting.bind(this)),"function"==typeof wx.onAudioInterruptionBegin&&wx.onAudioInterruptionBegin(this.handleInterrupt.bind(this))}},{key:"initEventListener",value:function(t){var i=this;"object"===e(t)&&Object.keys(n).forEach((function(e){i[e]="function"==typeof t[e]?t[e]:a}))}},{key:"playAudio",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.audioSrc,i=t.audioId,o=t.audioStartTime;return this.audioPerfStart=Date.now(),void 0!==e&&void 0!==i?(this.currentAudioId=i,this.audioContext.src!==e?(this.audioContext.src=e,this.setAudioConfig({startTime:o})):(this.seek({position:o}),this.play()),i):null}},{key:"playTaskAwardAudio",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.audioSrc;this.audioContext.src=e,this.setAudioConfig({startTime:0})}},{key:"setAudioConfig",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.startTime;this.audioContext.startTime="number"==typeof e?e:0,this.audioContext.autoplay=!0,this.audioContext.loop=!1,this.audioContext.volume=1,this.audioContext.playbackRate=1}},{key:"updatePlayList",value:function(t){var e=this;Array.isArray(t)&&(this.playList=t,this.playMap={},this.playList.forEach((function(t,i){var o=(t||{}).audioId;e.playMap[o]={prev:i>0?e.playList[i-1]:null,next:i<e.playList.length-1?e.playList[i+1]:null,curr:t}})))}},{key:"handlePlay",value:function(){this.onAudioStatus({type:"play",info:{currentTime:this.audioContext.currentTime,duration:this.audioContext.duration}}),this.audioStatus="play","number"==typeof this.audioPerfStart&&(this.onAudioPerf({costTime:Date.now()-this.audioPerfStart}),this.audioPerfStart=null),this.changeAudioPlayStatus({resetStart:!0})}},{key:"handlePause",value:function(){this.onAudioStatus({type:"pause",info:{currentTime:this.audioContext.currentTime}}),this.audioStatus="stop",this.changeAudioPlayStatus()}},{key:"handleStop",value:function(){this.onAudioStatus({type:"stop",info:{currentTime:this.audioContext.currentTime}}),this.audioStatus="stop",this.changeAudioPlayStatus()}},{key:"handleEnded",value:function(){this.onAudioStatus({type:"end",info:{currentTime:this.audioContext.currentTime}}),this.audioStatus="stop",this.changeAudioPlayStatus()}},{key:"handleTimeUpdate",value:function(){this.onAudioStatus({type:"timeUpdate",info:{currentTime:this.audioContext.currentTime,duration:this.audioContext.duration}})}},{key:"handleWaiting",value:function(){this.onAudioStatus({type:"waiting",info:{currentTime:this.audioContext.currentTime}}),this.audioStatus="stop"}},{key:"handleError",value:function(i){i="object"===e(i)?i:{},this.onAudioStatus({type:"error",info:t(t({},i),{},{audioId:this.currentAudioId,audioSrc:this.audioContext.src,currentTime:this.audioContext.currentTime})}),this.audioStatus="stop",this.audioPerfStart=null,this.changeAudioPlayStatus()}},{key:"handleInterrupt",value:function(){this.pause()}},{key:"updatePlayRecordParam",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.pageModule,i=t.pageStatus;this.playRecord.pageModule="string"==typeof e?e:this.playRecord.pageModule||"",this.playRecord.pageStatus="string"==typeof i?i:this.playRecord.pageStatus||""}},{key:"reportPlayRecord",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.duration,i=t.resetStartToNow,o=void 0!==i&&i,a=this.playRecord,u=a.pageModule,n=a.pageStatus;this.onAudioTimeRecord({pageModule:u,pageStatus:n,playDuration:e}),this.playRecord.startTime=o?Date.now():null}},{key:"clearPlayRecordTimer",value:function(){this.audioRecordTimer&&clearInterval(this.audioRecordTimer)}},{key:"goToAudio",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.audioId,i=t.audioStartTime,o=this.playMap[e].curr||{},a=o.audioSrc;return a?this.playAudio({audioSrc:a,audioId:e,audioStartTime:i}):null}},{key:"play",value:function(){this.audioContext.play()}},{key:"pause",value:function(){this.audioContext.pause()}},{key:"seek",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.position;if("number"==typeof e){var i=u?{position:e}:e;this.audioContext.seek(i)}}},{key:"destoryTaskCapsuleAudio",value:function(){this.audioContext.destroy()}},{key:"destroy",value:function(){this.audioStatus="stop",this.changeAudioPlayStatus(),this.clearPlayRecordTimer(),this.audioContext.destroy()}},{key:"changeAudioPlayStatus",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=e.pageModule,o=e.pageStatus,a=e.resetStart,u=void 0!==a&&a;this.clearPlayRecordTimer(),"number"==typeof this.playRecord.startTime&&this.reportPlayRecord({duration:Date.now()-this.playRecord.startTime}),this.updatePlayRecordParam({pageModule:i,pageStatus:o}),u&&"play"===this.audioStatus&&(this.playRecord.startTime=Date.now());var n=this.playRecordDuration,s=this.playRecord||{},d=s.pageStatus;d===r.background&&"play"===this.audioStatus&&("number"==typeof n&&n>0?this.audioRecordTimer=setInterval((function(){t.reportPlayRecord({duration:n,resetStartToNow:!0})}),n):console.warn("音频播放时长打点需要设置定时器的间隔"))}}]),s}();module.exports={AudioManager:s,AUDIO_MANAGER_EVENTS:n,PAGE_STATUS:r,PAGE_MODULE:{reader:"reader",player:"player"},PAGE_MODULE_CH_NAME:{reader:"阅读器",player:"播放器"}}; 
 			}); 
		define("bg-audio-manager/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../@babel/runtime/helpers/objectSpread2"),e=require("../@babel/runtime/helpers/typeof"),i=require("../@babel/runtime/helpers/classCallCheck"),a=require("../@babel/runtime/helpers/createClass"),o=require("../utils/audio-manager/util.js"),r=o.postRequestListenProgress,n=o.postRequestListenJobTime,u=require("../utils/constants.js").NOOP,s="undefined"!=typeof mmp,d={onAudioStatus:"onAudioStatus",onAudioPerf:"onAudioPerf",onAudioTimeRecord:"onAudioTimeRecord"},h={background:"background",foreground:"foreground"},l=function(){function o(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.playRecordDuration,a=t.progressDuration,r=t.eventListener,n=void 0===r?{}:r;i(this,o),this.playRecordDuration=e,this.initAudio(),this.initEventListener(n),this.listenProgressRecord={},this.progressDuration=a,this.playbackRate=1,this.listenWordNum=0}return a(o,[{key:"initAudio",value:function(){this.playList=[],this.audioStatus="",this.playRecord={pageModule:"",pageStatus:h.foreground,startTime:null},this.backgroundAudioContext=wx.getBackgroundAudioManager(),this.backgroundAudioContext.onPlay(this.handlePlay.bind(this)),this.backgroundAudioContext.onPause(this.handlePause.bind(this)),this.backgroundAudioContext.onStop(this.handleStop.bind(this)),this.backgroundAudioContext.onEnded(this.handleEnded.bind(this)),this.backgroundAudioContext.onTimeUpdate(this.handleTimeUpdate.bind(this)),this.backgroundAudioContext.onError(this.handleError.bind(this)),this.backgroundAudioContext.onWaiting(this.handleWaiting.bind(this)),this.backgroundAudioContext.onNext(this.handleNext.bind(this)),this.backgroundAudioContext.onPrev(this.handlePrev.bind(this)),"function"==typeof wx.onAudioInterruptionBegin&&wx.onAudioInterruptionBegin(this.handleInterrupt.bind(this))}},{key:"initEventListener",value:function(t){var i=this;"object"===e(t)&&Object.keys(d).forEach((function(e){i[e]="function"==typeof t[e]?t[e]:u}))}},{key:"updateListenNum",value:function(t){this.listenWordNum=t}},{key:"playAudio",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.audioSrc,i=t.audioId,a=t.audioStartTime,o=t.coverImgUrl,r=t.author,n=t.title,u=t.playbackRate,s=void 0===u?this.playbackRate:u;return this.audioPerfStart=Date.now(),this.playbackRate=s,void 0!==e&&void 0!==i?(this.currentAudioId=i,this.backgroundAudioContext.src!==e?(this.backgroundAudioContext.src=e,this.setAudioConfig({startTime:a,coverImgUrl:o,author:r,title:n,playbackRate:s})):(this.backgroundAudioContext.startTime="number"==typeof a?a:0,this.seek({position:a}),this.play()),i):null}},{key:"changePlaybackRate",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.playbackRate;"stop"!==this.audioStatus?(this.backgroundAudioContext.startTime=this.backgroundAudioContext.currentTime,this.backgroundAudioContext.playbackRate=t,this.playbackRate=t):this.pauseCachePlaybackRate=t}},{key:"setAudioConfig",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.startTime,i=t.coverImgUrl,a=void 0===i?"":i,o=t.author,r=void 0===o?"":o,n=t.title,u=void 0===n?"":n,s=t.playbackRate,d=void 0===s?this.playbackRate:s;this.backgroundAudioContext.startTime="number"==typeof e?e:0,this.backgroundAudioContext.coverImgUrl=a,this.backgroundAudioContext.singer=r,this.backgroundAudioContext.title=u,this.backgroundAudioContext.playbackRate=d,this.playbackRate=d}},{key:"updatePlayList",value:function(t){var e=this;Array.isArray(t)&&(this.playList=t,this.playMap={},this.playList.forEach((function(t,i){var a=(t||{}).audioId;e.playMap[a]={prev:i>0?e.playList[i-1]:null,next:i<e.playList.length-1?e.playList[i+1]:null,curr:t}})))}},{key:"handlePlay",value:function(){this.onAudioStatus({type:"play",info:{currentTime:this.backgroundAudioContext.currentTime,duration:this.backgroundAudioContext.duration}}),this.audioStatus="play",this.pauseCachePlaybackRate&&(this.changePlaybackRate(this.pauseCachePlaybackRate),this.pauseCachePlaybackRate=void 0),"number"==typeof this.audioPerfStart&&(this.onAudioPerf({costTime:Date.now()-this.audioPerfStart}),this.audioPerfStart=null),this.changeAudioPlayStatus({resetStart:!0})}},{key:"handlePause",value:function(){this.onAudioStatus({type:"pause"}),this.audioStatus="stop",this.changeAudioPlayStatus()}},{key:"handleStop",value:function(){this.onAudioStatus({type:"stop"}),this.audioStatus="stop",this.changeAudioPlayStatus(),this.audioTime=null}},{key:"handleNext",value:function(){this.onAudioStatus({type:"next"})}},{key:"handlePrev",value:function(){this.onAudioStatus({type:"prev"})}},{key:"handleEnded",value:function(){this.onAudioStatus({type:"end"}),this.audioStatus="stop",this.changeAudioPlayStatus({audioEnd:!0}),this.audioTime=null}},{key:"handleTimeUpdate",value:function(){var t={currentTime:this.backgroundAudioContext.currentTime,duration:this.backgroundAudioContext.duration};this.audioTime=t,this.onAudioStatus({type:"timeUpdate",info:t})}},{key:"handleWaiting",value:function(){this.audioStatus="stop"}},{key:"handleError",value:function(i){i="object"===e(i)?i:{},this.onAudioStatus({type:"error",info:t(t({},i),{},{audioId:this.currentAudioId,audioSrc:this.backgroundAudioContext.src,currentTime:this.backgroundAudioContext.currentTime})}),this.audioStatus="stop",this.audioPerfStart=null,this.changeAudioPlayStatus(),this.audioTime=null}},{key:"handleInterrupt",value:function(){this.pause()}},{key:"updatePlayRecordParam",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.pageModule,i=t.pageStatus;this.playRecord.pageModule="string"==typeof e?e:this.playRecord.pageModule||"",this.playRecord.pageStatus="string"==typeof i?i:this.playRecord.pageStatus||""}},{key:"reportPlayRecord",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.duration,i=t.resetStartToNow,a=void 0!==i&&i,o=this.playRecord,r=o.pageModule,n=o.pageStatus;this.onAudioTimeRecord({pageModule:r,pageStatus:n,playDuration:e}),this.playRecord.startTime=a?Date.now():null}},{key:"clearPlayRecordTimer",value:function(){this.audioRecordTimer&&clearInterval(this.audioRecordTimer)}},{key:"goToAudio",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.audioId,i=t.audioStartTime,a=t.coverImgUrl,o=t.author,r=t.playbackRate,n=this.playMap[e].curr||{},u=n.audioSrc,s=n.audioName;return u?this.playAudio({audioSrc:u,audioId:e,audioStartTime:i,coverImgUrl:a,author:o,title:s,playbackRate:r}):null}},{key:"play",value:function(){this.backgroundAudioContext.play()}},{key:"pause",value:function(){this.backgroundAudioContext.pause()}},{key:"seek",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.position;if("number"==typeof e){var i=s?{position:e}:e;this.backgroundAudioContext.seek(i)}}},{key:"changeAudioPlayStatus",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=e.pageModule,a=e.pageStatus,o=e.changeType,r=void 0===o?"audio":o,n=e.resetStart,u=void 0!==n&&n,s=e.audioEnd,d=void 0!==s&&s;this.clearPlayRecordTimer(),"number"==typeof this.playRecord.startTime&&this.reportPlayRecord({duration:Date.now()-this.playRecord.startTime}),this.updatePlayRecordParam({pageModule:i,pageStatus:a}),u&&"play"===this.audioStatus&&(this.playRecord.startTime=Date.now());var l=this.playRecordDuration,c=this.playRecord||{},p=c.pageStatus;p===h.background&&"play"===this.audioStatus&&("number"==typeof l&&l>0?this.audioRecordTimer=setInterval((function(){t.reportPlayRecord({duration:l,resetStartToNow:!0})}),l):console.warn("音频播放时长打点需要设置定时器的间隔")),"pageModule"!==r&&this.changeListenProgressStatus({resetStartToNow:u,audioEnd:d})}},{key:"updateAudioInfo",value:function(t){this.bookId=t.bookId,this.currentAudioChapterId=t.currentAudioChapterId,this.currentChapterInfo=t.currentChapterInfo,this.audioSentence=t.audioSentence}},{key:"reportPlayProgress",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.duration,i=t.resetStartToNow,a=void 0!==i&&i,o=t.audioEnd,r=void 0!==o&&o;this.reportListenProgress({duration:e,audioEnd:r}),this.listenProgressRecord.startTime=a?Date.now():null}},{key:"reportListenProgress",value:function(t){var e=t.duration,i=t.audioEnd,a=void 0!==i&&i,o=0,u=this.currentChapterInfo.ttsChapterId;if(this.currentAudioChapterId!==u)o=0;else{var s=this.backgroundAudioContext.currentTime;s*=1e3;var d=this.getSentenceItemByTime({audioTime:s}),h=this.getWordIndexByTime({audioTime:s,sentenceItem:d});o="number"==typeof h&&h>=0?h:0}var l=(this||{}).bookId;r({bookId:l,chapterId:this.currentAudioChapterId,listenWordProcess:o,listenTime:e,listenChapterEnd:!!a}),n({listenTime:e})}},{key:"changeListenProgressStatus",value:function(t){var e=this,i=t.resetStartToNow,a=void 0!==i&&i,o=t.audioEnd,r=void 0!==o&&o;if(this.clearPlayProgressTimer(),"number"==typeof this.listenProgressRecord.startTime){var n=Date.now()-this.listenProgressRecord.startTime;this.reportPlayProgress({duration:n,resetStartToNow:a,audioEnd:r})}a&&"play"===this.audioStatus&&(this.listenProgressRecord.startTime=Date.now());var u=this.progressDuration;"play"===this.audioStatus&&"number"==typeof u&&u>0&&(this.audioProgressTimer=setInterval((function(){e.reportPlayProgress({duration:u,resetStartToNow:!0})}),u))}},{key:"clearPlayProgressTimer",value:function(){this.audioProgressTimer&&clearInterval(this.audioProgressTimer)}},{key:"getSentenceItemByTime",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=e.audioTime;return"number"!=typeof i?{begin:0,end:0,startIndex:0,endIndex:0}:this.audioSentence.find((function(e,a){var o=e.begin,r=e.end;return i>=o&&i<=r&&o!==r||a===t.audioSentence.length-1&&i>r}))}},{key:"getWordIndexByTime",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=t.audioTime,a=t.sentenceItem;if("number"!=typeof i||"object"!==e(a))return-1;var o=a||{},r=o.begin,n=o.end,u=o.startIndex,s=o.endIndex;if(n===r)return u;var d=u+Math.floor((i-r)/(n-r)*(s-u));return Math.min(d,s)}}]),o}();module.exports={BackgroundAudioManager:l,AUDIO_MANAGER_EVENTS:d,PAGE_STATUS:h,PAGE_MODULE:{reader:"reader",player:"player"},PAGE_MODULE_CH_NAME:{reader:"阅读器",player:"播放器"}}; 
 			}); 
		define("components/audio-player/util.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={formatTime:function(u){var f=Math.floor(Math.floor(u/1e3)/60);f<0&&(f=0);var e=Math.floor(Math.floor(u/1e3)%60);return e<0&&(e=0),"".concat(f<10?"0":"").concat(f,":").concat(e<10?"0":"").concat(e)},ALL_MARK_REG:/[\u0021\u0025\u0029\u002c\u002e\u003a\u003b\u003e\u003f\u005d\u007d\u00a2\u00a8\u00b0\u00b7\u2c7\u2c9\u2019\u201d\u2026\u2030\u2032\u2033\u203a\u2103\u2236\u3001\u3002\u3003\u3009\u300b\u300d\u300f\u3011\u3015\u3017\u301e\ufe36\ufe3a\ufe3e\ufe40\ufe44\ufe5a\ufe5c\ufe5e\uff01\uff02\uff05\uff07\uff09\uff0c\uff0e\uff1a\uff1b\uff1f\uff3d\uff40\uff5c\uff5d\uff5e\u0028\u005b\u007b\u2018\u201c\u3008\u300a\u300c\u300e\u3010\u3014\u3016\u301d\ufe59\ufe5b\ufe5d\uff08\uff3b\uff5b]+$/g}; 
 			}); 
		define("components/book-end-recommend/api.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict"; 
 			}); 
		define("components/chapter-end-recommend/util.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict"; 
 			}); 
		define("components/reader-config/theme.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={themeValue:{black:{sliderActiveColor:"rgba(255, 255, 255, 0.04)",sliderBgColor:"rgba(255, 255, 255, 0.04)",sliderOriginColor:"rgba(255, 255, 255, 0.08)",sliderBlockColor:"#767676",borderColor:"rgba(255, 255, 255, 0.1)",selectTextColor:"rgba(255, 255, 255, 0.5)",labelTextColor:"rgba(255, 255, 255, 0.3)",selectedColor:"rgba(255, 255, 255, 0.5)",textColor:"rgba(255, 255, 255, 0.5)",processColor:"rgba(231, 153, 22, 0.7)",processLabelColor:"rgba(231, 153, 22, 0.7)",configIcon:"https://p0.meituan.net/travelcube/150d0a2c249ef71f477562d600bcc2e41992.png",configSelectIcon:"https://p1.meituan.net/travelcube/ed3d76cfbaf4f1c3256b806e4b7d457a1536.png",contentIcon:"https://p0.meituan.net/travelcube/3221e612b870293ee104b021cea3a6a61020.png",contentSelectIcon:"https://p0.meituan.net/travelcube/6c0690b0a412ac2488cb8d1dba9b7988868.png",darkIcon:"https://p0.meituan.net/travelcube/e5dbafbc3d8c33aebf8975e7b4ca527a1684.png",downIcon:"https://p1.meituan.net/travelcube/3ebba8a6103f4994f59ad2931754870b337.png",upIcon:"https://p0.meituan.net/travelcube/9ce3676a4a524c02ccd3e461ddf3ff83343.png",quickScrollIcon:"https://p0.meituan.net/travelcube/fe334c8eb8fd9c14d1855f0aabdb25001112.png"},white:{sliderActiveColor:"rgba(34, 34, 34, 0.06)",sliderBgColor:"rgba(34, 34, 34, 0.06)",sliderOriginColor:"rgba(34, 34, 34, 0.08)",sliderBlockColor:"#FFFFFF",borderColor:"rgba(0, 0, 0, 0.2)",selectTextColor:"rgba(0, 0, 0, 0.7)",labelTextColor:"rgba(0, 0, 0, 0.6)",selectedColor:"rgba(0, 0, 0, 0.9)",textColor:"rgba(0, 0, 0, 0.9)",processColor:"#E79916",processLabelColor:"#E79916",configIcon:"https://p0.meituan.net/travelcube/ffb7b27b117760dcb8c72cbee970cd6b1757.png",configSelectIcon:"https://p0.meituan.net/travelcube/a1c447c130f409cdc2e5273cc162c3a71303.png",contentIcon:"https://p0.meituan.net/travelcube/382d7a517a3cb322ce1a505974d0403c879.png",contentSelectIcon:"https://p0.meituan.net/travelcube/23c5fed004f089d2702e9e68740467fa828.png",darkIcon:"https://p0.meituan.net/travelcube/2b37cd810838d01188ffe04e20ba21371846.png",downIcon:"https://p0.meituan.net/travelcube/573a5b6ff9969cafd353f7f0c148ee19344.png",upIcon:"https://p0.meituan.net/travelcube/6324a7d5f18400bc996b3ae4b3082a3c364.png",quickScrollIcon:"https://p0.meituan.net/travelcube/811288d01ffbe9328779a5f94e8756cd1622.png"},yellow:{sliderActiveColor:"rgba(62, 38, 2, 0.06)",sliderBgColor:"rgba(62, 38, 2, 0.06)",sliderOriginColor:"rgba(62, 38, 2, 0.08)",sliderBlockColor:"#F1EFE7",borderColor:"rgba(62, 38, 2, 0.2)",selectTextColor:"rgba(62, 38, 2, 0.7)",labelTextColor:"rgba(62, 38, 2, 0.7)",selectedColor:"rgba(62, 38, 2, 0.9)",textColor:"rgba(62, 38, 2, 1)",processColor:"#C78C25",processLabelColor:"#C78C25",configIcon:"https://p0.meituan.net/travelcube/c201c071f9e26dbc9d58f3a13f1ab6d22497.png",configSelectIcon:"https://p0.meituan.net/travelcube/77c0a9a6b328184cf63d2e9d3267e0a11629.png",contentIcon:"https://p1.meituan.net/travelcube/84cc74a1f1df13d4c40ed7ab3e050e9a1070.png",contentSelectIcon:"https://p0.meituan.net/travelcube/b61696f46699a9c64459361790d2c055924.png",darkIcon:"https://p0.meituan.net/travelcube/f4e5ae3e0e258b3f509b525f17e6dec92717.png",downIcon:"https://p0.meituan.net/travelcube/34fef97b66cbda8251ebb10bf20fff3c386.png",upIcon:"https://p1.meituan.net/travelcube/ce401818c9424bdd93d845fab2facb81407.png",quickScrollIcon:"https://p0.meituan.net/travelcube/811288d01ffbe9328779a5f94e8756cd1622.png"},green:{sliderActiveColor:"rgba(38, 42, 38, 0.06)",sliderBgColor:"rgba(38, 42, 38, 0.06)",sliderOriginColor:"rgba(38, 42, 38, 0.08)",sliderBlockColor:"#F1EFE7",borderColor:"rgba(38, 42, 38, 0.2)",selectTextColor:"rgba(38, 42, 38, 0.7)",labelTextColor:"rgba(38, 42, 38, 0.7)",selectedColor:"rgba(38, 42, 38, 1)",textColor:"rgba(38, 42, 38, 1)",processColor:"#6CA136",processLabelColor:"#6CA136",configIcon:"https://p1.meituan.net/travelcube/da9eb61bbe2a3564df04b44012b0a7f32431.png",configSelectIcon:"https://p0.meituan.net/travelcube/190cb2c63da071f069c004952c5955d01600.png",contentIcon:"https://p0.meituan.net/travelcube/a1adff6cc94290ab2bb4e8aab3247d411070.png",contentSelectIcon:"https://p0.meituan.net/travelcube/d180c0fa4e70d280889885923b8287ec902.png",darkIcon:"https://p0.meituan.net/travelcube/8b03d38e6a7127ec0b27ded08abb610a2652.png",downIcon:"https://p1.meituan.net/travelcube/77921b741dc721daaa0aa4b61d20eaf0383.png",upIcon:"https://p0.meituan.net/travelcube/f73d81976922fddacf9ec0f016386bb2410.png",quickScrollIcon:"https://p0.meituan.net/travelcube/811288d01ffbe9328779a5f94e8756cd1622.png"}}}; 
 			}); 
		define("components/welfare-aside/drag-util.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/objectSpread2");var t=null;var r=!1;module.exports={getAsidePosition:function(r,o){if(t||(t=function(e,t){var r=t||{},o=r.screenWidth,a=r.windowWidth,n=r.safeArea,i=r.screenHeight,d=(n||{}).bottom,f=a/750,s=e.itemWidth,g=e.itemHeight,u=e.safeWidth,p=0-s*f,c=o,m=i-g*f,M=u*f,h=o-(s+u)*f,v=e.safeTop+g/2*f,l=d-(g+e.safeBottom)*f,b=(o-s)/2;return{left:"".concat(h,"px"),top:"".concat(l,"px"),dragMoveLeftMin:p,dragMoveLeftMax:c,dragMoveTopMin:0,dragMoveTopMax:m,dragEndLeftMin:M,dragEndLeftMax:h,dragEndTopMin:v,dragEndTopMax:l,middleWidth:b}}(r,o)),r.refresh){var a=function(e,t){var r=t||{},o=r.windowWidth,a=r.safeArea,n=r.screenHeight,i=(a||{}).bottom,d=o/750,f=e.itemHeight;return{dragMoveTopMax:n-f*d,dragEndTopMax:i-(f+e.safeBottom)*d}}(r,o);t=e(e({},t),a)}return t},updateGlobalPosition:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e||{},o=r.left,a=r.top,n=r.userDraged;"string"==typeof o&&"string"==typeof a&&(t=Object.assign(t,{left:o,top:a,userDraged:n}))},getUserDragStatus:function(){return r},setUserDragStatus:function(e){r=e},fixSafeBottom:function(e,t,r){var o=e||{},a=o.screenHeight,n=(o.safeArea||{}).bottom;return"number"==typeof a&&"number"==typeof n&&"number"==typeof r?t+(a-n)/r:t}}; 
 			}); 
		define("end-audio-manager/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../@babel/runtime/helpers/classCallCheck"),i=require("../@babel/runtime/helpers/createClass"),e=function(){function e(){t(this,e),this.isPlaying=!1,this.audioContext=wx.createInnerAudioContext(),this.audioContext.onPlay(this.handlePlay.bind(this)),this.audioContext.onStop(this.handleStop.bind(this))}return i(e,[{key:"play",value:function(t){t&&(this.audioContext.src=t,this.setAudioConfig())}},{key:"setAudioConfig",value:function(){this.audioContext.startTime=0,this.audioContext.autoplay=!0,this.audioContext.loop=!1,this.audioContext.volume=1,this.audioContext.playbackRate=1}},{key:"stop",value:function(){this.isPlaying&&this.audioContext.stop()}},{key:"handlePlay",value:function(){this.isPlaying=!0}},{key:"handleStop",value:function(){this.isPlaying=!1}},{key:"destroy",value:function(){this.audioContext.destroy()}}]),e}();module.exports={EndAudioManager:e}; 
 			}); 
		define("export.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={handleSafeBaselineException:function(e,t){if(e&&t){var n=getCurrentPages?getCurrentPages():[];t.commit("updateRequestCode",e),t.commit("updateUrlWithReq",{url:function(){if(n.length>0){var e=n[n.length-1];if(e){var t=e.route,i=e.options,o=void 0===i?{}:i,r=e.__origin_route__,a=Object.keys(o).map((function(e){return"".concat(e,"=").concat(o[e])}));return(r||t)+(a.length>0?"?".concat(a.join("&")):"")}}return""}()}),t.commit("updateAntiReqLock","lock"),n.length>1?wx.redirectTo({url:"/index/pages/antiReq/index"}):(wx.switchTab({url:"/index/pages/mt/mt"}),setTimeout((function(){wx.navigateTo({url:"/index/pages/antiReq/index"})}),500))}}}; 
 			}); 
		define("hooks/leaveHook.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports=function(o,e,p){o&&e&&p&&"bookReader"===p&&(!function(o){o.popTimer&&(clearInterval(o.popTimer),o.popTimer=null)}(o),o.couponPopTimer&&clearTimeout(o.couponPopTimer))}; 
 			}); 
		define("pages/inform/constants/contents.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports=[{type:"param",title:"一、版权侵权举报",content:"美团（下称“我们”）为中立的网络文学作品展示服务平台，旨在为广大用户提供网络文学作品的阅读服务。我们一贯坚持保护著作权拥有者的合法权益，提供的内容均为合作方【中文在线数字出版集团股份有限公司】以及【阅文集团】授权提供的文学作品。 如权利人（下称“您”）作为某一作品的著作权人和/或依法可以行使作品著作权的权利人，且您认为我们展示的内容侵犯了您对该等作品的著作权，请您通过“美团知识产权维权平台”官网（ipr.meituan.com）/邮箱：【 tousujubao@meituan.com 】进行投诉。依据我们公示的相关投诉规则提交合格的证据资料后，美团将帮助您将相应情况反馈至合作方，督促其作为版权责任方依据相应的法律法规进行处理。您需提交的材料包括：\n（一）权利人主体信息\n1.个人投诉：权利人的真实姓名、联系电话及邮箱、联系地址、身份证（带有亲笔签名）的照片或扫描件等。\n2.单位投诉：权利人的名称、住所地、联系人、联系电话及邮箱、营业执照（加盖公章）等。\n3.代他人投诉：除上述1、2中要求的投诉人和权利人双方的主体身份信息和证明材料外，还需提供权利人签名或盖章的委托书。\n（二）证明材料\n1.权属证明材料，包括但不限于相关有权机构颁发的版权证书、作品首次公开发表或发行日期证明材料、创作手稿、经权威机构签发的作品创作时间戳、作品备案证书等；\n2.构成侵权的证明材料，包括但不限于被控侵权作品的名称、作者和对比文稿、第三方鉴定证明等；\n（三）情况说明\n包括但不限于投诉侵权的作品信息（名称、作者、所在页面的网络地址）、权利人要求、权利人保证等。权利人应在情况说明中明确保证：权利人在通知书中的陈述和提供的相关材料皆是真实、有效和合法的，否则将保证承担和赔偿美团及合作方因根据权利人对被投诉内容进行处理而遭受的全部损失。\n我们收到符合上述文件并查实后，会及时采取包括：删除/下线等相应措施。如不符合上述条件，我们会请您补充提供相应信息，且暂不采取删除/下线等相应措施。"},{type:"param",title:"二、内容及其他违规举报",content:"我们依据相关法律法规对涉政、涉黄以及违反公序良俗等内容进行筛查和过滤，始终致力于提供文明健康、规范有序的网络环境。如您发现我们展示的文学作品存在任何违法和不良信息，包括但不限于宣扬恐怖主义、极端主义的，传播暴力淫秽色情信息，侵害他人名誉、隐私和其他合法权益等，可通过以下方式向我们反馈：发送邮件至：【 tousujubao@meituan.com】。\n您应提供与举报事项相应的信息链接或者足以准确定位举报信息的相关说明、样本截图等基本证明证据。我们收到前述通知后，会根据平台处理流程进行核查，并根据核查结果采取相应处理措施。"}]; 
 			}); 
		define("pages/reader/common.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault"),t=require("../../@babel/runtime/helpers/objectSpread2"),r=e(require("../../@babel/runtime/regenerator")),n=require("../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../utils/novelLogin.js").syncUserInfo,i=require("../../utils/request.js"),o=require("../../utils/storage.js"),s=o.getStorage,c=o.setStorage,u=require("../../utils/string.js").groupByUUID,h=require("../../utils/util.js").getSystemInfoSync,d=require("../../utils/util.js").errorReport,l=require("../../utils/novelData.js"),v=require("../../utils/constants.js").channel,m=require("../../utils/util.js"),p=m.eventStore,f=m.EVENT_CONSTANTS,g=m.sendLxReport,C=require("./utils/someUtil/readerConstants.js"),w=C.PAGE_TYPE,k=C.PRE_LOAD_IMAGES,S={horizontal:"horizontal",vertical:"vertical"},T="https://web.meituan.com/",x="".concat(T,"novel/community/book/topComment"),b="".concat(T,"/novel/user/userCategory"),I="undefined"!=typeof mmp,P={data:{showSwipeGuide:!1,swipeGuideAnimate:"",showBookCommentTextarea:!1,clickedScore:0,networkError:!1},commonPageInited:function(){I&&(this.changeBookCommentTextarea=this.changeBookCommentTextarea.bind(this),this.initCommentEvent())},commonPageDestory:function(){I&&this.destoryCommentEvent(),this.novelCanvas&&this.novelCanvas.artProvider.destory&&this.novelCanvas.artProvider.destory(),this.clearWhiteScreenCheckTimer()},autoRefreshScreenBright:function(){var e=this;this.refreshScreenBrightTimer=setInterval((function(){e.data.setVisible?e.refreshScreenBrightness():e.clearRefreshScreenBrightTimer()}),500)},clearRefreshScreenBrightTimer:function(){this.refreshScreenBrightTimer&&(clearInterval(this.refreshScreenBrightTimer),this.refreshScreenBrightTimer=null)},refreshScreenBrightness:function(){var e=this;wx.getScreenBrightness({success:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=t.value,n=void 0===r?0:r;e.setData({phoneLight:parseInt(100*n,10)})}})},notLoadNextChapter:function(){return this.data.nextChapterExist&&this.novelCanvas.artProvider.isLastPage()&&!this.novelCanvas.artProvider.nextChapterLoaded()},notLoadPreChapter:function(){return this.data.prevChapterExist&&this.novelCanvas.artProvider.isFirstPage()&&!this.novelCanvas.artProvider.preChapterLoaded()},reloadChapter:function(e){var t=this;return n(r.default.mark((function n(){var a;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(!t.reloadingChapter){r.next=2;break}return r.abrupt("return",{costTime:0});case 2:if(wx.showToast({title:"加载中~",icon:"loading",duration:3e3}),a="next"===e,t.reloadingChapter=!0,r.prev=5,!a){r.next=11;break}return r.next=9,t.novelCanvas.artProvider.loadNextChapter();case 9:r.next=13;break;case 11:return r.next=13,t.novelCanvas.artProvider.loadPreChapter();case 13:wx.hideToast(),r.next=20;break;case 16:r.prev=16,r.t0=r.catch(5),wx.hideToast(),wx.showToast({title:"加载失败，请稍后重试~",icon:"none"});case 20:return r.prev=20,t.reloadingChapter=!1,r.finish(20);case 23:return r.abrupt("return",a?t.novelCanvas.canvasUtil.drawNextPage(0):t.novelCanvas.canvasUtil.drawPrePage(0));case 24:case"end":return r.stop()}}),n,null,[[5,16,20,23]])})))()},isInBookEndPage:function(){var e,t;return((null===(e=this.novelCanvas)||void 0===e||null===(t=e.canvasUtil)||void 0===t?void 0:t.getCurrentTextPage())||{}).pageType===w.pageEndPage},onLoginStatusChange:function(){var e=this;return n(r.default.mark((function t(){var n;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.data.readingMode===S.vertical||!e.isInBookEndPage()){t.next=5;break}e.novelCanvas&&e.novelCanvas.artProvider.refreshBookEndData&&e.novelCanvas.artProvider.refreshBookEndData(),t.next=12;break;case 5:if(e.data.nextChapterExist){t.next=10;break}(n=e.selectComponent("#bookEndPage"))&&n.getBookEndInfo&&n.getBookEndInfo(),t.next=12;break;case 10:return t.next=12,e.pageRefresh();case 12:e.token&&e.setData({isUserLoginValid:!0});case 13:case"end":return t.stop()}}),t)})))()},pageRefresh:function(){var e=this;return n(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.setData({hasLoad:!1}),wx.showLoading({title:"正在加载"}),t.next=4,e.pageInit(!1,!0);case 4:if(e.data.hideBottomConfig){t.next=8;break}return t.next=7,e.getNavMap();case 7:e.changeBottomConfigVisible({hideBottomConfig:!1});case 8:e.updateSliderValue(),e.setData({hasLoad:!0}),wx.hideLoading(),e.initData(),e.getCouponGuide();case 13:case"end":return t.stop()}}),t)})))()},syncUserInfoInReader:function(){var e=this;return n(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",e.getBookId().then((function(t){return a({token:e.token,uuid:e.uuid,bookId:t})})));case 1:case"end":return t.stop()}}),t)})))()},triggerTokenInvalid:function(){this.isTokenValid=!1,this.setData({isUserLoginValid:!1})},requestBookComment:function(){var e=this;return n(r.default.mark((function t(){var n;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getBookId();case 2:return n=t.sent,t.abrupt("return",new Promise((function(t,r){i({url:x,method:"POST",data:{bookId:n,showScene:2},header:{uuid:e.uuid,token:e.token},success:function(e){var a=(e||{}).data||{},i=a.code,o=a.data;if(0===i&&o){var s=o.commentList,c=void 0===s?[]:s,u=o.total,h=void 0===u?0:u;if(c.length>0){var d=c[0];d.scoreStar=Math.max(Math.min(Math.floor((d.score+1)/2),5),0),t({bookComment:d,total:h,bookId:n})}else r("没有评论数据")}else r("请求失败，请稍后重试")},fail:function(){r("请求失败，请稍后重试")}})})));case 4:case"end":return t.stop()}}),t)})))()},repaintCoverWithComment:function(){var e=this;return n(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:-1===e.currentChapterIndex&&e.novelCanvas.repaintCanvas();case 1:case"end":return t.stop()}}),t)})))()},initCoverBookComment:function(){var e=this;return n(r.default.mark((function t(){var n,a,i,o,s,c,u,h,d,l,v,m,p,f,g;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.bookCommentData){t.next=2;break}return t.abrupt("return",Promise.resolve(e.bookCommentData));case 2:return t.next=4,e.requestBookComment();case 4:return n=t.sent,a=n.bookComment,i=n.total,o=n.bookId,c=(s=a||{}).userName,u=s.userImgUrl,h=s.scoreStar,d=s.commentContent,l=s.parentId,v=s.commentId,m={userName:c,userImgUrl:u,scoreStar:h,commentContent:d,total:i,bookId:o,parentId:l,commentId:v},p=e.data.themeConfig,f=(p||{}).name,g=void 0===f?"yellow":f,t.next=14,Promise.all([e.novelCanvas.loadSettingImg(u),e.novelCanvas.loadSettingImg(k[g].arrowSrc),e.novelCanvas.loadSettingImg(k[g].starDefaultSrc),e.novelCanvas.loadSettingImg(k[g].starSelectSrc)]);case 14:return e.bookCommentData=m,t.abrupt("return",m);case 16:case"end":return t.stop()}}),t)})))()},caclulateReadingPercent:function(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];try{var t=this.data.readingMode===S.vertical;if(t){if(!this.readingHistory[this.currentChapterId]||!this.readingHistory[this.currentChapterId].chapterHeight)return 0;var r=0,n=this.readingHistory[this.currentChapterId].chapterHeight;r=this.data.showCover?this.lastScrollTop-this.data.coverHeight>0?this.lastScrollTop-this.data.coverHeight:0:this.lastScrollTop;var a=this.data.windowHeight,i=e?r+a:r;i=Math.min(i,n);var o=n>0?i/n:0;return Math.round(100*o)}var s=this.currentPageIndex||0,c=this.novelCanvas.artProvider.getCurrentChapterPages(),u=e?s+1:s;return u=Math.min(u,c),c?Math.round(u/c*100):0}catch(e){return 0}},caclulateOriginProcess:function(){var e=this;return n(r.default.mark((function t(){var n,a,i,o;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.originProcess){t.next=2;break}return t.abrupt("return",0);case 2:if(n=e.originProcess.mode===S.vertical,a=e.data.readingMode===S.vertical,e.data.fontSize!==e.originProcess.fontSize||n!==a){t.next=6;break}return t.abrupt("return",e.originProcess.readProcess);case 6:if(!a){t.next=16;break}if(!e.readingHistory[e.currentChapterId]){t.next=15;break}if(e.readingHistory[e.currentChapterId].chapterHeight){t.next=12;break}return t.next=12,e.updateChapterHeight(e.currentChapterId);case 12:if(!(i=e.readingHistory[e.currentChapterId].chapterHeight)){t.next=15;break}return t.abrupt("return",(i-e.data.windowHeight)*(e.originProcess.percent/100));case 15:return t.abrupt("return",0);case 16:return o=e.novelCanvas.artProvider.getCurrentChapterPages()||0,t.abrupt("return",Math.floor(o*(e.originProcess.percent/100)));case 18:case"end":return t.stop()}}),t)})))()},readerOriginPoint:function(){var e;e=this.data.readingMode===S.vertical?this.data.showCover?this.lastScrollTop-this.data.coverHeight>0?this.lastScrollTop-this.data.coverHeight:0:this.lastScrollTop:this.currentPageIndex,this.originProcess={mode:this.data.readingMode,fontSize:this.data.fontSize,percent:this.caclulateReadingPercent(!1),readProcess:e}},configDialogChange:function(e){this.setVisible=e.detail.setVisible,this.showBookContentPanel=!e.detail.hideBookContentPanel,this.setData({showBookContentPanel:this.showBookContentPanel,readingPercent:this.caclulateReadingPercent()})},openBookContentsDialog:function(){this.changeBottomConfigVisible({hideBottomConfig:!1,showBookContentsImmediately:!0})},updateScrollViewContentHeight:function(){var e=this,t=this.createSelectorQuery();t.select(".scroll-view-content").boundingClientRect(),t.exec((function(t){var r=(t&&t[0]||{}).height;e.scrollViewContentHeight=r}))},getRenderData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.chapterName,n=e.paragraphs,a=e.wordReadProcess,i=e.scrollTop,o=[],s=(n||[]).map((function(e,t){var r=e.text,n="string"==typeof r?r.replace("　　",""):"";return o.push({id:"p".concat(t),t:r,tN:n.length}),{t:r}})),c={};if("number"==typeof a){var u=null;o.forEach((function(e,n){if(e.sI=0===n?r.length:o[n-1].eI+1,e.eI=e.sI+e.tN-1,a>=e.sI&&a<=e.eI){e.targetParam=!0;var i="string"==typeof e.t&&e.t.startsWith("　　")?2:0;u=a-e.sI+i,e.targetWordIdx=u,s[n]=t(t({},s[n]),{},{targetParam:!0,targetWordIdx:u})}})),c={scrollIntoViewId:"tw".concat(u)}}else c={scrollTop:i};return{chapterCt:s,contentPosition:c}},startSwipeGuideTimer:function(){var e=this;return n(r.default.mark((function t(){var n,a,i;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,s("novel-swipe-guide-time");case 3:n=t.sent,t.next=8;break;case 6:t.prev=6,t.t0=t.catch(0);case 8:if(!n){t.next=15;break}if((a=new Date).setHours(0,0,0,0),(i=new Date(Number(n))).setHours(0,0,0,0),i.getTime()!==a.getTime()){t.next=15;break}return t.abrupt("return");case 15:e.swipeGuideTimer=setTimeout((function(){e.checkSwipeGuide()}),1e4);case 16:case"end":return t.stop()}}),t,null,[[0,6]])})))()},clearAndHideSwipeShowTimer:function(){this.swipeGuideTimer&&(clearTimeout(this.swipeGuideTimer),this.swipeGuideTimer=null),this.showSwipeGuideTimer&&(clearTimeout(this.showSwipeGuideTimer),this.showSwipeGuideTimer=null),this.showSwipeGuideHandTimer&&(clearTimeout(this.showSwipeGuideHandTimer),this.showSwipeGuideHandTimer=null),this.data.showSwipeGuide&&this.hideSwipeGuide()},checkSwipeGuide:function(){var e=this;this.data.readingMode!==S.vertical&&-1!==this.currentChapterIndex&&this.data.isBookValid&&i({url:b,data:{sceneId:2},header:{token:this.token,uuid:this.uuid},success:function(t){var r=t.data,n=(r=void 0===r?{}:r).code,a=r.data,i=void 0===a?{}:a;0===n&&((!i.categories||!i.categories.length||i.categories.every((function(e){return 2!==e.type})))&&e.showSwipeGuide())}})},showSwipeGuide:function(){var e=this;this.clearAndHideSwipeShowTimer(),c("novel-swipe-guide-time",String(Date.now()));this.setData({showSwipeGuide:!0},(function(){e.showSwipeGuideHandTimer=setTimeout((function(){e.setData({swipeGuideAnimate:"show"},(function(){e.showSwipeGuideHandTimer=setTimeout((function(){e.setData({swipeGuideAnimate:""})}),2400)}))}),640)})),this.showSwipeGuideTimer=setTimeout((function(){e.hideSwipeGuide()}),3500),this.sendReport("MV","b_mtnovel_8197a9za_mv",{type:"左滑引导"})},hideSwipeGuide:function(){this.setData({showSwipeGuide:!1,swipeGuideAnimate:""}),this.lastTouchSwipeTouchs&&this.swipeGuideTouchEnd({changedTouches:this.lastTouchSwipeTouchs})},swipeGuideTouchStart:function(e){this.lastTouchSwipeTouchs=e.touches,this.canvasTouchStart(e)},swipeGuideTouchMove:function(e){this.lastTouchSwipeTouchs=e.touches,this.canvasTouchMove(e)},swipeGuideTouchEnd:function(e){this.lastTouchSwipeTouchs=null,this.canvasTouchEnd(e)},swipeGuideTouchCancel:function(e){this.swipeGuideTouchEnd(e)},changeBookCommentTextarea:function(e){if(this.isPageOnStage){var t=e||{},r=t.showBookCommentTextarea,n=t.clickedScore;this.setData({showBookCommentTextarea:r,clickedScore:n}),r&&this.sendReport("MV","b_mtnovel_wxkpx7l4_mv")}},initCommentEvent:function(){p.on(f.eventReaderChangeCommentDialog,this.changeBookCommentTextarea)},destoryCommentEvent:function(){p.off(f.eventReaderChangeCommentDialog,this.changeBookCommentTextarea)},bookCommentPublishSuccess:function(e){if(e.detail&&e.detail.resData){var t=e.detail.resData;t&&(t.bookId=this.bookId),this.sendReport("MC","b_mtnovel_r4qk4ht1_mc",{comment_id:t.commentId||-1,star_num:t.tapStarIdx,type:"一级评论",word_count:(t.commentContent||"").trim().length})}p.emit(f.eventReaderCommentPublishSuccess,e)},closeBottomTaskModal:function(){var e=this.selectComponent("#limit-task");e&&e.eventLimitTask({type:"start"}),this.setData({showBottomTaskModal:!1})},openBottomTaskModal:function(){var e=this,t=this.selectComponent("#limit-task");t&&t.eventLimitTask({type:"pause"}),this.setData({showBottomTaskModal:!0},(function(){g({method:"MV",bid:"b_mtnovel_r07sfef3_mv",valLab:{global_id:e.globalId,item_id:e.bookId},cid:"c_mtnovel_qno56p05"})}))},limitTaskWithdraw:function(){var e=this.selectComponent("#limit-task");e&&e.eventLimitTask({type:"refresh"})},needCheckWhiteScreen:function(e){var t="mt"===v||"wx"===v,r=this.data,n=r.isBookValid,a=r.readingMode,i=e||a;if(!t||!(!i||i===S.horizontal)||!n||l.hasCheckWhiteScreen)return!1;if(void 0===l.isCheckWhiteScreenUser){var o="wx"===v?36:16;l.isCheckWhiteScreenUser=u(this.uuid,5,o)}return l.isCheckWhiteScreenUser},getWhiteScreenReportData:function(){var e;return{systemInfo:h(),novelScene:l.novelScene,bookId:(null===(e=this.bookInfo)||void 0===e?void 0:e.id)||this.bookId,chapterId:this.currentChapterId,currentPageIndex:this.currentPageIndex||-1}},checkWhiteContent:function(e){var a=this;return n(r.default.mark((function n(){var i,o,s,c,u,h;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(!(!a.needCheckWhiteScreen(e)||null!==(i=a.novelCanvas)&&void 0!==i&&i.isCheckingWhiteScreen||null!==(o=a.novelCanvas)&&void 0!==o&&null!==(s=o.canvasUtil)&&void 0!==s&&s.turnLock)){r.next=2;break}return r.abrupt("return");case 2:if(null===(c=a.novelCanvas)||void 0===c||null===(u=c.canvasUtil)||void 0===u?void 0:u.getCurrentTextPage()){r.next=6;break}return d({sec_category:"免费小说-阅读器页面-十秒未渲染",content:t({text:"小说阅读页面未找到页面配置"},a.getWhiteScreenReportData())}),r.abrupt("return");case 6:return r.next=8,a.novelCanvas.checkWhiteScreen();case 8:(h=r.sent)&&d({sec_category:"免费小说-阅读器页面-Canvas白屏",content:t(t({},h),a.getWhiteScreenReportData())}),l.hasCheckWhiteScreen=!0;case 11:case"end":return r.stop()}}),n)})))()},startWhiteScreenCheckTimer:function(){var e=this;this.whiteScreenCheckTimer=setTimeout((function(){e.checkWhiteContent()}),1e4)},clearWhiteScreenCheckTimer:function(){this.whiteScreenCheckTimer&&(clearTimeout(this.whiteScreenCheckTimer),this.whiteScreenCheckTimer=null)}};module.exports={commonConfig:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=P.data;return t(t(t({},P),e),{},{data:t(t({},r||{}),e.data||{})})},READING_MODE:S}; 
 			}); 
		define("pages/reader/components/cover-book-comment/canvas.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict"; 
 			}); 
		define("pages/reader/components/cover-book-comment/utils.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict"; 
 			}); 
		define("pages/reader/theme.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t={white:{"gradient-background-color":"rgba(247, 247, 247, 0)","background-color":"rgba(247,247,247,1)",fontColor:"rgba(0,0,0,0.9)",fontColorLighter:"rgba(0,0,0,0.6)",fontColorLightest:"rgba(0,0,0,0.4)",shadowColor:"rgba(131, 115, 85, 0.3)",setterColor:"rgba(255, 255, 255 ,1)",hasAddShelfColor:"rgba(0, 0, 0, 0.3)",sliderToastColor:"#666666",sliderToastTextColor:"rgba(255, 255, 255, 1)",paraCommentColor:"rgba(0,0,0,0.4)",highlightBgColor:"#F1E8B3",overlayHighlightBgColor:"#F3E286",shareIcon:"https://p1.meituan.net/travelcube/94fabd4e729d31d89aacd327f461c5f71221.png",backIcon:"https://p0.meituan.net/travelcube/e4a69fc4bfee1221c0687ed84703b777872.png",introOpenIcon:"https://p1.meituan.net/travelcube/fedcb686d843d812e6eba23ea191c62f610.png",introClickIcon:"https://p0.meituan.net/travelcube/eefcb9b5e9a63264c96df12d387c4a6a586.png",swipeGuideLeftLightest:"rgba(0, 0, 0, 0.2)",swipeGuideUpImg:"https://p0.meituan.net/travelcube/d931a7fb11566b2efc014b27d8aea1bd636.png",selectionColor:"#FF7700",commentIcon:"https://p1.meituan.net/travelcube/bcf3d2148ff597a9ab102d806254f3641836.png",commentCloseIcon:"https://p0.meituan.net/travelcube/7c796a5b91bd23d77ee6a3cd74118b422243.png"},yellow:{"gradient-background-color":"rgba(222, 217, 197, 0)","background-color":"rgba(222,217,197,1)",fontColor:"rgba(62,38,2,1)",fontColorLighter:"rgba(62,38,2,0.7)",fontColorLightest:"rgba(62,38,2,0.4)",shadowColor:"rgba(131, 115, 85, 0.3)",setterColor:"rgba(229, 226, 210, 1)",hasAddShelfColor:"rgba(62, 38, 2, 0.3)",sliderToastColor:"#847355",sliderToastTextColor:"rgba(255, 255, 255, 0.7)",paraCommentColor:"rgba(62,38,2,0.5)",highlightBgColor:"#D8C89C",overlayHighlightBgColor:"#D4BA7D",shareIcon:"https://p0.meituan.net/travelcube/774b2d905398179cdd4a6962c673beaf2104.png",backIcon:"https://p0.meituan.net/travelcube/e4a69fc4bfee1221c0687ed84703b777872.png",introOpenIcon:"https://p1.meituan.net/travelcube/fedcb686d843d812e6eba23ea191c62f610.png",introClickIcon:"https://p0.meituan.net/travelcube/eefcb9b5e9a63264c96df12d387c4a6a586.png",swipeGuideLeftLightest:"rgba(62,38,2,0.2)",swipeGuideUpImg:"https://p1.meituan.net/travelcube/5b8702b77a311f395567e60786b8084d756.png",selectionColor:"#C18433",commentIcon:"https://p0.meituan.net/travelcube/d3a0afd8ea3e1198146c4c8a438ea5ed2719.png",commentCloseIcon:"https://p0.meituan.net/travelcube/327766b3e05a6eb4df2a6db459dba8cb3173.png"},green:{"gradient-background-color":"rgba(216, 228, 204, 0)","background-color":"rgba(216,228,204,1)",fontColor:"rgba(38,42,38,1)",fontColorLighter:"rgba(38,42,38,0.7)",fontColorLightest:"rgba(38,42,38,0.4)",shadowColor:"rgba(90, 105, 79, 0.3)",setterColor:"rgba(225, 234, 216, 1)",hasAddShelfColor:"rgba(38, 42, 38, 0.3)",sliderToastColor:"#69755C",sliderToastTextColor:"rgba(255, 255, 255, 0.7)",paraCommentColor:"rgba(38,42,38,0.5)",highlightBgColor:"#B9CDA7",overlayHighlightBgColor:"#9FBA89",shareIcon:"https://p0.meituan.net/travelcube/507cddf6d36b627cef01bbe7dafb48142270.png",backIcon:"https://p0.meituan.net/travelcube/e4a69fc4bfee1221c0687ed84703b777872.png",introOpenIcon:"https://p1.meituan.net/travelcube/abcf5530c4e8065f0cda560a95775a63569.png",introClickIcon:"https://p0.meituan.net/travelcube/8dad4c3ca5da71c2570dc1f763d0cf00578.png",swipeGuideLeftLightest:"rgba(38,42,38,0.2)",swipeGuideUpImg:"https://p0.meituan.net/travelcube/ea6fabbe38590da3c6a7f59a2ac15cba759.png",selectionColor:"#6C9B44",commentIcon:"https://p0.meituan.net/travelcube/edb7c99067859594926d2b8530b577002773.png",commentCloseIcon:"https://p0.meituan.net/travelcube/6ccc4efb6455d0ac7d9a2a8ba6a60a3a3266.png"},black:{"gradient-background-color":"rgba(14, 14, 14, 0)","background-color":"rgba(14,14,14,1)",fontColor:"rgba(255,255,255,0.5)",fontColorLighter:"rgba(255,255,255,0.35)",fontColorLightest:"rgba(255,255,255,0.30)",shadowColor:"rgba(0, 0, 0, 0.4)",setterColor:"rgba(28, 28, 28, 1)",hasAddShelfColor:"rgba(255, 255, 255, 0.3)",sliderToastColor:"#2E2E2E",sliderToastTextColor:"rgba(255, 255, 255, 0.5)",paraCommentColor:"rgba(255,255,255,0.2)",highlightBgColor:"#3E3E3E",overlayHighlightBgColor:"#656565",shareIcon:"https://p1.meituan.net/travelcube/360d05e808d33ac62b5b8df19902bbf02017.png",backIcon:"https://p1.meituan.net/travelcube/bb66da7a84cc40950f5a025ab7514870774.png",introOpenIcon:"https://p0.meituan.net/travelcube/a2c5b64f950b9e72d2520adb7b70a3ed416.png",introClickIcon:"https://p0.meituan.net/travelcube/ac343612a528a84b16ae6d8ecc4f2dea453.png",swipeGuideLeftLightest:"rgba(255,255,255,0.20)",swipeGuideUpImg:"https://p0.meituan.net/travelcube/fd066d551cd7b4b368450df10c7ba5e8653.png",selectionColor:"rgba(255, 255, 255, 0.5)",commentIcon:"https://p0.meituan.net/travelcube/f215eb0120ffc62123d5070a49998ed52630.png",commentCloseIcon:"https://p0.meituan.net/travelcube/2f5e2eb291d54765802494d3a773cb623080.png"}},e={coverImg:{width:204,height:272},basic:{score:{num:{top:97},fen:{top:91},name:{top:135}}},intro:{top:32}},o={coverImg:{width:204*.8,height:272*.8},basic:{score:{num:{top:62},fen:{top:60},name:{top:100}}},intro:{top:20}};module.exports={getTheme:function(e){return e&&t[e]?t[e]:{}},isValidTheme:function(e){return e&&!!t[e]},AUDIO_THEME:{white:{listenBg:"https://p0.meituan.net/travelcube/cbf68dfd3e8e3d1aecdd5d17e59de4a23799.png",listenGuideBg:"https://p1.meituan.net/travelcube/7490cf9581be74ec39ed8a4859c446139399.png",listenToastImg:"https://p1.meituan.net/travelcube/d16fb8e343ebfffe8a0cd6729353b25d1222.png",listenToastColor:"#FFFFFF",volumeBgColor:"#626262",albumBg:"#949494",albumBgInRGB:{r:148,g:148,b:148,a:255}},yellow:{listenBg:"https://p0.meituan.net/travelcube/2f9f04858909240aa7ff407859b134e64145.png",listenGuideBg:"https://p0.meituan.net/travelcube/d84ba1f96b18fdeeee0e8b98d5f3720f10921.png",listenToastImg:"https://p1.meituan.net/travelcube/d16fb8e343ebfffe8a0cd6729353b25d1222.png",listenToastColor:"#FFFFFF",volumeBgColor:"#746242",albumBg:"#AEA27F",albumBgInRGB:{r:174,g:162,b:127,a:255}},green:{listenBg:"https://p0.meituan.net/travelcube/64d47b03cdbc25717519212f30bdbddc4174.png",listenGuideBg:"https://p0.meituan.net/travelcube/18db7ba270bfd6d2c5bc17e13dfad16710796.png",listenToastImg:"https://p1.meituan.net/travelcube/d16fb8e343ebfffe8a0cd6729353b25d1222.png",listenToastColor:"#FFFFFF",volumeBgColor:"#566349",albumBg:"#9FAD86",albumBgInRGB:{r:159,g:173,b:134,a:255}},black:{listenBg:"https://p0.meituan.net/travelcube/0fb4e6b8ac6e33a17cca836b143eb75c3708.png",listenGuideBg:"https://p0.meituan.net/travelcube/e7299a1151ff236e46c9d628903154789414.png",listenToastImg:"https://p1.meituan.net/travelcube/421eac38216d49c71a65a8a97be183911156.png",listenToastColor:"#000000",volumeBgColor:"#323232",albumBg:"#3E3E3E",albumBgInRGB:{r:62,g:62,b:62,a:255}}},getCoverConfig:function(t,n,a,r,l){var i=arguments.length>5&&void 0!==arguments[5]&&arguments[5],c=i?o:e,b=l.coverImageUrl,g=l.bookName,f=l.authorName,p=l.bookStatusText,d=l.score,s=l.heat,h=l.totalWordCount,u=l.introductionMore,m=l.introduction;i&&(m=m.slice(0,40));var C=g,v="";return g&&g.length>15&&(C=g.slice(0,15),v=g.slice(15)),{coverImg:{imgUrl:b,left:t((750-c.coverImg.width)/2)*n,top:(t(104)+a)*n,width:t(c.coverImg.width)*n,height:t(c.coverImg.height)*n,radius:t(12)*n},title:{text:C||"",left:t(375)*n,maxWidth:t(600)*n,top:t(64)*n,fontSize:t(40)*n,fontWeight:"bold",fontColor:r.fontColor},titleMore:{text:v||"",left:t(375)*n,maxWidth:t(600)*n,top:t(114)*n,fontSize:t(40)*n,fontWeight:"bold",fontColor:r.fontColor},author:{text:f||"",left:t(375)*n,maxWidth:t(600)*n,top:t(40)*n,fontSize:t(24)*n,fontColor:r.fontColorLighter},basic:{score:{num:{top:t(c.basic.score.num.top)*n,fontSize:t(40)*n,fontColor:r.fontColor,fontWeight:"bold",text:"".concat(d),textAlign:"left"},fen:{top:t(c.basic.score.fen.top)*n,fontSize:t(24)*n,fontColor:r.fontColor,text:"分",textAlign:"right"},name:{top:t(c.basic.score.name.top)*n,left:t(155)*n,fontSize:t(24)*n,fontColor:r.fontColorLightest,text:"主编评分"},nameRectInfo:{lineColor:r.fontColorLightest,top:t(5)*n,left:t(188)*n,width:t(7.27)*n,height:t(14)*n,type:"right",lineWidth:t(1.5)}},heat:{num:{top:t(c.basic.score.num.top)*n,fontSize:t(40)*n,fontColor:r.fontColor,fontWeight:"bold",text:"".concat(s),textAlign:"left"},fen:{top:t(c.basic.score.fen.top)*n,fontSize:t(24)*n,fontColor:r.fontColor,text:"万",textAlign:"right"},name:{top:t(c.basic.score.name.top)*n,left:t(375)*n,fontSize:t(24)*n,fontColor:r.fontColorLightest,text:"热度"}},wordCount:{num:{top:t(c.basic.score.num.top)*n,fontSize:t(40)*n,fontColor:r.fontColor,fontWeight:"bold",text:"".concat(h),textAlign:"left"},fen:{top:t(c.basic.score.fen.top)*n,fontSize:t(24)*n,fontColor:r.fontColor,text:"万字",textAlign:"right"},name:{top:t(c.basic.score.name.top)*n,left:t(575)*n,fontSize:t(24)*n,fontColor:r.fontColorLightest,text:p}}},thinLine:{left:t(78)*n,right:t(672)*n,top:t(50)*n,lineColor:"black"===r.name?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.1)"},intro:{left:t(78)*n,top:t(c.intro.top)*n,fontSize:t(32)*n,fontWeight:"bold",fontColor:r.fontColor,text:"简介",textAlign:"left"},introContent:{left:t(78)*n,right:t(78)*n,top:t(26)*n,fontSize:t(28)*n,lineHeight:t(40)*n,fontColor:r.fontColorLighter,text:m||"",introductionMore:{introGradientBgColor:r["gradient-background-color"],introductionMoreLeft:t(540)*n,introductionWidth:t(130)*n,fontSize:t(24)*n,fontColor:r.fontColorLightest,show:u,rectInfo:{lineColor:r.fontColorLightest,left:t(646)*n,top:t(8)*n,imgUrl:r.introOpenIcon,width:t(16)*n,height:t(8.5)*n,type:"bottom",lineWidth:t(1.5)}}},warnInform:{top:t(61)*n,left:t(632)*n,fontSize:t(20)*n,moveOffset:t(570)*n,fontColor:r.fontColorLightest,text:"举报反馈",imgInfo:{imgUrl:"black"===r.name?"https://p0.meituan.net/travelcube/3231abc1309ff1fc977b2cad4e86433e817.png":"https://p0.meituan.net/travelcube/9b5702db767dd7edd07c01afbdd9b133412.png",width:t(16.5)*n,height:t(16.5)*n}},thinRect:{top:t(100)*n,bottom:t(32)*n,left:t(30)*n,width:t(690)*n,changeDis:t(12)*n,lineColor:"black"===r.name?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.1)"},swipeGuide:{top:t(92)*n,left:t(395)*n,fontSize:t(28)*n,moveOffset:t(280)*n,fontColor:r.fontColorLightest,text:"左滑开始阅读",rectInfos:[{width:t(9)*n,height:t(18)*n,top:t(6)*n,left:t(0)*n,type:"left",lineColor:r.fontColorLightest,lineWidth:t(2.25)},{width:t(9)*n,height:t(18)*n,top:t(6)*n,left:t(10)*n,type:"left",lineColor:r.swipeGuideLeftLightest,lineWidth:t(2.25)}]}}},getArrRGBA:function(t){var e=t.match(/\d+(\.\d+)?/g);return 3===e.length&&e.push(1),e.map((function(t){return 1*t}))}}; 
 			}); 
		define("pages/reader/utils/classes/ArtProvider.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),r=e(require("../../../../@babel/runtime/regenerator")),n=require("../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../@babel/runtime/helpers/classCallCheck"),s=require("../../../../@babel/runtime/helpers/createClass"),o=require("../../../../@babel/runtime/helpers/get"),u=require("../../../../@babel/runtime/helpers/getPrototypeOf"),h=require("../../../../@babel/runtime/helpers/inherits"),p=require("../../../../@babel/runtime/helpers/createSuper"),d=require("./TextArt.js"),c=require("./NovelText.js"),g=require("../someUtil/util.js").binarySearchPage,l=require("../someUtil/readerConstants.js"),f=l.HAND_MOVE,x=l.PAGE_TYPE,C=l.COVER_COMMENT_BOTTOM,P=l.LINE_TYPE,I=require("./RecommendPage.js"),m=require("../../../../components/book-end-recommend/api.js").updateBookEndPageTheme,v=require("../../../../components/chapter-end-recommend/util.js").updateRecommendPageTheme,y=require("./BookEndPage.js"),w="undefined"!=typeof mmp,b=function(e){h(q,d);var l,b,k,A,T,E,R,D,S=p(q);function q(e){var t;return i(this,q),(t=S.call(this,e)).preChap=null,t.currentChap=null,t.nextChap=null,t.textPages=[],t.scale=e.scale,t.canvas=e.canvas,t.themeConfig=e.themeConfig,t.initChapterIndex=e.initChapterIndex,t.initPageIndex=e.initPageIndex,t.initChapterId=e.initChapterId,t.wordReadProcess=e.wordReadProcess,t.splitArtInstance=e.splitArtInstance,t.onPageTurn=e.onPageTurn,t.readyToDraw=e.readyToDraw,t.initChapterId=e.initChapterId,t.pullChapterData=e.pullChapterData,t.afterSplitChapterHook=e.afterSplitChapterHook,t.getPageProgressInfo=e.getPageProgressInfo,t.pullRecommendPageData=e.pullRecommendPageData,t}return s(q,[{key:"initTextArt",value:function(){var e=this;return this.textPages=[],new Promise(function(){var t=a(r.default.mark((function t(a,i){var s,o,u,h,p,d,c,l,f,x,C,P,I,m,v,y;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if("function"==typeof e.readyToDraw){t.next=3;break}return i(new Error("this.readyToDraw is not a function")),t.abrupt("return");case 3:return s=e.initChapterIndex,o=e.initChapterId,u=-1===s,t.next=8,e.pullChapterData(s,o,u);case 8:return h=t.sent,p=h.chapterContent,d=Date.now(),t.next=13,e.splitArtInstance.splitArt(p,s);case 13:return c=t.sent,e.splitArtInstance.calcAllPageWordIndex(c),l=Date.now()-d,e.currentChap=c,"number"==typeof e.wordReadProcess?(x=e.currentChap?e.currentChap.getPageList():[],f=g(x,e.wordReadProcess,0,x.length-1),f=e.getProperPageIndex(f,x.length)):f=e.getProperPageIndex(e.initPageIndex,c.size()),e.setCurrentPageIndex(f),e.pushAllPageIn(c),e.readyToDraw(),C=e.getCurrentPage(),P=C&&C.getWordCount()||0,I=C&&C.wordStartIndex||0,m=C&&C.wordEndIndex||0,a(v={artIndex:s,artPage:f,wordCount:P,wordStartIndex:I,wordEndIndex:m}),t.next=29,e.getPageProgressInfo(o,s,e.totalNumOfChapters).then((function(t){var r=t.chapterIdx,a=t.progressInfo,i=t.totalNumOfChapters;e.initChapterIndex=r,e.totalNumOfChapters=i,e.splitArtInstance.handlePageProgressAndTitle({textArt:c,contentObj:n(n({},p),{},{progressInfo:a})}),c.setArtIndex(r),e.redrawTargetPage({pageNum:e.currentPageIndex,chapIndex:r}),w&&e.addRecommendPage(r,c),e.getNextChap(c),e.getPreChap(c)}));case 29:y=u?{splitTime:l,informRegion:{top:C&&C.getCoverContent().warnInform.top-60,bottom:C&&C.getCoverContent().warnInform.top+40,left:C&&C.getCoverContent().warnInform.left-40,right:C&&C.getCoverContent().warnInform.left+120}}:{splitTime:l},v.artIndex=e.initChapterIndex,e.afterSplitChapterHook(e.initChapterIndex,o,u,y,v);case 32:case"end":return t.stop()}}),t)})));return function(e,r){return t.apply(this,arguments)}}())}},{key:"updateRecommendPageSetting",value:function(e){e&&(this.themeConfig=e),Array.isArray(this.textPages)&&this.textPages.forEach((function(t){t&&(t.pageType===x.pageEndPage?(m(e,t),t.refreshDataConfig&&t.refreshDataConfig()):t.isRecommendPage&&v(e,t))}))}},{key:"refreshBookEndData",value:(D=a(r.default.mark((function e(){var t,n;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!(t=this.textPages.find((function(e){return e&&e.pageType===x.pageEndPage})))){e.next=6;break}return e.next=4,this.pullRecommendPageData(t.artIndex,this.recommendGlobalId);case 4:n=e.sent,t.setRecommendContent(n);case 6:case"end":return e.stop()}}),e,this)}))),function(){return D.apply(this,arguments)})},{key:"refreshBookEndSubscribe",value:(R=a(r.default.mark((function e(t){var n;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:(n=this.textPages.find((function(e){return e&&e.pageType===x.pageEndPage})))&&n.setSubscribeStatus(t);case 2:case"end":return e.stop()}}),e,this)}))),function(e){return R.apply(this,arguments)})},{key:"addRecommendPage",value:(E=a(r.default.mark((function e(t,n){var a,i,s,o,u,h,p,d,c,g,l,f,x,C,P,m,v;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.pullRecommendPageData(t,this.recommendGlobalId);case 2:if(a=e.sent,s=(i=a||{}).globalId,o=i.bookList,u=i.nextChapterExist,s&&(this.recommendGlobalId=s),o&&Array.isArray(o)&&!(o.length<=0)||!u){e.next=7;break}return e.abrupt("return");case 7:h=u?new I({artIndex:t,recommendContent:a}):new y({artIndex:t,recommendContent:a,canvas:this.canvas,scale:this.scale}),p=this.textPages,d=-1,c={},g=p.length-1;case 12:if(!(g>=0)){e.next=21;break}if(p[g].artIndex!==t){e.next=18;break}return d=g,c=p[g],e.abrupt("break",21);case 18:g-=1,e.next=12;break;case 21:if(f=(l=c||{}).pageIndex,x=void 0===f?0:f,C=l.title,P=l.progress,m=l.wordStartIndex,v=l.wordEndIndex,!l.isRecommendPage){e.next=24;break}return e.abrupt("return");case 24:h.pageIndex=x+1,h.wordStartIndex=m,h.wordEndIndex=v,u&&(h.title=C,h.progress=P),d>=0&&(p.splice(d+1,0,h),d+1<=this.currentPageIndex&&(this.currentPageIndex+=1),n.addTextPage(h),n.hasRecommendPage=!0);case 29:case"end":return e.stop()}}),e,this)}))),function(e,t){return E.apply(this,arguments)})},{key:"updateCoverContent",value:function(e,t){var r=(t||{}).commentContent,n=void 0===r?"":r;if(e&&n){var a=P.singleLine,i=Math.floor(n.length/21);1===i?a=P.doubleLine:i>=2&&(a=P.tripleLine),e.swipeGuide.top+=C[a].swipeGuide,e.thinRect.rects&&e.thinRect.rects.forEach((function(e){var t=e.points||[];t[2]&&t[3]&&(t[2].y+=C[a].thinRect,t[3].y+=C[a].thinRect)})),e.swipeGuide&&e.swipeGuide.rectInfos&&e.swipeGuide.rectInfos.forEach((function(e){e.top+=C[a].swipeGuide}))}return e}},{key:"addCoverBookComment",value:(T=a(r.default.mark((function e(t){var n,a,i,s,o,u;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:for(n=this.textPages,a=0;a<n.length;a+=1)i=n[a],s=(i||{}).pageType,o=(i||{}).coverContent,u=void 0===o?{}:o,s!==x.coverPage||u.bookComment||(u.bookComment=t,u=this.updateCoverContent(u,t),i.addCoverContent(u));case 2:case"end":return e.stop()}}),e,this)}))),function(e){return T.apply(this,arguments)})},{key:"getProperPageIndex",value:function(e,t){return e<0?0:e<=t-1?e:t-1}},{key:"updateArt",value:(A=a(r.default.mark((function e(){var t,n,a,i,s,o=arguments;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=o.length>0&&void 0!==o[0]?o[0]:{},n=t.artIndex,a=t.artPage,i=t.wordReadProcess,s=t.setting,this.preChap=null,this.currentChap=null,this.nextChap=null,this.initChapterIndex=n,this.initPageIndex=a,this.initChapterId=void 0,this.wordReadProcess=i,this.splitArtInstance.updateSetting(s),e.next=11,this.initTextArt();case 11:return e.abrupt("return",e.sent);case 12:case"end":return e.stop()}}),e,this)}))),function(){return A.apply(this,arguments)})},{key:"changePageByWordIndex",value:(k=a(r.default.mark((function e(){var t,n,a,i,s,o,u,h=arguments;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=h.length>0&&void 0!==h[0]?h[0]:{},n=t.wordIndex,a=t.currAudioIndex,i=t.isPlayAudio,e.next=3,this.getPageProgressInfo();case 3:if(s=this.currentChap?this.currentChap.getArtIndex():0,a===s||!i){e.next=7;break}return e.next=7,this.updateArt({artIndex:a,artPage:0});case 7:return o=this.currentChap?this.currentChap.getPageList():[],u=g(o,n,0,o.length-1),s=this.currentChap?this.currentChap.getArtIndex():0,e.abrupt("return",this.redrawTargetPage({pageNum:u,chapIndex:s}));case 11:case"end":return e.stop()}}),e,this)}))),function(){return k.apply(this,arguments)})},{key:"redrawTargetPage",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.pageNum,r=e.chapIndex,n=this.currentChap?this.currentChap.size():0,a=this.getProperPageIndex(t,n),i=0,s=this.textPages.find((function(e,t){var n=e&&e.artIndex,s=e&&e.pageIndex;return n===r&&a===s&&(i=t,!0)}));this.setCurrentPageIndex(i),this.readyToDraw();var o=s&&s.artIndex||0,u=s&&s.getWordCount()||0,h=s&&s.wordStartIndex||0,p=s&&s.wordEndIndex||0,d={artIndex:o,artPage:a,wordCount:u,wordStartIndex:h,wordEndIndex:p};return this.afterSplitChapterHook(o,"",!1,null,d),d}},{key:"updateArtPageForListen",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.startIndex,r=e.endIndex,n=e.currAudioIndex,a=e.noBgColorForText,i=void 0!==a&&a,s=e.shouldReDraw,o=void 0!==s&&s;if(i)return this.textPages.forEach((function(e){q.changePageTextBg({pageItem:e,currAudioIndex:n,noBgColorForText:!0})})),void this.readyToDraw();if("number"==typeof t&&"number"==typeof r){var u=this.textPages[this.currentPageIndex];if(q.changePageTextBg({pageItem:u,startIndex:t,endIndex:r,currAudioIndex:n}),o&&this.readyToDraw(),this.currentPageIndex>0){var h=this.textPages[this.currentPageIndex-1];q.changePageTextBg({pageItem:h,startIndex:t,endIndex:r,currAudioIndex:n})}if(this.currentPageIndex+1<this.textPages.length){var p=this.textPages[this.currentPageIndex+1];q.changePageTextBg({pageItem:p,startIndex:t,endIndex:r,currAudioIndex:n})}}}},{key:"getNextChap",value:(b=a(r.default.mark((function e(t){var a,i,s,o,u,h,p,d,c,g,l,f;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.getPageProgressInfo();case 2:return a=t?t.getArtIndex():0,i="",o=-1===(s=a+1),e.next=8,this.getPageProgressInfo(i,s,this.totalNumOfChapters);case 8:return u=e.sent,h=u.progressInfo,this.nextChap=null,e.next=13,this.pullChapterData(s,i,o);case 13:if(p=e.sent,d=p.chapterContent,this.nextChap||!(s<this.totalNumOfChapters)){e.next=27;break}return c=Date.now(),e.next=19,this.splitArtInstance.splitArt(d,s,o);case 19:g=e.sent,this.splitArtInstance.handlePageProgressAndTitle({textArt:g,contentObj:n(n({},d),{},{progressInfo:h})}),l=Date.now()-c,this.nextChap=g,this.pushAllPageIn(g),w&&this.addRecommendPage(s,g),f={artIndex:s,splitTime:l},this.afterSplitChapterHook(s,i,o,f);case 27:case"end":return e.stop()}}),e,this)}))),function(e){return b.apply(this,arguments)})},{key:"getPreChap",value:(l=a(r.default.mark((function e(t){var a,i,s,o,u,h,p,d,c,g,l,f;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.getPageProgressInfo();case 2:return a=t?t.getArtIndex():0,i="",o=-1==(s=a-1),e.next=8,this.getPageProgressInfo(i,s,this.totalNumOfChapters);case 8:return u=e.sent,h=u.progressInfo,this.preChap=null,e.next=13,this.pullChapterData(s,i,o);case 13:if(p=e.sent,d=p.chapterContent,this.preChap||!(s>=-1)){e.next=27;break}return c=Date.now(),e.next=19,this.splitArtInstance.splitArt(d,s,o);case 19:g=e.sent,this.splitArtInstance.handlePageProgressAndTitle({textArt:g,contentObj:n(n({},d),{},{progressInfo:h})}),l=Date.now()-c,this.preChap=g,this.pushAllPageIn(g,!0),w&&this.addRecommendPage(s,g),f=-1===s?{artIndex:s,splitTime:l,informRegion:{top:g.getTextPage(0).getCoverContent().warnInform.top-60,bottom:g.getTextPage(0).getCoverContent().warnInform.top+40,left:g.getTextPage(0).getCoverContent().warnInform.left-40,right:g.getTextPage(0).getCoverContent().warnInform.left+120}}:{artIndex:s,splitTime:l},this.afterSplitChapterHook(s,i,o,f);case 27:case"end":return e.stop()}}),e,this)}))),function(e){return l.apply(this,arguments)})},{key:"loadNextChapter",value:function(){return this.getNextChap(this.currentChap)}},{key:"loadPreChapter",value:function(){return this.getPreChap(this.currentChap)}},{key:"nextChapterLoaded",value:function(){return!!this.nextChap}},{key:"preChapterLoaded",value:function(){return!!this.preChap}},{key:"getCurrentChapterPages",value:function(){if(!this.currentChap)return 0;var e=this.currentChap.size();return this.currentChap.hasRecommendPage&&(e-=1),e}},{key:"pushAllPageIn",value:function(e,r){var n=this.textPages,a=e.getPageList();r?(n.unshift.apply(n,t(a)),this.currentPageIndex+=a.length):n.push.apply(n,t(a))}},{key:"removeFirstArtPage",value:function(){var e=this.preChap;if(e){var t=this.textPages.splice(0,e.size());this.currentPageIndex-=e.size(),t&&t.length>0&&t.forEach((function(e){e&&"function"==typeof e.destory&&e.destory()}))}}},{key:"removeLastArtPage",value:function(){var e=this.nextChap;if(e){var t=this.textPages.splice(this.textPages.length-e.size(),e.size());t&&t.length>0&&t.forEach((function(e){e&&"function"==typeof e.destory&&e.destory()}))}}},{key:"movePage",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:f;o(u(q.prototype),"movePage",this).call(this,e);var r=this.currentPageIndex,n=this.preChap?this.preChap.size():0,a=this.currentChap?this.currentChap.size():0,i=a+n;if(r<n?this.preparedpreChap():r>=i&&this.preparednextChap(),this.onPageTurn){var s=this.currentChap?this.currentChap.getArtIndex():0,h=this.getCurrentPage(),p=h&&h.getPageIndex()||0,d=h&&h.getWordCount()||0,c=h&&h.wordStartIndex||0,g=h&&h.wordEndIndex||0;this.onPageTurn(s,p,d,e,c,g,t)}}},{key:"preparedpreChap",value:function(){var e=this.preChap;e&&e.size()>0&&(this.removeLastArtPage(),this.nextChap=this.currentChap,this.currentChap=this.preChap),this.getPreChap(this.currentChap)}},{key:"preparednextChap",value:function(){var e=this.nextChap;e&&e.size()>0&&(this.removeFirstArtPage(),this.preChap=this.currentChap,this.currentChap=this.nextChap),this.getNextChap(this.currentChap)}},{key:"destory",value:function(){this.textPages.forEach((function(e){e&&"function"==typeof e.destory&&e.destory()}))}}],[{key:"changePageTextBg",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.pageItem,r=e.startIndex,n=e.endIndex,a=e.currAudioIndex,i=e.noBgColorForText,s=void 0!==i&&i,o=t?t.pageType:"",u=t?t.artIndex:-1;if(o===x.textPage){var h=t&&t.wordStartIndex||0,p=t&&t.getTextLines()||[];Array.isArray(p)&&p.forEach((function(e){var t=e||{},i=t.children,o=void 0===i?[]:i,p=t.offsetStart,d=h+p;o.forEach((function(e,t){e instanceof c&&(e.needBgColor=!s&&(u===a&&d+t>=r&&d+t<=n))}))}))}}}]),q}();module.exports=b; 
 			}); 
		define("pages/reader/utils/classes/BookEndPage.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict"; 
 			}); 
		define("pages/reader/utils/classes/CoverPage.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../@babel/runtime/helpers/createClass"),n=require("../../../../@babel/runtime/helpers/inherits"),r=require("../../../../@babel/runtime/helpers/createSuper"),i=require("./NovelPage.js"),o=require("../someUtil/readerConstants.js").PAGE_TYPE,a=function(a){n(u,i);var s=r(u);function u(t){var n;return e(this,u),(n=s.call(this,t)).textLines=[],n.title="",n.pageType=o.coverPage,n.artIndex=t.artIndex||0,n.pageIndex=0,n.coverContent=null,n.isCoverPage=!0,n.bottomLineY=t.startY||0,n.maxBottomLineY=0,n.wordCount=0,n.wordStartIndex=0,n.wordEndIndex=0,n.progress="",n}return t(u,[{key:"addCoverContent",value:function(e){this.coverContent=e,this.isCoverPage=!0}},{key:"getCoverContent",value:function(){return this.coverContent}},{key:"getTextLines",value:function(){return this.textLines}},{key:"getTextLine",value:function(e){return e<0&&(e=0),e>=this.textLines.length&&(e=this.textLines.length-1),this.textLines[e]}},{key:"getMaxBottomLineY",value:function(){return this.maxBottomLineY}},{key:"setMaxBottomLineY",value:function(e){this.maxBottomLineY=e}},{key:"getWhiteScreenCheckArea",value:function(){var e=this.getCoverContent();if(null==e||!e.warnInform)throw new Error("小说封面页面未找到配置信息");var t=(null==e?void 0:e.warnInform)||{},n=t.left,r=t.top,i=t.text,o=void 0===i?"":i,a=t.fontSize;return{x:n,y:r-1.1*a,width:a,height:1.1*a,content:o,pageType:"小说封面页"}}}]),u}();module.exports=a; 
 			}); 
		define("pages/reader/utils/classes/MoveCanvasUtil.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../../../@babel/runtime/helpers/classCallCheck"),e=require("../../../../@babel/runtime/helpers/createClass"),r=require("../../../../@babel/runtime/helpers/inherits"),i=require("../../../../@babel/runtime/helpers/createSuper"),a=require("./NovelCanvasUtil.js"),n=require("../someUtil/readerConstants.js").HAND_MOVE,s=function(s){r(h,a);var u=i(h);function h(e,r){var i;return t(this,h),(i=u.call(this,e,r)).turnLock=!1,i.startTime=Date.now(),i.moveStep=parseInt(i.width/8,10),i}return e(h,[{key:"drawNextPage",value:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:n;if(!this.turnLock){var r=this.currentTextArt.getCurrentPage(),i=this.currentTextArt.getNextPage();return i?this.startMoveTurnPage(r,i,!0,t,e):void 0}}},{key:"drawPrePage",value:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:n;if(!this.turnLock){var r=this.currentTextArt.getCurrentPage(),i=this.currentTextArt.getPrePage();return i?this.startMoveTurnPage(i,r,!1,t,e):void 0}}},{key:"startMoveTurnPage",value:function(t,e,r,i){var a=arguments.length>4&&void 0!==arguments[4]?arguments[4]:n;if(!this.turnLock){if(this.turnLock=!0,r){var s=i||0;return this.startTime=Date.now(),this.turnNextPage(t,e,s,a)}var u=i||-this.width;return this.startTime=Date.now(),this.turnPrePage(t,e,u,a)}}},{key:"turnNextPage",value:function(t,e,r){var i=this,a=arguments.length>3&&void 0!==arguments[3]?arguments[3]:n;return this.drawPage(e,r+this.width<0?0:r+this.width),r<-this.width?(this.currentTextArt.movePage(1,a),this.turnLock=!1,{costTime:Date.now()-this.startTime}):(this.drawPage(t,r),new Promise((function(n){i.canvas.requestAnimationFrame((function(){n(i.turnNextPage(t,e,r-i.moveStep,a))}))})))}},{key:"turnPrePage",value:function(t,e,r){var i=this,a=arguments.length>3&&void 0!==arguments[3]?arguments[3]:n;return this.drawPage(e,r+this.width),r>0?(this.drawPage(t),this.currentTextArt.movePage(-1,a),this.turnLock=!1,{costTime:Date.now()-this.startTime}):(this.drawPage(t,r),new Promise((function(n){i.canvas.requestAnimationFrame((function(){n(i.turnPrePage(t,e,r+i.moveStep,a))}))})))}},{key:"dragNextPage",value:function(t){var e=this.currentTextArt.getCurrentPage(),r=this.currentTextArt.getNextPage();r&&(this.drawPage(r,t+this.width),this.drawPage(e,t))}},{key:"dragPrePage",value:function(t){var e=this.currentTextArt.getCurrentPage(),r=this.currentTextArt.getPrePage();r&&(this.drawPage(e,t+this.width),this.drawPage(r,t))}}]),h}();module.exports=s; 
 			}); 
		define("pages/reader/utils/classes/NovelBox.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../@babel/runtime/helpers/createClass"),i=function(){function i(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},s=t.textEles,n=t.lineHeight,f=t.isTitleLine,r=t.fontSize;e(this,i),this.setChildren(s),this.lineHeight=n,this.y=0,this.fontSize=r,this.offsetStart=0,this.offsetEnd=0,this.isTitleLine=!!f}return t(i,[{key:"setLine",value:function(e){return this.y=e,e+this.lineHeight}},{key:"getPageWordOffset",value:function(){return{offsetStart:this.offsetStart,offsetEnd:this.offsetEnd}}},{key:"setPageWordOffset",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.offsetStart,i=e.offsetEnd;"number"==typeof t&&(this.offsetStart=t),"number"==typeof i&&(this.offsetEnd=i)}},{key:"setChildren",value:function(e){this.children=e}}]),i}();module.exports=i; 
 			}); 
		define("pages/reader/utils/classes/NovelCanvasUtil.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../@babel/runtime/helpers/classCallCheck"),o=require("../../../../@babel/runtime/helpers/createClass"),i=require("../someUtil/SplitArtUtil.js"),r=require("./NovelBox.js"),n=require("./NovelText.js"),a=require("../someUtil/readerConstants.js").PAGE_TYPE,s=require("../wxmlToCanvas/index.js").createElementTree,h=require("../../components/cover-book-comment/canvas.js").getTreeObject,l=require("../../components/cover-book-comment/utils.js"),c=l.reportCoverCommentMV,d=l.clickCoverComment,v="https://p0.meituan.net/travelcube/e4a69fc4bfee1221c0687ed84703b777872.png",f="https://p1.meituan.net/travelcube/bb66da7a84cc40950f5a025ab7514870774.png",g=[{key:"whiteSlideArrowIconUrl",url:"https://p0.meituan.net/travelcube/576fd7b4c15ac3c632ab5f8d56c8f89d206.png"},{key:"yellowSlideArrowIconUrl",url:"https://p0.meituan.net/travelcube/f0021d482d697132155566dbcefac8f0512.png"},{key:"greenSlideArrowIconUrl",url:"https://p0.meituan.net/travelcube/88e0fb6a01d536f94afcb09d37f7145a506.png"},{key:"blackSlideArrowIconUrl",url:"https://p0.meituan.net/travelcube/130a9e15b3804f7e41a3e2544ace7bb4427.png"}];var u=function(){function l(t,o){e(this,l),this.ctx=null,this.canvas=null,this.fontSize=22,this.lineHeight=20,this.fontFamilay="Arial",this.domWidth=0,this.domHeight=0,this.width=0,this.height=0,this.scale=1,this.bgColor="rgba(0,0,0,0)",this.currentTextArt=null,this.rect={},this.splitArtInstance=null,this.init(t,o)}return o(l,[{key:"init",value:function(t,e){this.canvas=t,this.ctx=this.canvas.getContext("2d"),this.ctx.textBaseline="ideographic",this.width=this.canvas.width,this.height=this.canvas.height,this.gapBetweenPara=e.gapBetweenPara,this.initCanvas(),this.updateSetting(e),this.splitArtInstance=new i(this),this.preloadImage(),this.coverEvent=[]}},{key:"preloadImage",value:function(){var t=this,e=this.canvas.createImage();e.src=v;var o=this.canvas.createImage();o.src=f,this.preloadImages={backButtonLight:{element:e,hasLoaded:!1},backButtonDark:{element:o,hasLoaded:!1}},e.onload=function(){t.preloadImages.backButtonLight.hasLoaded=!0,t.navBar&&"black"!==t.navBar.theme&&t.drawNavBarOnImageLoad()},o.onload=function(){t.preloadImages.backButtonDark.hasLoaded=!0,t.navBar&&"black"===t.navBar.theme&&t.drawNavBarOnImageLoad()},g.forEach((function(e){var o=e||{},i=o.key,r=o.url;if(i&&r){var n=t.canvas.createImage();n.src=r,n.onload=function(){t.preloadImages[i]=n,t.preloadImages[i].hasLoaded=!0;var e=t.getCurrentTextPage();e&&e.isRecommendPage&&"function"==typeof e.refreshRecommendPage&&e.refreshRecommendPage()}}}))}},{key:"drawNavBarOnImageLoad",value:function(){if(this.currentTextArt){var t=this.currentTextArt.getCurrentPage();t&&!t.isCoverPage&&this.drawNavBar()}}},{key:"updateSetting",value:function(t){var e=t||{},o=e.scale,i=e.lineHeight,r=e.fontColor,n=e.rect,a=e.navBar,s=e.fontSize,h=e.family,l=e.pageTitleFontSize,c=e.fontWeight,d=void 0===c?"normal":c,v=e.bgColor,f=e.shadowColor,g=e.bottomBar,u=e.listenBgColor,m=e.coverConfig,C=e.windowWidth,w=e.windowHeight,p=e.dpr,x=e.themeConfig,y=this.ctx;this.fontSize=s||this.fontSize,this.fontWeight=d||this.fontWeight||"normal",this.pageTitleFontSize=l||this.pageTitleFontSize,this.fontColor=r||y.fillStyle||"#fff",this.fontFamilay=h||this.fontFamilay||"arial",y.fillStyle=r||y.fillStyle||"#fff",y.font="normal ".concat(d," ").concat(this.fontSize,"px ").concat(this.fontFamilay),this.scale=o||this.scale,this.lineHeight=i||this.lineHeight,this.bgColor=v||this.bgColor,this.shadowColor=f||this.shadowColor,this.rect=n||this.rect,a&&(this.navBar=a),this.bottomBar=g||this.bottomBar||{},this.listenBgColor=u||this.listenBgColor,m&&(this.coverConfig=m),this.windowWidth=C||this.windowWidth,this.windowHeight=w||this.windowHeight,this.dpr=p||this.dpr,x&&this.currentTextArt&&"function"==typeof this.currentTextArt.updateRecommendPageSetting&&this.currentTextArt.updateRecommendPageSetting(x)}},{key:"temporaryChange",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.settingBeforeTemporaryChange={fontSize:this.fontSize,fontColor:this.fontColor,family:this.fontFamilay,scale:this.scale,lineHeight:this.lineHeight,rect:this.rect,navBar:this.navBar,pageTitleFontSize:this.pageTitleFontSize};var e=t||{},o=e.fontSize,i=t||{},r=i.fontWeight,n=void 0===r?"normal":r,a=i.lineHeight,s=i.pageTitleFontSize;o=o||this.fontSize,this.ctx.font="normal ".concat(n," ").concat(o,"px ").concat(this.fontFamilay),this.splitArtInstance.updateSetting({fontSize:o,lineHeight:a||this.lineHeight,pageTitleFontSize:s||this.pageTitleFontSize})}},{key:"restoreAfterTemporaryChange",value:function(){this.updateSetting(this.settingBeforeTemporaryChange),this.splitArtInstance.updateSetting(this.settingBeforeTemporaryChange)}},{key:"initCanvas",value:function(){var t=this.ctx;t.save(),t.moveTo(0,0),t.lineTo(0,this.height),t.lineTo(this.width,this.height),t.lineTo(this.width,0),t.lineTo(0,0),t.clip(),t.restore()}},{key:"drawArt",value:function(t){this.currentTextArt=t,this.drawCurrentPage()}},{key:"drawCurrentPage",value:function(){var t=this.currentTextArt;if(t){var e=t.getCurrentPage();e&&this.drawPage(e)}}},{key:"drawPage",value:function(t,e){var o=arguments.length>2&&void 0!==arguments[2]&&arguments[2];this.coverEvent=[],e||(e=0);var i=this.ctx;if(i.save(),i.translate(e,0),this.clearDisk(),o&&this.drawShadow(),t.pageType===a.coverPage)this.drawCoverPage(t);else if(t.pageType===a.recommendPage||t.pageType===a.pageEndPage){this.drawNavBar(t);var r=this.navBar||{},n=r.bottomY,s=void 0===n?0:n;t.drawRecommendPage({canvas:this.canvas,ctx:this.ctx,originX:0,originY:s,windowWidth:this.windowWidth,windowHeight:this.windowHeight,scale:this.scale,preloadImages:this.preloadImages});var h=t||{},l=h.recommendContent,c=l||{},d=c.nextChapterExist;d&&this.drawBottomBar(t)}else t.pageType===a.textPage&&(this.drawNavBar(t),this.drawBoxes(t),this.drawBottomBar(t));i.restore()}},{key:"drawShadow",value:function(){var t=this.ctx;t.save(),t.fillStyle=this.bgColor,t.shadowColor=this.shadowColor,t.shadowBlur=30,t.shadowOffsetX=40,t.fillRect(0,0,this.width,this.height),t.restore()}},{key:"drawCoverPage",value:function(t){var e,o,i=this,r=t.getCoverContent();e=r,o=this.coverConfig,["title.fontColor","titleMore.fontColor","author.fontColor","basic.score.num.fontColor","basic.score.fen.fontColor","basic.score.name.fontColor","basic.score.nameRectInfo.lineColor","basic.heat.num.fontColor","basic.heat.fen.fontColor","basic.heat.name.fontColor","basic.wordCount.num.fontColor","basic.wordCount.fen.fontColor","basic.wordCount.name.fontColor","thinLine.lineColor","intro.fontColor","introContent.fontColor","introContent.introductionMore.fontColor","introContent.introductionMore.rectInfo.lineColor","warnInform.fontColor","swipeGuide.fontColor","swipeGuide.rectInfos.0.lineColor","swipeGuide.rectInfos.1.lineColor","thinRect.lineColor"].forEach((function(t){for(var i,r=t.split("."),n=o,a=e,s=0;s<r.length&&(void 0===n[i=r[s]]||void 0!==a[i]);s+=1){if(void 0===n[i])return;s<r.length-1&&(n=n[i],a=a[i])}a[i]=n[i]}));var n=r||{},a=n.coverImg,s=n.title,h=n.titleMore,l=n.author,c=n.basic,d=n.intro,v=n.introContent,f=n.warnInform,g=n.thinRect,u=n.swipeGuide,m=n.bookComment;this.drawCoverImg(a),this.drawCoverCommon(s),this.drawCoverCommon(h),this.drawCoverCommon(l),this.drawBaiscInfo(c),this.drawCoverCommon(d),this.drawCoverCommon(f),this.drawCoverImg(f.imgInfo),this.drawIntroContent(v),m&&this.drawCoverComment({canvas:this.canvas,ctx:this.ctx,originX:0,originY:v.top-10,windowWidth:this.windowWidth,windowHeight:this.windowHeight,scale:this.scale,bookComment:m,themeConfig:this.currentTextArt.themeConfig}),this.drawThinRect(g),this.drawCoverCommon(u),u.rectInfos&&u.rectInfos.forEach((function(t){i.drawCornerIcon(t)}))}},{key:"drawCoverImg",value:function(t){var e=this.ctx;e.save();var o=t||{},i=o.imgUrl,r=o.left,n=o.top,a=o.width,s=o.height,h=o.radius;h&&(e.beginPath(),e.moveTo(r+h,n),e.lineTo(r+a-h,n),e.quadraticCurveTo(r+a,n,r+a,n+h),e.lineTo(r+a,n+s-h),e.quadraticCurveTo(r+a,n+s,r+a-h,n+s),e.lineTo(r+h,n+s),e.quadraticCurveTo(r,n+s,r,n+s-h),e.lineTo(r,n+h),e.quadraticCurveTo(r,n,r+h,n),e.closePath(),e.clip()),i&&e.drawImage(i,r,n,a,s),e.restore()}},{key:"drawCoverCommon",value:function(t){var e=t||{},o=e.left,i=e.top,r=e.text,n=void 0===r?"":r,a=e.fontSize,s=e.fontColor,h=e.fontWeight,l=e.textAlign,c=void 0===l?"center":l,d=e.onTap,v=this.ctx;if(v.save(),this.drawText(n,o,i,a,s,h,c),v.restore(),d){var f=o;"center"===c&&(f=o-a*n.length/2),this.coverEvent.push({x:f,y:i-1.1*a,width:a*n.length,height:1.2*a,callback:d})}}},{key:"drawCoverComment",value:function(t){var e=t||{},o=e.windowWidth,i=e.scale,r=e.bookComment,n=e.themeConfig;this.renderArgs=t;var a=h({canvas:this.canvas,bookComment:r,themeConfig:n}),l=this.canvas&&this.canvas.getContext("2d"),d=s(a);this.rootNode=d,d.initWidthAndHeight(l),d.initPosition(),d.initScale(o,i),this.rootNode.renderToCanvas(t),this.coverCommentReported||(this.coverCommentReported=!0,c(r))}},{key:"drawBaiscInfo",value:function(t){var e=t.score,o=t.heat,i=t.wordCount,r=e||{},n=r.num,a=r.fen,s=r.name,h=r.nameRectInfo,l=o||{},c=l.num,d=l.fen,v=l.name,f=i||{},g=f.num,u=f.fen,m=f.name;this.drawCoverCommon(n),this.drawCoverCommon(a),this.drawCoverCommon(s),this.drawCoverCommon(c),this.drawCoverCommon(d),this.drawCoverCommon(v),this.drawCoverCommon(g),this.drawCoverCommon(u),this.drawCoverCommon(m),h&&this.drawCornerIcon(h)}},{key:"drawLine",value:function(t){var e=this.ctx;e.save();var o=t.lineColor,i=t.points,r=void 0===i?[]:i,n=t.needClose,a=void 0===n||n,s=t.lineWidth,h=void 0===s?1:s;e.beginPath();for(var l=0;l<r.length;l+=1){var c=r[l]||{},d=c.x,v=c.y;0===l?e.moveTo(d,v):l===r.length-1?(e.lineTo(d,v),a&&e.closePath(),e.lineWidth=h||1,e.strokeStyle=o,e.stroke()):e.lineTo(d,v)}e.restore()}},{key:"drawIntroContent",value:function(e){var o=this,i=e||{},r=i.textPage,a=i.fontSize,s=i.fontColor,h=i.fontWeight,l=i.introductionMore,c=this.ctx;c.save(),c.font="normal ".concat(h," ").concat(a,"px ").concat(this.fontFamilay);for(var d=r&&"function"==typeof r.getTextLines?r.getTextLines():[],v=function(e){var i=d[e],r=(i||{}).children,v=(i||{}).y;if((r=Array.isArray(r)?r:[]).forEach((function(t){if(t instanceof n){var e=t||{},i=e.text,r=e.x;o.drawText(i,r,v,a,s,h)}})),l&&l.show&&e===d.length-1){var f=l.introGradientBgColor,g=l.introductionMoreLeft,u=l.introductionWidth,m=l.onTap,C=l.fontColor,w=l.rectInfo;c.save();var p=c.createLinearGradient(0,0,u,0);p.addColorStop(0,f||"rgba(255,255,255,0)"),p.addColorStop(.3,o.bgColor),p.addColorStop(1,o.bgColor),c.fillStyle=p,c.fillRect(g,v-1.1*a,u,1.2*a),c.restore(),o.drawText("展开",g+u/2,v,a,C,h,"center"),w&&o.drawCornerIcon(t(t({},w),{},{top:v-a+w.top})),m&&o.coverEvent.push({x:g,y:v-2*a,width:u,height:3*a,callback:m})}},f=0;f<d.length;f+=1)v(f);c.restore()}},{key:"drawThinRect",value:function(e){for(var o=e||{},i=o.rects,r=void 0===i?[]:i,n=o.lineColor,a=0;a<r.length;a+=1)this.drawLine(t(t({},r[a]),{},{lineColor:n}))}},{key:"drawNavBar",value:function(){var t=this.ctx;if(this.navBar){var e=this.navBar,o=e.x,i=e.y,r=e.width,n=e.height,a=e.theme;t.save();var s="black"===a?this.preloadImages.backButtonDark:this.preloadImages.backButtonLight;s.hasLoaded&&t.drawImage(s.element,o,i,r,n),t.restore()}}},{key:"drawBoxes",value:function(t){var e=this.ctx;e.save(),e.font="normal ".concat(this.fontWeight," ").concat(this.fontSize,"px ").concat(this.fontFamilay);for(var o=t.getTextLines(),i=0;i<o.length;i+=1){var r=o[i];this.drawBox(r)}e.restore()}},{key:"drawBox",value:function(t){var e=this,o=(t||{}).children;(o=Array.isArray(o)?o:[]).forEach((function(o){o instanceof r?e.drawBox(o):o instanceof n&&e.drawNovelText(o,t)}))}},{key:"drawNovelText",value:function(t,e){var o=e||{},i=o.y,r=o.isTitleLine,n=o.fontSize,a=t.getAllVal()||{},s=a.text,h=a.x,l=a.charWidth,c=a.left,d=a.right,v=a.needBgColor,f=a.highlightWidth;if(v){var g=this.ctx;g.save(),g.fillStyle=this.listenBgColor,g.fillRect(h,i-1.28*n,f,1.4*n),g.restore()}var u=h+(l+c+d)/2;r?this.drawText(s,u,i,this.pageTitleFontSize,this.fontColor,"bold","center"):this.drawText(s,u,i,void 0,void 0,void 0,"center")}},{key:"drawBottomBar",value:function(t){var e=this.bottomBar||{},o=e.top,i=e.left,r=e.right,n=e.fontSize,a=e.color,s=t.title,h=t.progress;this.drawText(s,i,o,n,a),"string"==typeof h&&h.length>0&&this.drawText(h,this.width-r,o,n,a,"normal","right")}},{key:"clearDisk",value:function(){var t=this.ctx;t.save(),t.fillStyle="rgba(255,255,255,0)",t.clearRect(0,0,this.width,this.height),t.restore()}},{key:"drawText",value:function(t,e,o,i,r){var n=arguments.length>5&&void 0!==arguments[5]?arguments[5]:"normal",a=arguments.length>6&&void 0!==arguments[6]?arguments[6]:"left",s=this.ctx;s.textAlign=a,i&&r?(s.save(),s.fillStyle=r,s.font="normal ".concat(n," ").concat(i,"px ").concat(this.fontFamilay),s.fillText(t,e,o),s.restore()):(s.fillStyle=this.fontColor,s.font="normal ".concat(n," ").concat(this.fontSize,"px ").concat(this.fontFamilay),s.fillText(t,e,o))}},{key:"drawCornerIcon",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.top,o=t.left,i=t.width,r=t.height,n=t.lineColor,a=t.type,s=void 0===a?"right":a,h=t.lineWidth,l=void 0===h?1:h,c=[];switch(s){case"right":c.push({x:o,y:e}),c.push({x:o+i,y:e+r/2}),c.push({x:o,y:e+r});break;case"left":c.push({x:o+i,y:e}),c.push({x:o,y:e+r/2}),c.push({x:o+i,y:e+r});break;case"top":c.push({x:o,y:e+r}),c.push({x:o+i/2,y:e}),c.push({x:o+i,y:e+r});break;case"bottom":c.push({x:o,y:e}),c.push({x:o+i/2,y:e+r}),c.push({x:o+i,y:e})}c.length>0&&this.drawLine({lineColor:n,points:c,lineWidth:l,needClose:!1})}},{key:"getCurrentTextPage",value:function(){return this.currentTextArt?"function"!=typeof this.currentTextArt.getCurrentPage?{}:this.currentTextArt.getCurrentPage():{}}},{key:"triggerCoverEvent",value:function(t){var e=t||{},o=e.x,i=e.y;if(void 0===o||void 0===i)return!1;var r=this.coverEvent.find((function(t){return o>t.x&&o<t.x+t.width&&i>t.y&&i<t.y+t.height}));return r&&"function"==typeof r.callback?(r.callback(),!0):(this.rootNode&&d({x:o,y:i,ctx:this}),!1)}}]),l}();module.exports=u; 
 			}); 
		define("pages/reader/utils/classes/NovelPage.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../../@babel/runtime/helpers/typeof"),t=require("../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../@babel/runtime/helpers/createClass"),n=require("../someUtil/readerConstants.js").PAGE_TYPE,a=function(){function a(e){t(this,a),this.pageType=e.pageType||"",this.title="",this.artIndex=e.artIndex||0,this.pageIndex=0,this.wordCount=0,this.wordStartIndex=0,this.wordEndIndex=0,this.progress=""}return r(a,[{key:"setArtPage",value:function(e){this.artIndex=e}},{key:"setPageIndex",value:function(e){this.pageIndex=e}},{key:"getPageIndex",value:function(){return this.pageIndex}},{key:"setTitle",value:function(e){this.title=e}},{key:"getTitle",value:function(){return this.title}},{key:"addWordCount",value:function(e){"number"==typeof e&&(this.wordCount+=e)}},{key:"getWordCount",value:function(){return this.wordCount}},{key:"updateProgess",value:function(t){if(this.pageType!==n.textPage)return{};if("object"!==e(t))return{errMsg:"progressInfo not object"};var r=t.chapStart,a=t.chapGap,i=t.pageLength;if("number"!=typeof r||"number"!=typeof a||"number"!=typeof i||i<=0)return{errMsg:"invalid number :".concat(r,"_").concat(a,"_").concat(i)};var u=r+(this.pageIndex+1)*a/i;if("number"==typeof u&&u>0){var s=Math.round(1e4*u);return 1e4===s&&this.pageIndex<i-1&&(s=9999),this.progress="".concat((s/100).toFixed(2),"%"),{}}return{errMsg:"invalid pageProgress :".concat(u)}}},{key:"getWhiteScreenCheckArea",value:function(){return null}}]),a}();module.exports=a; 
 			}); 
		define("pages/reader/utils/classes/NovelText.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../../@babel/runtime/helpers/objectDestructuringEmpty"),t=require("../../../../@babel/runtime/helpers/extends"),i=require("../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../@babel/runtime/helpers/createClass"),h=function(){function h(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.text,r=e.x,s=e.y,l=e.charWidth,u=e.left,n=void 0===u?0:u,a=e.right,o=void 0===a?0:a,c=e.highlightWidth,d=void 0===c?0:c;i(this,h),this.text=t,this.x=r,this.y=s,this.charWidth=l,this.left=n,this.right=o,this.highlightWidth=d,this.needBgColor=!1,this.textDecoration=""}return r(h,[{key:"setValByKey",value:function(e,t){this[e]=t}},{key:"getValByKey",value:function(e){return this[e]}},{key:"getAllVal",value:function(){return t({},(e(this),this))}}]),h}();module.exports=h; 
 			}); 
		define("pages/reader/utils/classes/OverlapCanvasUtil.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../@babel/runtime/helpers/createClass"),r=require("../../../../@babel/runtime/helpers/inherits"),a=require("../../../../@babel/runtime/helpers/createSuper"),i=require("./NovelCanvasUtil.js"),n=require("../someUtil/readerConstants.js").HAND_MOVE,s=function(s){r(h,i);var u=a(h);function h(t,r){var a;return e(this,h),(a=u.call(this,t,r)).turnLock=!1,a.startTime=Date.now(),a.moveStep=parseInt(a.width/8,10),a}return t(h,[{key:"drawNextPage",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:n;if(!this.turnLock){var r=this.currentTextArt.getCurrentPage(),a=this.currentTextArt.getNextPage();return a?this.startNormalTurnPage(r,a,!0,e,t):void 0}}},{key:"drawPrePage",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:n;if(!this.turnLock){var r=this.currentTextArt.getCurrentPage(),a=this.currentTextArt.getPrePage();return a?this.startNormalTurnPage(a,r,!1,e,t):void 0}}},{key:"startNormalTurnPage",value:function(e,t,r,a){var i=arguments.length>4&&void 0!==arguments[4]?arguments[4]:n;if(!this.turnLock){if(this.turnLock=!0,r){var s=a||0;return this.startTime=Date.now(),this.turnNextPage(e,t,s,i)}var u=a||-this.width;return this.startTime=Date.now(),this.turnPrePage(e,t,u,i)}}},{key:"turnNextPage",value:function(e,t,r){var a=this,i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:n;return this.drawPage(t),r<-this.width?(this.currentTextArt.movePage(1,i),this.turnLock=!1,{costTime:Date.now()-this.startTime}):(this.drawPage(e,r,!0),new Promise((function(n){a.canvas.requestAnimationFrame((function(){n(a.turnNextPage(e,t,r-a.moveStep,i))}))})))}},{key:"turnPrePage",value:function(e,t,r){var a=this,i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:n;return this.drawPage(t),r>0?(this.drawPage(e),this.currentTextArt.movePage(-1,i),this.turnLock=!1,{costTime:Date.now()-this.startTime}):(this.drawPage(e,r,!0),new Promise((function(n){a.canvas.requestAnimationFrame((function(){n(a.turnPrePage(e,t,r+a.moveStep,i))}))})))}},{key:"dragNextPage",value:function(e){var t=this.currentTextArt.getCurrentPage(),r=this.currentTextArt.getNextPage();r&&(this.drawPage(r),this.drawPage(t,e,!0))}},{key:"dragPrePage",value:function(e){var t=this.currentTextArt.getCurrentPage(),r=this.currentTextArt.getPrePage();r&&(this.drawPage(t),this.drawPage(r,e,!0))}}]),h}();module.exports=s; 
 			}); 
		define("pages/reader/utils/classes/RecommendPage.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict"; 
 			}); 
		define("pages/reader/utils/classes/TextArt.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../@babel/runtime/helpers/createClass"),n=function(){function n(t,r,i){e(this,n),this.textPages=[],this.artIndex=t,this.title=r,this.currentPageIndex=0,this.isCover=!!i}return t(n,[{key:"setArtIndex",value:function(e){this.artIndex=e,(this.textPages||[]).forEach((function(t){t.setArtPage(e)}))}},{key:"getArtIndex",value:function(){return this.artIndex}},{key:"getArtTitle",value:function(){return this.title}},{key:"setArtTitle",value:function(e){this.title=e}},{key:"size",value:function(){return this.textPages.length}},{key:"getPageList",value:function(){return this.textPages}},{key:"addTextPage",value:function(e){e.setPageIndex(this.textPages.length),e.setTitle(this.title),this.textPages.push(e)}},{key:"setCurrentPageIndex",value:function(e){this.currentPageIndex=e}},{key:"getCurrentPage",value:function(){return this.getTextPage(this.currentPageIndex)}},{key:"getNextPage",value:function(){var e=this.currentPageIndex+1;return e>=this.textPages.length?null:this.getTextPage(e)}},{key:"getPrePage",value:function(){var e=this.currentPageIndex-1;return e<0?null:this.getTextPage(e)}},{key:"movePage",value:function(e){this.currentPageIndex+=e,this.currentPageIndex<0&&(this.currentPageIndex=0),this.currentPageIndex>=this.textPages.length&&(this.currentPageIndex=this.textPages.length-1)}},{key:"getTextPage",value:function(e){return e<0&&(e=0),e>=this.textPages.length&&(e=this.textPages.length-1),this.textPages[e]}},{key:"isLastPage",value:function(){return this.currentPageIndex===this.textPages.length-1}},{key:"isFirstPage",value:function(){return 0===this.currentPageIndex}}]),n}();module.exports=n; 
 			}); 
		define("pages/reader/utils/classes/TextPage.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../@babel/runtime/helpers/createClass"),n=require("../../../../@babel/runtime/helpers/inherits"),r=require("../../../../@babel/runtime/helpers/createSuper"),i=require("./NovelPage.js"),o=require("./NovelBox.js"),a=require("./NovelText.js"),s=require("../someUtil/readerConstants.js").PAGE_TYPE,u=require("../../../../utils/string.js").isSpaceStr,l=function(l){n(d,i);var h=r(d);function d(t){var n;return e(this,d),(n=h.call(this,t)).textLines=[],n.title="",n.pageType=s.textPage,n.artIndex=t.artIndex||0,n.pageIndex=0,n.coverContent=null,n.isCoverPage=!1,n.bottomLineY=t.startY||0,n.maxBottomLineY=0,n.wordCount=0,n.wordStartIndex=0,n.wordEndIndex=0,n.progress="",n}return t(d,[{key:"addTextLine",value:function(e){var t=e.setLine(this.bottomLineY);this.textLines.push(e);var n=this.addWordCount(e).wordCount;e.setPageWordOffset({offsetStart:this.wordCount,offsetEnd:this.wordCount+n-1}),this.wordCount+=n,this.bottomLineY=t}},{key:"addWordCount",value:function(e){var t=this,n=(e||{}).children;n=Array.isArray(n)?n:[];var r=0;return n.forEach((function(e){if(e instanceof o){var n=t.addWordCount(e).wordCount;r+=n}else if(e instanceof a){var i="string"==typeof e.text?e.text.length:0;r+=i}})),{wordCount:r}}},{key:"addCoverContent",value:function(e){this.coverContent=e,this.isCoverPage=!0}},{key:"getCoverContent",value:function(){return this.coverContent}},{key:"getTextLines",value:function(){return this.textLines}},{key:"getTextLine",value:function(e){return e<0&&(e=0),e>=this.textLines.length&&(e=this.textLines.length-1),this.textLines[e]}},{key:"getMaxBottomLineY",value:function(){return this.maxBottomLineY}},{key:"setMaxBottomLineY",value:function(e){this.maxBottomLineY=e}},{key:"getRandomValidLine",value:function(e){if(e&&e.length){var t=e.filter((function(e){return e.children&&e.children.length>0&&e.children.some((function(e){return e.text&&!u(e.text)}))})),n=Math.floor(t.length*Math.random());return t.length>0?t[n]:void 0}}},{key:"getWhiteScreenCheckArea",value:function(){var e=this.getTextLines(),t=this.getRandomValidLine(e)||{},n=t.children,r=t.y,i=t.fontSize;if(!n)throw new Error("小说阅读页面未找到文字数据");var o=n.filter((function(e){return e.text&&!u(e.text)})),a=o[Math.floor(o.length*Math.random())],s=a.getAllVal(),l=s.charWidth,h=s.left,d=s.right,c=s.text;return{x:a.x,y:r-1.1*i,width:l+h+d,height:1.1*i,content:c,pageType:"小说阅读页"}}}]),d}();module.exports=l; 
 			}); 
		define("pages/reader/utils/novelCanvas.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault")(require("../../../@babel/runtime/regenerator")),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../@babel/runtime/helpers/createClass"),n=require("./classes/OverlapCanvasUtil.js"),i=require("./classes/MoveCanvasUtil.js"),s=require("./classes/ArtProvider.js"),u=require("../../../utils/object.js").safeGet,c=require("../../../utils/constants.js").channel,o=require("./someUtil/readerConstants.js").PAGE_TYPE,l=function(){function l(e){r(this,l),this.canvas=null,this.options=Object.assign({width:375,height:600,bgUrl:null,scale:1,lineHeight:20,currentChapterIndex:0,currentPageIndex:0,rect:{}},e||{});var t=e.canvas;this.canvas=t,this.artProvider=null,this.canvasUtil=null}var h,p,v,d,f,g,m,k,y,P;return a(l,[{key:"init",value:(P=t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return this.initCanvas(),e.abrupt("return",this.initArtProvider());case 2:case"end":return e.stop()}}),t,this)}))),function(){return P.apply(this,arguments)})},{key:"initCanvas",value:function(){1===this.options.turnType||(2===this.options.turnType?this.canvasUtil=new n(this.canvas,this.options):3===this.options.turnType&&(this.canvasUtil=new i(this.canvas,this.options)))}},{key:"initArtProvider",value:(y=t(e.default.mark((function t(){var r,a,n,i,u,c,o,l,h,p,v,d,f,g=this;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=this.options,a=r.scale,n=r.canvas,i=r.themeConfig,u=r.currentPageIndex,c=r.wordReadProcess,o=r.currentChapterId,l=r.currentChapterIndex,h=r.onPageTurn,p=r.pullChapterData,v=r.afterSplitChapterHook,d=r.getPageProgressInfo,f=r.pullRecommendPageData,e.prev=1,this.artProvider=new s({scale:a,canvas:n,themeConfig:i,wordReadProcess:c,initPageIndex:u,initChapterIndex:l,initChapterId:o,splitArtInstance:this.canvasUtil.splitArtInstance,readyToDraw:function(){g.canvasUtil.drawArt(g.artProvider)},onPageTurn:h,pullChapterData:p,afterSplitChapterHook:v,getPageProgressInfo:d,pullRecommendPageData:f}),e.next=5,this.artProvider.initTextArt();case 5:return e.abrupt("return",e.sent);case 8:return e.prev=8,e.t0=e.catch(1),e.abrupt("return",{});case 11:case"end":return e.stop()}}),t,this,[[1,8]])}))),function(){return y.apply(this,arguments)})},{key:"loadSettingImg",value:(k=t(e.default.mark((function t(r){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",this.canvasUtil.splitArtInstance.loadImage(r).catch((function(){return""})));case 1:case"end":return e.stop()}}),t,this)}))),function(e){return k.apply(this,arguments)})},{key:"replaceSettingImg",value:(m=t(e.default.mark((function t(r,a,n){var i,s,c,o=arguments;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=o.length>3&&void 0!==o[3]?o[3]:"imgUrl",s=u(a,n),c=u(r,n),!(s&&s[i]&&c&&c[i])){e.next=7;break}return e.next=6,this.loadSettingImg(s[i]);case 6:c[i]=e.sent;case 7:case"end":return e.stop()}}),t,this)}))),function(e,t,r){return m.apply(this,arguments)})},{key:"preloadSettingImg",value:(g=t(e.default.mark((function t(r){var a,n=arguments;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.length>1&&void 0!==n[1]?n[1]:{},e.next=3,Promise.all([this.replaceSettingImg(r,a,"warnInform.imgInfo")]);case 3:case"end":return e.stop()}}),t,this)}))),function(e){return g.apply(this,arguments)})},{key:"updateCoverThemeImage",value:(f=t(e.default.mark((function t(r){var a,n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((a=this.artProvider.getCurrentPage()).pageType!==o.coverPage){e.next=11;break}return e.prev=2,n=a.getCoverContent(),e.next=6,this.preloadSettingImg(n,r);case 6:a.addCoverContent(n),e.next=11;break;case 9:e.prev=9,e.t0=e.catch(2);case 11:case"end":return e.stop()}}),t,this,[[2,9]])}))),function(e){return f.apply(this,arguments)})},{key:"updateCanvas",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.canvasUtil.updateSetting(e)}},{key:"updateCanvasAndRepaint",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.canvasUtil.updateSetting(e),this.canvasUtil.drawArt(this.artProvider)}},{key:"repaintCanvas",value:function(){this.canvasUtil.drawArt(this.artProvider)}},{key:"updateArtProvider",value:(d=t(e.default.mark((function t(){var r,a,n,i,s=arguments;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=s.length>0&&void 0!==s[0]?s[0]:{},a=r.artIndex,n=r.artPage,i=r.setting,e.abrupt("return",this.artProvider.updateArt({artIndex:a,artPage:n,setting:i}));case 2:case"end":return e.stop()}}),t,this)}))),function(){return d.apply(this,arguments)})},{key:"updateArtCurrentPage",value:(v=t(e.default.mark((function t(){var r,a=arguments;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=a.length>0&&void 0!==a[0]?a[0]:{},e.abrupt("return",this.artProvider.changePageByWordIndex(r));case 2:case"end":return e.stop()}}),t,this)}))),function(){return v.apply(this,arguments)})},{key:"updateArtPageForListen",value:(p=t(e.default.mark((function t(){var r,a=arguments;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=a.length>0&&void 0!==a[0]?a[0]:{},e.abrupt("return",this.artProvider.updateArtPageForListen(r));case 2:case"end":return e.stop()}}),t,this)}))),function(){return p.apply(this,arguments)})},{key:"triggerCoverEvent",value:function(e){return!!this.canvasUtil.triggerCoverEvent&&this.canvasUtil.triggerCoverEvent(e)}},{key:"isWhiteScreen",value:function(e){for(var t=[],r=0;r<e.length-3;r+=4){var a=e.slice(r,r+4);t.push(a.join(","))}return t.length>0&&t.every((function(e){return t[0]===e}))}},{key:"checkWhiteScreenByImageData",value:function(e,t){return!e||!e.data||e.data.length<=0?null:this.isWhiteScreen(e.data)?{text:"检测到小说白屏告警，检测内容: ".concat(t.content||"-"),area:t}:null}},{key:"getTextArea",value:function(){var e,t=null===(e=this.canvasUtil)||void 0===e?void 0:e.getCurrentTextPage();return t&&t.getWhiteScreenCheckArea?t.getWhiteScreenCheckArea():null}},{key:"getImageData",value:function(e){var t=this,r=e.x,a=e.y,n=e.width,i=e.height;return new Promise((function(e){var s,u=null===(s=t.canvasUtil)||void 0===s?void 0:s.ctx;if(u&&u.getImageDataAsync)u.getImageDataAsync({data:[r,a,n,i],success:function(t){e(t)},falied:function(){e({data:[]})}});else if(u&&"wx"===c){var o=u.getImageData(r,a,n,i);e(o)}else e([])}))}},{key:"checkWhiteScreen",value:(h=t(e.default.mark((function t(){var r,a,n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,r=this.getTextArea()){e.next=4;break}return e.abrupt("return",null);case 4:return this.isCheckingWhiteScreen=!0,e.next=7,this.getImageData(r);case 7:return a=e.sent,n=this.checkWhiteScreenByImageData(a,r),this.isCheckingWhiteScreen=!1,e.abrupt("return",n);case 13:return e.prev=13,e.t0=e.catch(0),e.abrupt("return",{text:e.t0.message||"未知原因错误"});case 16:case"end":return e.stop()}}),t,this,[[0,13]])}))),function(){return h.apply(this,arguments)})}]),l}();module.exports=l; 
 			}); 
		define("pages/reader/utils/novelShareCanvas.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../../@babel/runtime/helpers/classCallCheck"),e=require("../../../@babel/runtime/helpers/createClass"),o=require("../../../utils/util.js").getSystemInfoSync,n=function(){function n(e){t(this,n);var i=e.scale,x=e.canvas,a=e.ctx,r=e.comp;this.scale=i,this.canvas=x,this.ctx=a,this.comp=r;var c=o().windowWidth;this.deviceWidth=c,this.fontFamilay="Arial"}return e(n,[{key:"toPx",value:function(t){return parseInt(t*this.deviceWidth/750,10)}},{key:"toRPX",value:function(t){return parseInt(750*t/this.deviceWidth,10)}},{key:"getTextWidth",value:function(t){var e=t.index,o=t.value,n=t.wordCount,i=t.leftDistance;this.ctx.font="bold 14px Arial";var x="number"==typeof o?"".concat(o):o,a=this.ctx.measureText(x).width,r=this.toRPX(a);this.ctx.font="9px Arial";var c=146.5*e+(146.5-(r+this.toRPX(this.ctx.measureText("万").width*n)+2))/2;return i?c+r+i:c}},{key:"getCanvasContent",value:function(t){var e=t.coverImageUrl,o=t.bookName,n=t.authorName,i=t.bookStatusText,x=t.score,a=t.heat,r=t.totalWordCount;return[{type:"text",x:26,y:82,color:"rgba(0,0,0,0.9)",text:o.length>6?"".concat(o.slice(0,6),"..."):o,fontWeight:"bold",fontSize:16},{type:"text",x:26,y:138,color:"rgba(0,0,0,0.7)",text:n.length>9?"".concat(n.slice(0,9),"..."):n,fontWeight:"normal",fontSize:12},{type:"image",url:e,x:280,y:46,width:120,height:160,radius:8},{type:"text",x:this.getTextWidth({index:0,value:x,wordCount:1}),y:252,color:"rgba(0,0,0,0.9)",text:x,fontWeight:"bold",fontSize:14},{type:"text",x:this.getTextWidth({index:0,value:x,wordCount:1,leftDistance:2}),y:260,color:"rgba(0,0,0,0.9)",text:"分",fontWeight:"normal",fontSize:9},{type:"text",x:this.getTextWidth({index:1,value:a,wordCount:1}),y:252,color:"rgba(0,0,0,0.9)",text:a,fontWeight:"bold",fontSize:14},{type:"text",x:this.getTextWidth({index:1,value:a,wordCount:1,leftDistance:2}),y:260,color:"rgba(0,0,0,0.9)",text:"万",fontWeight:"normal",fontSize:9},{type:"text",x:this.getTextWidth({index:2,value:r,wordCount:2}),y:252,color:"rgba(0,0,0,0.9)",text:r,fontWeight:"bold",fontSize:14},{type:"text",x:this.getTextWidth({index:2,value:r,wordCount:2,leftDistance:2}),y:260,color:"rgba(0,0,0,0.9)",text:"万字",fontWeight:"normal",fontSize:9},{type:"text",x:73,y:292,color:"rgba(0,0,0,0.5)",text:"主编评分",fontWeight:"normal",fontSize:9,textAlign:"center"},{type:"text",x:219.5,y:292,color:"rgba(0,0,0,0.5)",text:"热度",fontWeight:"normal",fontSize:9,textAlign:"center"},{type:"text",x:366,y:292,color:"rgba(0,0,0,0.5)",text:i,fontWeight:"normal",fontSize:9,textAlign:"center"}]}},{key:"getShareImageUrl",value:function(t){var e=this,o=this.getCanvasContent(t);return new Promise((function(t,n){e.draw(o).then((function(){var t=440*e.scale,o=352*e.scale;return e.saveTempFile({x:0,y:0,width:t,height:o,fileType:"jpg",quality:1})}),(function(t){n(t,"绘制内容失败")})).then((function(e){t(e)}),(function(t){n(t)}))}))}},{key:"drawText",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(o){t.ctx.save(),t.ctx.fillStyle=e.color||"#333",e.fontSize&&(t.ctx.font="normal ".concat(e.fontWeight," ").concat(e.fontSize,"px ").concat(t.fontFamilay)),e.textAlign&&(t.ctx.textAlign=e.textAlign),t.ctx.textBaseline="top",t.ctx.fillText(e.text||"",t.toPx(e.x||0),t.toPx(e.y||0)),t.ctx.restore(),o()}))}},{key:"loadImage",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return new Promise((function(o,n){var i=t.canvas.createImage();i.src=e,i.onload=function(){o(i)},i.onerror=function(t){n(t)}}))}},{key:"drawImage",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=e.x,n=e.y,i=e.radius,x=e.width,a=e.height,r=e.url;return new Promise((function(e,c){t.ctx.save(),t.loadImage(r).then((function(r){i&&(t.ctx.beginPath(),t.ctx.moveTo(t.toPx(o)+t.toPx(i),t.toPx(n)),t.ctx.lineTo(t.toPx(o)+t.toPx(x)-t.toPx(i),t.toPx(n)),t.ctx.quadraticCurveTo(t.toPx(o)+t.toPx(x),t.toPx(n),t.toPx(o)+t.toPx(x),t.toPx(n)+t.toPx(i)),t.ctx.lineTo(t.toPx(o)+t.toPx(x),t.toPx(n)+t.toPx(a)-t.toPx(i)),t.ctx.quadraticCurveTo(t.toPx(o)+t.toPx(x),t.toPx(n)+t.toPx(a),t.toPx(o)+t.toPx(x)-t.toPx(i),t.toPx(n)+t.toPx(a)),t.ctx.lineTo(t.toPx(o)+t.toPx(i),t.toPx(n)+t.toPx(a)),t.ctx.quadraticCurveTo(t.toPx(o),t.toPx(n)+t.toPx(a),t.toPx(o),t.toPx(n)+t.toPx(a)-t.toPx(i)),t.ctx.lineTo(t.toPx(o),t.toPx(n)+t.toPx(i)),t.ctx.quadraticCurveTo(t.toPx(o),t.toPx(n),t.toPx(o)+t.toPx(i),t.toPx(n)),t.ctx.closePath(),t.ctx.clip()),t.ctx.drawImage(r,t.toPx(o||0),t.toPx(n||0),t.toPx(x),t.toPx(a)),e()}),(function(t){c(t,"图片加载失败")})),t.ctx.restore()}))}},{key:"draw",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],o=e.map((function(e){switch(e.type){case"text":return t.drawText(e);case"image":return t.drawImage(e);default:return Promise.resolve()}}));return Promise.all(o)}},{key:"saveTempFile",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(o,n){wx.canvasToTempFilePath({x:t.toPx(e.x||0),y:t.toPx(e.y||0),width:t.toPx(e.width),height:t.toPx(e.height),fileType:e.fileType?e.fileType:"jpg",quality:e.quality?e.quality:1,canvas:t.canvas,success:function(t){o(t.tempFilePath)},fail:function(t){n(t)}},t.comp)}))}}]),n}();module.exports=n; 
 			}); 
		define("pages/reader/utils/someUtil/SplitArtUtil.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault"),e=require("../../../../@babel/runtime/helpers/toConsumableArray"),i=require("../../../../@babel/runtime/helpers/objectSpread2"),r=t(require("../../../../@babel/runtime/regenerator")),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../@babel/runtime/helpers/classCallCheck"),o=require("../../../../@babel/runtime/helpers/createClass"),s=require("../../../../utils/constants.js").RAPTOR_CUSTOM_POINT,h=require("../classes/TextArt.js"),u=require("../classes/TextPage.js"),l=require("../classes/CoverPage.js"),f=require("../classes/NovelBox.js"),g=require("../classes/NovelText.js"),p=require("./charUtil.js"),c=require("./readerErrorReport.js"),d=require("../../../../utils/string.js").introContentHandle,v=require("./readerConstants.js").PAGE_TYPE,m=require("./charConstants.js").CHAR_TYPE,x=new p,y="undefined"!=typeof mmp,T=function(){function t(e){a(this,t),this.init(e)}var p,T,C;return o(t,[{key:"init",value:function(t){this.width=t.width,this.height=t.height,this.scale=t.scale,this.fontSize=t.fontSize,this.lineHeight=t.lineHeight,this.rect=t.rect||this.rect,this.canvas=t.canvas,this.ctx=t.ctx,this.gapBetweenPara=t.gapBetweenPara||0,this.coverConfig=t.coverConfig,this.bottomBar=t.bottomBar,this.pageTitleFontSize=t.pageTitleFontSize,this.leftInLineHead=this.ctx.measureText("王王").width,this.splitType=t.splitType,this.temporaryChange=t.temporaryChange.bind(t),this.restoreAfterTemporaryChange=t.restoreAfterTemporaryChange.bind(t),this.validateParams()}},{key:"updateSetting",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.fontSize,i=t.lineHeight,r=t.pageTitleFontSize;this.fontSize=e||this.fontSize,this.lineHeight=i||this.lineHeight,this.pageTitleFontSize=r||this.pageTitleFontSize,this.coverConfig=t.coverConfig||this.coverConfig,this.bottomBar=t.bottomBar||this.bottomBar,this.leftInLineHead=this.ctx.measureText("王王").width}},{key:"validateParams",value:function(){var t=this.rect,e=this.width-t.left-t.right,i=Math.floor(e/this.fontSize);if("string"==typeof i||i<1){var r={renderAreaWidth:this.width,pageWidth:e,estimateNum:i,fontSize:this.fontSize};c.reportEveryTime(s.READER_WRONG_ESTIMATE_NUM,r),c.errorReport({sec_category:"免费小说-阅读器页-预估行尾索引计算异常",content:r})}(this.leftInLineHead<this.fontSize||this.leftInLineHead>3*this.fontSize)&&c.reportEveryTime(s.READER_WRONG_MEASURE_TEXT,{fontSize:this.fontSize,ratio:Math.floor(this.leftInLineHead/this.fontSize)})}},{key:"splitArt",value:(C=n(r.default.mark((function t(){var e,i,n,a,o,u,l,f,g,p,d=arguments;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e=d.length>0&&void 0!==d[0]?d[0]:{},i=d.length>1?d[1]:void 0,n=d.length>2?d[2]:void 0,a=e.title,o=e.paragraphs,u=e.wordCount,l=(a||{}).text,f=new h(i,l,n=-1===i||n),!n){t.next=12;break}return t.next=10,this.getCoverPage(f);case 10:t.next=16;break;case 12:this.splitPageByParagraph(f,o),g=this.width*this.height*50*50/(this.fontSize*this.fontSize*750*1334),p=Math.floor(u/f.size()/g),c.reportEveryTime(s.READER_VALID_ESTIMATE_WORD_IN_PAGE,{estimateWordInPage:p,pointValue:p});case 16:return t.abrupt("return",f);case 17:case"end":return t.stop()}}),t,this)}))),function(){return C.apply(this,arguments)})},{key:"replace",value:function(t){return t.replace(/\n\n/g,"\n")}},{key:"getCoverPage",value:(T=n(r.default.mark((function t(e){var i,n,a,o;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=this.rect,n=this.lineHeight,a=new l({startY:i.top+n,artIndex:e.artIndex}),t.next=5,this.getCoverCotent();case 5:o=t.sent,a.addCoverContent(o),e.addTextPage(a);case 8:case"end":return t.stop()}}),t,this)}))),function(t){return T.apply(this,arguments)})},{key:"getCoverCotent",value:(p=n(r.default.mark((function t(){var e,n,a,o,s,h,u,l,f,g,p,c,d,v,m,x,y,T,C,S,b,P,w,z,k,W,I,L,E,M,R,H,A,_,O,q,B;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,e=JSON.parse(JSON.stringify(this.coverConfig)),n=this.coverConfig,a=n.basic.score,o=n.introContent.introductionMore,s=n.warnInform,h=e.coverImg,u=void 0===h?{}:h,l=e.title,f=void 0===l?{}:l,g=e.titleMore,p=void 0===g?{}:g,c=e.author,d=void 0===c?{}:c,v=e.basic,m=v.score,x=v.heat,y=v.wordCount,T=e.thinLine,C=e.intro,S=e.introContent,b=e.warnInform,P=e.thinRect,w=e.swipeGuide,t.next=6,this.loadImage(u.imgUrl).catch((function(){return""}));case 6:return u.imgUrl=t.sent,f.text=this.getProperText(i({},f)),f.top=u.top+u.height+f.top,p.text=this.getProperText(i({},p)),p.top=u.top+u.height+p.top,d.text=this.getProperText(i({},d)),d.top=(p.text?p.top:f.top)+d.top,m.num.top=d.top+m.num.top,m.fen.top=d.top+m.fen.top,z=(this.getTextWidth(i({},m.num))+this.getTextWidth(i({},m.fen)))/2,m.num.left=m.name.left-z,m.fen.left=m.name.left+z,m.name.top+=d.top,m.name.onTap=a.name.onTap,m.num.onTap=a.num.onTap,m.nameRectInfo&&((k=m.nameRectInfo).top=m.name.top-m.name.fontSize+k.top,W=(m.name.left+k.left)/2,m.num.left=W-z,m.fen.left=W+z),x.num.top+=d.top,x.fen.top+=d.top,I=(this.getTextWidth(i({},x.num))+this.getTextWidth(i({},x.fen)))/2,x.num.left=x.name.left-I,x.fen.left=x.name.left+I,x.name.top+=d.top,y.num.top+=d.top,y.fen.top+=d.top,L=(this.getTextWidth(i({},y.num))+this.getTextWidth(i({},y.fen)))/2,y.num.left=y.name.left-L,y.fen.left=y.name.left+L,y.name.top+=d.top,T.top+=y.name.top,T.points=[{x:T.left,y:T.top},{x:T.right,y:T.top}],C.top+=T.top,S.textPage=this.getTextPageOfIntro(S,C.top),S.top=S.textPage.bottomLineY,S&&S.introductionMore&&S.introductionMore.show&&(S.introductionMore.onTap=o.onTap),b.top=C.top-3,E=b.imgInfo,t.next=44,this.loadImage(E.imgUrl).catch((function(){return""}));case 44:return E.imgUrl=t.sent,E.left=b.moveOffset,E.top=b.top-b.fontSize,b.onTap=s.onTap,M=P.left,R=P.top,H=P.bottom,A=P.width,_=P.changeDis,O=P.lineColor,H=S.top+H,P.rects=[{lineColor:O,points:[{x:M,y:R},{x:M+A,y:R},{x:M+A,y:H},{x:M,y:H}]},{lineColor:O,points:[{x:M+_,y:R-_},{x:M+A-_,y:R-_},{x:M+A-_,y:H+_},{x:M+_,y:H+_}]}],w&&(w.top+=H,q=w.rectInfos,(B=void 0===q?[]:q)&&B.length&&B.forEach((function(t){t.left=w.moveOffset+t.left,t.top=w.top-1.1*w.fontSize+t.top}))),t.abrupt("return",e);case 55:return t.prev=55,t.t0=t.catch(0),t.abrupt("return",{});case 58:case"end":return t.stop()}}),t,this,[[0,55]])}))),function(){return p.apply(this,arguments)})},{key:"getProperText",value:function(t){var e=this,i=t.fontSize,r=t.fontWeight,n=t.maxWidth,a=t.text;return this.temporaryChangeCtxForMeasure({fontSize:i,fontWeight:r},(function(){if(e.ctx.measureText(a).width>n){var t=e.ctx.measureText("王").width;return"".concat(a.substring(0,Math.floor(n/t)),"...")}return a}))}},{key:"getTextWidth",value:function(t){var e=this,i=t.fontSize,r=t.fontWeight,n=t.text;return this.temporaryChangeCtxForMeasure({fontSize:i,fontWeight:r},(function(){return e.ctx.measureText(n).width}))}},{key:"loadImage",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return new Promise((function(i,r){var n=t.canvas.createImage();n.src=e,n.onload=function(){i(n)},n.onerror=function(t){r(t)}}))}},{key:"temporaryChangeCtxForMeasure",value:function(){var t,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=arguments.length>1?arguments[1]:void 0;return"function"==typeof this.temporaryChange&&this.temporaryChange(e),"function"==typeof i&&(t=i()),"function"==typeof this.restoreAfterTemporaryChange&&this.restoreAfterTemporaryChange(),t}},{key:"getTextPageOfIntro",value:function(t,e){var r=this,n=this.lineHeight,a=this.fontSize,o=this.rect,s=t.lineHeight,h=t.fontSize,l=t.left,f=t.right,g=t.top;this.lineHeight=s,this.fontSize=h,this.rect={left:l,right:f,top:g},e=e+g+this.fontSize;var p=new u({startY:e});return this.temporaryChangeCtxForMeasure(i({},t),(function(){for(var e=d(t.text);;){if((e=r.splitLine(p,e).textRemain).length<=0)break}})),this.lineHeight=n,this.fontSize=a,this.rect=o,p}},{key:"splitPageByParagraph",value:function(t,i){var r=this,n=this.rect,a=this.lineHeight,o=this.getMaxBottomlineY(),s=n.top+a/4*3,h=[];if(0===t.size()){var l=this.lineHeight;this.lineHeight=2*this.pageTitleFontSize,this.temporaryChangeCtxForMeasure({fontSize:this.pageTitleFontSize,fontWeight:"bold"},(function(){var i=t.getArtTitle();if(i){var n="".concat(i),a=r.splitLineByParagraph(n,!0);h.push.apply(h,e(a))}})),this.lineHeight=l}for(var f=i.length,g=0;g<f;g+=1){var p=i[g].text,c=this.splitLineByParagraph(p,!1);h.push.apply(h,e(c))}for(var d=h.length,v=t.artIndex,m=null,x=0;x<d;x+=1){m||(m=new u({startY:s,artIndex:v}));var y=h[x];m.addTextLine(y),m.bottomLineY>o&&(t.addTextPage(m),m=null)}m&&t.addTextPage(m)}},{key:"splitLineByParagraph",value:function(t,e){for(var i=t,r=[];;){var n=this.calculateLine(i),a=n.textEles,o=n.textRemain,s=n.isEndLineOfPara?this.lineHeight+this.gapBetweenPara:this.lineHeight,h=new f({textEles:a,lineHeight:s,isTitleLine:e,fontSize:this.fontSize});if(r.push(h),(i=o).length<=0)break}return r}},{key:"getMaxBottomlineY",value:function(){var t=this.rect;return this.height-t.bottom}},{key:"splitLine",value:function(t,e,i){var r=this.calculateLine(e),n=r.textEles,a=r.textRemain,o=r.isEndLineOfPara?this.lineHeight+this.gapBetweenPara:this.lineHeight,s=new f({textEles:n,lineHeight:o,isTitleLine:i,fontSize:this.fontSize});return t.addTextLine(s),{textRemain:a,bottomLineY:t.bottomLineY}}},{key:"calculateLine",value:function(t){var e=this.rect,i=this.width-e.left-e.right,r=0,n=0,a="",o=t,s=!1,h=o.startsWith("　　");o=h?o.replace("　　","王王"):o;var u=!1,l=this.getCharWidth("王"),f=Math.floor(i/l);("number"!=typeof f||f<1)&&(f=1);var g=o.length,p=o.indexOf("\n");if(p>=0&&p<f)a=this.createSubString(o,0,p),o=o.substring(p+1,g),s=!0;else{for(r=f,a=this.createSubString(o,0,r),n=this.getLineWidth(a);n>i&&r>0;)r-=1,a=this.createSubString(o,0,r),n=this.getLineWidth(a);for(;;){if(!(r+1<o.length)){a=this.createSubString(o,0),o="",s=!0;break}var c=o.substring(r,r+1),d=this.getCharWidth(c);if("\n"===c){a=this.createSubString(o,0,r),o=o.substring(r+1,g),s=!0;break}if(!(n+d<=i)){var v=this.findMarkIndex(r,o,g);if(v>-1){a=this.createSubString(o,0,v+1);var m=this.getNumOfCharInLine(a,h);if((i-this.getLineWidth(a,!0))/(m-1)>-3){o=o.substring(v+1,g),u=!0;break}}for(;r>1;){var y=o.substring(r-1,r);if(!x.checkMarkRule(y,"notEndPlace"))break;r-=1}a=this.createSubString(o,0,r),o=o.substring(r,g);break}r+=1,n+=d}}/^\s+$/.test(o)&&(s=!0,o=""),o.startsWith("\n")&&(s=!0,o=o.substring(1));var T=this.getTextChars(a,i,s,u,h);return{textEles:T=h?T.slice(2):T,textRemain:o,needTextIndent:h,isEndLineOfPara:s}}},{key:"createSubString",value:function(t,e,i){return t.substring(e,i).split("").join("")}},{key:"getCharWidth",value:function(t){var e=(x.getCharWidth(t,this.fontSize)||{}).charWidth;return 0===e||e||(e=this.ctx.measureText(t).width,"\n"===t||" "===t?e=0:" "===t&&y&&(e/=2),x.setCharWidth(t,this.fontSize,e)),e}},{key:"getLineWidth",value:function(t,e){var i=this;return(t.split("")||[]).reduce((function(t,r){var n=i.getCharWidth(r),a=x.getPressCharWidth(r,i.fontSize)||{};return a.charWidth&&e&&(n=a.charWidth),t+n}),0)}},{key:"getNumOfCharInLine",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1&&void 0!==arguments[1]&&arguments[1],i=t.length,r=t.split(""),n=0,a="";if(/\w\w+/.test(t))for(var o=0;o<i;o+=1){var s=r[o];x.getCharType(a)===m.Letter&&x.getCharType(s)===m.Letter||x.getCharType(a)===m.Num_Char&&x.getCharType(s)===m.Num_Char?a=s:(a=s,n+=1)}else n=i;return e?n-2:n}},{key:"findMarkIndex",value:function(t,e,i){var r=t,n=e.substring(r,r+1);if(!x.checkMarkRule(n,"notStartPlace"))return-1;for(;r+1<i;){var a=r+1;if(n=e.substring(a,a+1),!x.checkMarkRule(n,"notStartPlace"))break;r=a}return r}},{key:"getTextChars",value:function(t,e,r,n){var a=this,o=arguments.length>4&&void 0!==arguments[4]&&arguments[4],s=[],h=t.split("")||[],u=this.getNumOfCharInLine(t,o);if(u>0){var l=this.getLineWidth(t,n)||e,f=r&&e>=l||u<=1?0:(e-l)/(u-1),p=new g({text:"",x:this.rect.left,charWidth:0,left:-f,right:0});h.reduce((function(t,e,r){var h=x.getCharWidth(e,a.fontSize),u=x.getPressCharWidth(e,a.fontSize);u&&n&&(h=i(i({},h),u));var l=t.getAllVal(),p=l.x,c=l.charWidth,d=l.left,v=l.text,y=h,T=y.left,C=y.charWidth,S=p+d+c+f-T,b=T+C+f;(x.getCharType(v)===m.Letter&&x.getCharType(e)===m.Letter||x.getCharType(v)===m.Num_Char&&x.getCharType(e)===m.Num_Char||o&&r<2)&&(S-=f);var P=new g(i({x:S,text:e,highlightWidth:b},h));return s.push(P),P}),p)}return s}},{key:"calcAllPageWordIndex",value:function(t){var e=t.getPageList();e.forEach((function(t,i){var r=t.wordCount>0?1:0,n=t.wordCount>0?t.wordCount-1:0;t.wordStartIndex=0===i?0:e[i-1].wordEndIndex+r,t.wordEndIndex=t.wordStartIndex+n}))}},{key:"handlePageProgressAndTitle",value:function(){var t,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.textArt,n=e.contentObj,a=n||{},o=a.title,s=a.progressInfo,h=o||{},u=h.text,l=r.getPageList(),f=l.length,g=this.bottomBar.fontSize,p=this.getProperText({fontSize:g,text:u,maxWidth:510});l.forEach((function(e,r){var n=e.updateProgess(i(i({},s),{},{pageLength:f}));n&&n.errMsg&&"string"==typeof n.errMsg&&(t=n.errMsg),e.title=p,e.pageType!==v.textPage&&(e.progress=0===r?"0.00%":l[r-1].progress)})),this.calcAllPageWordIndex(r),"string"==typeof t&&c.errorReport({sec_category:"免费小说-阅读器页-计算页码百分比异常",content:t})}}]),t}();module.exports=T; 
 			}); 
		define("pages/reader/utils/someUtil/charConstants.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t={notStartPlace:"!%),.:;>?]}¢¨°·ˇˉ’”…‰′″›℃∶、。〃〉》」』】〕〗〞︶︺︾﹀﹄﹚﹜﹞！＂％＇），．：；？］｀｜｝～",notEndPlace:"([{‘“〈《「『【〔〖〝﹙﹛﹝（［｛"},e="".concat(t.notStartPlace).concat(t.notEndPlace);module.exports={CHAR_TYPE:{Chinese_Char:0,Num_Char:1,Letter:2,Mark:3},PRESS_TYPE:{none:0,left:1,right:2,center:3},MARK_LIST:e,MARK_LIST_BY_PRESS:{none:"%).”…‰℃︶︺︾﹀％～(“",left:"〈《「『【〔〖〝﹙﹛﹝（［｛",right:"、。〉》」』】〕〗〞﹄﹚﹜﹞！），．：；？］｝",center:"!,:;>?]}¢¨°·ˇˉ’′″›∶〃＂＇｀｜[{‘"},MARK_LIST_BY_RULE:t}; 
 			}); 
		define("pages/reader/utils/someUtil/charUtil.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../@babel/runtime/helpers/createClass"),r=require("./charConstants.js"),a=r.CHAR_TYPE,s=r.PRESS_TYPE,n=r.MARK_LIST_BY_PRESS,h=r.MARK_LIST_BY_RULE,i=function(){function r(){return e(this,r),r.instance||(this.charWidthMap=new Map,this.pressCharWidthMap=new Map,r.instance=this),r.instance}return t(r,[{key:"getCharKey",value:function(e,t){var r="".concat(e,"_").concat(t);return e>="一"&&e<="龥"&&(r="Chinese_character_".concat(t)),r}},{key:"getCharWidth",value:function(e,t){var r=this.getCharKey(e,t);return this.charWidthMap.get(r)}},{key:"setCharWidth",value:function(e,t,r){var a=this.getCharKey(e,t),s={left:0,right:0,charWidth:r};this.charWidthMap.set(a,s),this.setPressCharWidth(e,t,r)}},{key:"getPressCharWidth",value:function(e,t){var r=this.getCharKey(e,t);return this.pressCharWidthMap.get(r)}},{key:"setPressCharWidth",value:function(e,t,r){var a=0,n=0,h=r;switch(this.getPressType(e)){case s.none:break;case s.left:a=r/2,h=r/2;break;case s.center:a=r/4,n=r/4,h=r/2;break;case s.right:n=r/2,h=r/2}var i=this.getCharKey(e,t);this.pressCharWidthMap.set(i,{left:a,right:n,charWidth:h})}},{key:"getCharType",value:function(e){var t=a.Letter;return e>="一"&&e<="龥"?t=a.Chinese_Char:e>="0"&&e<="9"?t=a.Num_Char:(n.none.includes(e)||n.left.includes(e)||n.right.includes(e)||n.center.includes(e))&&(t=a.Mark),t}},{key:"getPressType",value:function(e){var t=this.getCharType(e),r=s.none;switch(t){case a.Mark:n.center.includes(e)?r=s.center:n.left.includes(e)?r=s.left:n.right.includes(e)?r=s.right:n.none.includes(e)&&(r=s.none);break;case a.Letter:case a.Num_Char:case a.Chinese_Char:}return r}},{key:"checkMarkRule",value:function(e,t){return(h[t]||"").includes(e)}}]),r}();module.exports=i; 
 			}); 
		define("pages/reader/utils/someUtil/readerConstants.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={HAND_MOVE:"HAND_MOVE",AUTO_MOVE:"AUTO_MOVE",MOVE_TYPE_MAP:{HAND_MOVE:"手动",AUTO_MOVE:"自动"},PAGE_TYPE:{textPage:"textPage",coverPage:"coverPage",recommendPage:"recommendPage",pageEndPage:"pageEndPage"},LINE_TYPE:{singleLine:"singleLine",doubleLine:"doubleLine",tripleLine:"tripleLine"},COVER_COMMENT_BOTTOM:{singleLine:{swipeGuide:239,thinRect:239},doubleLine:{swipeGuide:279,thinRect:279},tripleLine:{swipeGuide:319,thinRect:319}},PRE_LOAD_IMAGES:{white:{arrowSrc:"https://p0.meituan.net/travelcube/5473e3a1751d1dc73f6f3262c50e8585522.png",starDefaultSrc:"https://p0.meituan.net/travelcube/2be90222fd93709b212e9d38dff9ebeb829.png",starSelectSrc:"https://p0.meituan.net/travelcube/42631ded73c65e319797d067b6d66de7591.png"},yellow:{arrowSrc:"https://p0.meituan.net/travelcube/e9dc11960b2b775ddb3d328622c29948785.png",starDefaultSrc:"https://p0.meituan.net/travelcube/cb552ddf94bb181a845c080888267f9a1299.png",starSelectSrc:"https://p0.meituan.net/travelcube/b8e6a865de3aed854f759b77d52b728b1298.png"},green:{arrowSrc:"https://p1.meituan.net/travelcube/d7906a578b3b38f3d14d7b167b9b6b011113.png",starDefaultSrc:"https://p1.meituan.net/travelcube/df142595015adf023c1e67d95b4ca7e11248.png",starSelectSrc:"https://p0.meituan.net/travelcube/132486542cb0b02c421527a0a2f71f6f1323.png"},black:{arrowSrc:"https://p0.meituan.net/travelcube/2ac8ca8fc5ec21c3308087b762944515607.png",starDefaultSrc:"https://p0.meituan.net/travelcube/614da5b1ddd604399e2aed2952e28efc869.png",starSelectSrc:"https://p1.meituan.net/travelcube/64c849428c60fa71ee0d2b84ba762408902.png"}}}; 
 			}); 
		define("pages/reader/utils/someUtil/readerErrorReport.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/typeof"),r=require("../../../../@babel/runtime/helpers/classCallCheck"),i=require("../../../../@babel/runtime/helpers/createClass"),s=require("../../../../utils/util.js"),o=s.reportCustomPoint,u=s.errorReport,n=new(function(){function s(){r(this,s),this.reportPts=[],this.defaultOpt={}}return i(s,[{key:"updateReaderInfo",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};"object"===t(e)&&Object.assign(this.defaultOpt,e)}},{key:"reportOneTime",value:function(e,t){if("string"==typeof e&&!this.reportPts.includes(e)){this.reportPts.push(e);var r=this.getReportOpts(t);o(e,r)}}},{key:"reportEveryTime",value:function(e,t){if("string"==typeof e){var r=this.getReportOpts(t);o(e,r)}}},{key:"errorReport",value:function(r){if("object"===t(r)){var i=(r||{}).content,s=this.getReportOpts(i);u(e(e({},r),{},{content:s}))}}},{key:"getReportOpts",value:function(r){var i=this.defaultOpt;return"object"===t(r)?e(e({},r),i):i}}]),s}());module.exports=n; 
 			}); 
		define("pages/reader/utils/someUtil/util.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={binarySearchPage:function(r,d,e,n){for(;n-e>1;){var t=Math.floor((e+n)/2),o=r[t]||{},a=o.wordStartIndex,x=o.wordEndIndex;if(d<=a)n=t;else{if(!(d>=x))return t;e=t}}var w=r[n]||{},I=w.wordStartIndex,f=w.wordEndIndex,i=r[e]||{},u=i.wordStartIndex,s=i.wordEndIndex;return d<=f&&d>=I?n:d<=s&&d>=u?e:-1}}; 
 			}); 
		define("pages/reader/utils/wxmlToCanvas/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict"; 
 			}); 
		define("pages/welfareArea/index/utils/constants.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={RULE_LIST:["1.赚钱大厅功能在线时间为2023年3月8日-2024年6月8日，时间届满后活动规则和兑换比例可能会有调整。","2.赚钱大厅分为签到领金币、新人福利、日常福利三个任务模块：","（1）签到领金币：用户可通过每日进入赚钱大厅点击签到领取对应额度的金币奖励，7天为一个连续签到周期，连续签到可获得更多奖励，中途断签会重新计算签到日期和奖励金额；","（2）新人福利：新人福利仅限赚钱大厅新用户可见/可参与，参与一次后不可再次参与，具体任务及福利详见活动页面；","（3）日常福利：用户可通过阅读小说、邀请好友参与等任务赚金币，其中“邀请至少1名美团小说新用户”任务，当前仅计算当日通过分享链接进入的阅读新用户，若当日分享邀请无阅读新用户进入，第二日才有阅读新用户接受邀请，暂不发放奖励，金币必须当日领取，次日0点未领取金币将被清零。","3.完成日常福利区域的任务获得的金币奖励必须在当日23:59:59前手动领取，超时自动清空。","4.赚钱大厅赚取的金币，可以兑换为现金提现到用户绑定的实名微信支付零钱账户，当前兑换比例为1000金币=1元，每名用户每日最多可提现3次，每日最多提现50元。","5.提现额度分为0.3元，3元，6元，12元，15元，30元，50元。其中0.3元，3元，6元提现为新用户专享权益，仅可发起一次；12元，15元，30元，50元提现可以重复发起。仅当前金额超过发起提现的金额门槛才可以提现，剩余金额可以在下次满足前述提现额度时申请提现。","6.提现一般24小时内到账（如遇高峰，提现到账时间可能会延长）。","7.用户在美团App、美团优选APP端提现时对应账号需要绑定过微信账户，如未绑定微信账户，您需要参考操作提示手动完成微信App绑定。","8.根据相关规定，用户绑定的微信账号需要完成实名认证，否则将无法提现成功。","9.若您连续90自然日未访问免费小说，则此前平台发放给您的所有金币将过期，逾期未兑换则视为用户放弃兑换的权利，金币账户金额将被清零。","10.用户应确保提供的信息准确无误，如因填写信息错误等非本平台原因导致不能提现/兑换或提现至他人账户，视为用户放弃全部金额，平台不承担责任。","11.活动期间，用户不得使用任何外挂、插件以及其他破坏活动规则、违背活动公平原则的方式参加本次活动（如批量注册、恶意购买、虚假分享、倒买倒卖、虚假交易等），用户和商户不得进行有组织的众包作弊行为，否则美团有权取消用户、商户参与活动资格，取消已经领取或者使用的抵用券或现金权益等活动奖品，必要时美团将取消其后续参与美团任意活动的权利，并追究法律责任。","12.为了保证活动可持续发展，请合理参与活动，避免滥发推广，扰乱公共秩序，未经美团授权不得使用“美团”名义进行任何形式任何内容的推广。","13.若市场环境、参与情况变动，美团将对活动参与时间和活动规则进行调整，请以当前活动规则为准。","14.若对本活动规则有任何疑问，请联系美团客服电话：10107888。"],TUAN_COIN_TULE_LIST:["一、免费小说相关","1.赚钱大厅功能在线时间为2023年3月8日-2024年6月8日，时间届满后活动规则和兑换比例可能会有调整。","2.赚钱大厅分为签到领小团币、新人福利、日常福利三个任务模块：","（1）签到领小团币：用户可通过每日进入福利中心点击签到领取对应额度的小团币奖励，7天为一个连续签到周期，连续签到可获得更多奖励，中途断签会重新计算签到日期和奖励金额；","（2）新人福利：新人福利仅限赚钱大厅新用户可见/可参与，参与一次后不可再次参与，具体任务及福利详见活动页面；","（3）日常福利：用户可通过阅读小说、邀请好友参与等任务赚小团币，其中“邀请至少1名美团小说新用户”任务，当前仅计算当日通过分享链接进入的阅读新用户，若当日分享邀请无阅读新用户进入，第二日才有阅读新用户接受邀请，暂不发放励，小团币必须当日领取，次日0点未领取金币将被清零；","3.完成日常福利专区任务获得的小团币奖励必须在当日23:59:59前手动领取，超时自动清空。","4.通过免费小说赚钱大厅获得的小团币，有效期最长1年，最短半年，即从每年1月1日到6月30日获得的小团币，在当年12月31日失效；从每年7月1日到12月31日获得的小团币，在次年6月30日失效。","5.若用户暂停/注销账号，或用户存在违规行为的，平台将取消该用户账号内的小团币权益。","6.活动期间，用户不得使用任何外挂、插件以及其他破坏活动规则、违背活动公平原则的方式参加本次活动（如批量注册、恶意购买、虚假分享、倒买倒卖、虚假交易等），用户和商户不得进行有组织的众包作弊行为，否则美团有权取消用户、商户参与活动资格，取消已经领取或者使用的抵用券或现金权益等活动奖品，必要时美团将取消其后续参与美团任意活动的权利，并追究法律责任。","二、小团币相关","1.赚钱大厅赚取的小团币，仅可在美团App上使用，用户可使用有效期内的小团币，进行支付抵扣（满2000币可使用），或兑换指定优惠券和实物等，可兑换的权益类型及兑换规则详见美团App-小团币兑换活动页面，可兑换的权益类型及数量有限，先到先得，请及时关注活动页面。如果用户团App版本低于V11.15.200，不能通过支付抵扣核销小团币，请前往应用市场升级。","2.小团币支付抵扣仅可在美团支付方式下使用（包含月付），不支持独立支付、签约支付、已签约未绑卡、余额支付、外卡支付和微信支付。","3.小团币仅支持用户兑换指定优惠券，不支持用户转让、赠予、买卖、提现。","4.已兑换的小团币不支持撤销或退回，已兑换的优惠券用户可通过“美团App-我的-红包卡券”查看，优惠券有效期及使用规则详见券面介绍。","5.每单最多抵扣订单金额的50%；每单最多抵扣50元人民币；用户当日所有渠道小团币消耗上限为100000币；该三项规则同时生效取最低值。","6.不同有效期的小团币可以合并使用，使用时将优先扣除您即将过期的小团币。","7.若用户进行退款，在退款成功后，小团币会返回用户，退款记录可在“美团App-我的-小团币”，点击账单记录查看。","8.小团币目前可兑换部分实物/水果、现金券、美团业务优惠券等，具体以“美团App-我的-小团币”页面展示为准，已兑换的实物/水果可在“小团币-更多-实物订单”中查看订单详情，已兑换的现金券和美团业务优惠券可在“美团App-我的-红包卡券”中查看，现金券可在美团App业务中使用美团支付时使用，美团业务优惠券可在美团App对应业务中支付时使用。","9. 若对本活动规则有任何疑问，请在“美团App-我的-客服”联系美团在线客服，工作时间：9:00-22.00","10.苹果免责声明：本次活动与APPLE.INC无关。"],PHONE_NUMBER:"10107888"}; 
 			}); 
		define("pages/welfareArea/index/utils/util.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault"),n=require("../../../../@babel/runtime/helpers/defineProperty"),r=require("../../../../@babel/runtime/helpers/typeof"),t=e(require("../../../../@babel/runtime/regenerator")),a=require("../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../@babel/runtime/helpers/objectWithoutProperties"),o=require("../../../../@babel/runtime/helpers/asyncToGenerator"),u=["fingerprint"],s=["fingerprint"],c=["fingerprint"],f=["fingerprint"],l=["fingerprint"],p=require("../../../../utils/getTaskRiskParams.js"),d=require("../../../../utils/index.js"),m=require("../../../../utils/request.js"),g=require("../../../../utils/novelData.js"),v=require("../../../../utils/tabManager.js").isTabPage,h=require("../../../../utils/constants.js"),w=h.GET_USER_TASK_API_VERSION,k=h.FLOOR_CHANNEL_ID,y=h.channel,S=require("../../../../utils/monitorReport.js"),T="https://web.meituan.com/",P="undefined"!=typeof mmp;function b(){return(b=o(t.default.mark((function e(n){var r,o,u,s;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,p();case 2:return r=e.sent,o=r.fingerprint,u=i(r,l),s={taskId:n,fingerprint:o},e.abrupt("return",new Promise((function(e){m({url:"".concat(T).concat("novel/marketing/task/coin"),header:a({},u),data:s,useSign:!0,mtSecuritySign:!0,method:"POST",success:function(n){var r="领取失败，请稍后重试";if(n&&n.data){var t=n.data,a=t.code,i=t.msg;if(0===a)return wx.showToast({title:"金币领取成功",icon:"none"}),void e(!0);r=i&&6===a?i:r}wx.showToast({title:r,icon:"none"}),e(!1)},fail:function(){wx.showToast({title:"领取失败，请稍后重试",icon:"none"}),e(!1)}},{needCommonParam:!0})})));case 7:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function x(e){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";return"object"===r(e)?a(a({},e),{},{navType:n}):e}module.exports={ptReport:S,lxReport:function(e,r,t,i){var o=arguments.length>4&&void 0!==arguments[4]?arguments[4]:{},u=arguments.length>5&&void 0!==arguments[5]&&arguments[5],s=arguments.length>6&&void 0!==arguments[6]?arguments[6]:null,c=d(),f=c.lxSDK,l=g.novelScene;"PV"===r?(o.custom=a(a({},o.custom||{}),{},{pageinfo:l}),"mt"===y&&(o.custom.pt_channel_pv_first=k)):o.pageinfo=l;var p={cid:e,category:i};"PV"===r?f.pageView(e,o,p):"MC"===r?(u&&s&&(f.clearTag(s),f.setTagWithCtx(s,i,n({},e,a({bid:t},o)))),f.moduleClick(t,o,p)):"MV"===r?f.moduleView(t,o,p):"PD"===r&&f.pageDisappear(o)},throttle:function(e){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:300,r=0;function t(){var t=this,a=Date.now();if(a-r>n){r=a;for(var i=arguments.length,o=new Array(i),u=0;u<i;u++)o[u]=arguments[u];e.apply(t,o)}}return t},pageJump:function(e){var n=e.pageUrl,r=void 0===n?"":n;return new Promise((function(e,n){var t=g.novelScene,a="".concat(r).concat(r.indexOf("?")>-1?"&":"?","novelScene=").concat(t,"&pageFrom=welfare");v(a)?P?wx.switchTab({url:a,success:function(n){e(x(n,"switchTab"))},fail:function(e){return n(e)}}):wx.reLaunch({url:a,success:function(n){e(x(n,"reLaunch"))},fail:function(e){return n(e)}}):wx.navigateTo({url:a,success:function(n){e(x(n,"navigateTo"))},fail:function(e){return n(e)}})}))},msgReport:function(e){var n=e.content,r=e.secCategory,t=d().owl;t&&t.error&&t.error.pushError&&t.error.pushError({sec_category:r,content:JSON.stringify(n),category:"jsError",level:"info"},!0)},getUserTask:function(e){var n=e.propertyIdList;return new Promise((function(e){m({url:"".concat(T).concat("novel/marketing/task/V2"),data:{propertyIdList:n},method:"GET",success:function(n){e(n)},fail:function(){e(null)}},{needCommonParam:!0})}))},startUserTask:function(e){var n=e.jobId,r=e.property;return new Promise(function(){var e=o(t.default.mark((function e(o){var u,c,f;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,p();case 2:u=e.sent,c=u.fingerprint,f=i(u,s),m({url:"".concat(T).concat("novel/marketing/task"),data:{jobId:n,property:r,fingerprint:c},header:a({},f),method:"POST",useSign:!0,mtSecuritySign:!0,success:function(e){o(e)},fail:function(){o(null)}},{needCommonParam:!0});case 6:case"end":return e.stop()}}),e)})));return function(n){return e.apply(this,arguments)}}())},updateUserTask:function(e){var n=e.taskId,r=e.process;return new Promise(function(){var e=o(t.default.mark((function e(o){var u,s,f;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,p();case 2:u=e.sent,s=u.fingerprint,f=i(u,c),m({url:"".concat(T).concat("novel/marketing/task/process"),data:{taskId:n,process:r,fingerprint:s},header:a({},f),method:"POST",useSign:!0,mtSecuritySign:!0,success:function(e){o(e)},fail:function(){o(null)}},{needCommonParam:!0});case 6:case"end":return e.stop()}}),e)})));return function(n){return e.apply(this,arguments)}}())},inviteUserTask:function(e){var n=e.taskId,r=e.inviteUserId;return new Promise(function(){var e=o(t.default.mark((function e(o){var u,s,c;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,p();case 2:u=e.sent,s=u.fingerprint,c=i(u,f),m({url:"".concat(T).concat("novel/marketing/task/share/click"),data:{taskId:n,inviteUserId:r,fingerprint:s},header:a({},c),method:"POST",useSign:!0,mtSecuritySign:!0,success:function(e){o(e)},fail:function(){o(null)}},{needCommonParam:!0});case 6:case"end":return e.stop()}}),e)})));return function(n){return e.apply(this,arguments)}}())},createNextDayTask:function(e){var n=e.propertyIdList,r=e.clientAppVersion,s=void 0===r?w:r;return new Promise(function(){var e=o(t.default.mark((function e(r){var o,c;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,p();case 2:o=e.sent,o.fingerprint,c=i(o,u),m({url:"".concat(T).concat("novel/marketing/task/createTomorrowTasks"),data:{propertyIdList:n,clientAppVersion:s},header:a({},c),method:"POST",useSign:!0,mtSecuritySign:!0,success:function(e){r(e)},fail:function(){r(null)}},{needCommonParam:!0});case 6:case"end":return e.stop()}}),e)})));return function(n){return e.apply(this,arguments)}}())},sendTaskAward:function(e){return b.apply(this,arguments)},getBaseRiskParams:p}; 
 			}); 
		define("search/utils/searchConstant.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={PLACEHOLDER_STR:"找书籍/作者",PAGE_PATH:{edu:"/search/pages/searchEdu/index",result:"/search/pages/search/index",bookStore:"/pages/index/index",wxBookStore:"plugin://novel/index",wxSearchEdu:"plugin://novel/searchEdu",wxSearchResult:"plugin://novel/search"},STORAGE_KEY:"free_novel_search_history",LX_SEARCH_CID:{searchEduPV:"c_mtnovel_brvn2o4c",searchResultPV:"c_mtnovel_oj4m3vwk",searchEduSearchBarMV:"b_mtnovel_4dvg6k1q_mv",searchEduSearchBarMC:"b_mtnovel_4dvg6k1q_mc",searchEduSearchIconMV:"b_mtnovel_jojcjvbx_mv",searchEduSearchIconMC:"b_mtnovel_jojcjvbx_mc",searchHistoryMV:"b_mtnovel_cqaqtcu9_mv",searchHistoryMC:"b_mtnovel_cqaqtcu9_mc",searchHistoryDeleteIconMV:"b_mtnovel_oyweef0x_mv",searchHistoryDeleteIconMC:"b_mtnovel_oyweef0x_mc",searchHistoryDeletePopMV:"b_mtnovel_w7r05omr_mv",searchHistoryDeletePopMC:"b_mtnovel_w7r05omr_mc",searchHistoryRecMV:"b_mtnovel_9050c4nj_mv",searchHistoryRecMC:"b_mtnovel_9050c4nj_mc",searchBarDeleteIconMV:"b_mtnovel_p0en24qu_mv",searchBarDeleteIconMC:"b_mtnovel_p0en24qu_mc",SEARCH_EDU_SUG_MV:"b_mtnovel_71k5j1kf_mv",SEARCH_EDU_SUG_MC:"b_mtnovel_71k5j1kf_mc",SEARCH_EDU_SUG_NODATA_MV:"b_mtnovel_t127b0g8_mv",SEARCH_EDU_SUG_NODATA_MC:"b_mtnovel_t127b0g8_mc",SEARCH_EDU_REC_WORD_MV:"b_mtnovel_3buqg9sz_mv",SEARCH_RESULT_SUG_MV:"b_mtnovel_04jdu5sr_mv",SEARCH_RESULT_SUG_MC:"b_mtnovel_04jdu5sr_mc",SEARCH_RESULT_SUG_NODATA_MV:"b_mtnovel_nlcenlnk_mv",SEARCH_RESULT_SUG_NODATA_MC:"b_mtnovel_nlcenlnk_mc",SEARCH_RESULT_SEARCH_ICON_MC:"b_mtnovel_txqagy4f_mc",SEARCH_RESULT_SEARCH_ICON_MV:"b_mtnovel_txqagy4f_mv"},SEARCH_EDU_REPORT_TYPE:{historyList:"historyList",hotwordList:"hotwordList"},SEARCH_CLICK_POS:{searchInput:"键盘搜索按钮",searchIcon:"左侧搜索icon",searchButton:"右侧搜索icon"},SEARCH_BAR_PAGE_TYPE:{searchEdu:"searchEdu",search:"search"},FOLD_STATUS:{hide:"hide",more:"more",less:"less"},SUG_ITEM_POS:{init:"init",sug:"sug"}}; 
 			}); 
		define("search/utils/searchUtils.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("./searchConstant.js"),e=require("../../utils/index.js");var r=!1;var n=!1;module.exports={setHistorySearchList:function(e){try{for(var r=wx.getStorageSync(t.STORAGE_KEY)||[],n=0;n<r.length;n+=1)if(e.query===r[n].query){r.splice(n,1);break}e.query=e.query.trim(),e.query&&r.unshift(e),r.length>8&&(r.length=8),wx.setStorageSync(t.STORAGE_KEY,r)}catch(e){wx.removeStorageSync(t.STORAGE_KEY)}},getNavHeight:function(){var t=e().globalApp;return new Promise((function(e){t.getSysInfo((function(r){var n=t.getMenuRect(r),a=r.statusBarHeight,u=void 0===a?0:a,i={navHeight:2*(n.top-u)+n.height+u,menuHeight:n.height,menuTop:n.top};e(i)}))}))},throttle:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:300,r=0;function n(){var n=this,a=Date.now();if(a-r>e){r=a;for(var u=arguments.length,i=new Array(u),o=0;o<u;o++)i[o]=arguments[o];t.apply(n,i)}}return n},getSearchFocus:function(){return r},setSearchFocus:function(t){r=t},getSearchNavStatus:function(){return n},setSearchNavStatus:function(t){n=t}}; 
 			}); 
		define("utils/aside-utils.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../@babel/runtime/helpers/defineProperty"),t=require("../@babel/runtime/helpers/objectSpread2"),i=require("./util.js").sendLxReport,r=!1;module.exports={getClickedStatus:function(){return r},setClickedStatus:function(e){r=e},reportComponentClick:function(r){if(r&&r.detail){var u=r.detail,l=u.bid,n=u.cid,o={log_status:u.isUserLogin},s=e({},n,t(t({},o),{},{bid:l}));i({method:"MC",bid:l,cid:n,valLab:o,tag:{ctx:this,key:"mtnovel",value:s}})}}}; 
 			}); 
		define("utils/audio-manager/constants.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={LISTEN_PAGE_MAP:{}}; 
 			}); 
		define("utils/audio-manager/instance.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={}; 
 			}); 
		define("utils/audio-manager/util.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault")(require("../../@babel/runtime/regenerator")),r=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../@babel/runtime/helpers/objectWithoutProperties"),n=require("../../@babel/runtime/helpers/asyncToGenerator"),o=["fingerprint"],a=require("../request.js"),i=require("../constants.js").channel,s=require("../util.js"),u=s.compareVersion,c=s.getSystemInfoSync,l=require("../getTaskRiskParams.js"),m="https://web.meituan.com/",p="".concat(m,"novel/audio/report"),f="".concat(m,"novel/marketing/task/audio/process"),d=function(){var i=n(e.default.mark((function n(i){var s,u,c,m,p;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=i.listenTime,u="number"==typeof s?Math.floor(s/1e3):0,e.next=4,l();case 4:if(e.t0=e.sent,e.t0){e.next=7;break}e.t0={};case 7:c=e.t0,m=c.fingerprint,p=t(c,o),a({url:f,method:"POST",header:r({},p),data:{taskProperty:4,process:u,fingerprint:m}},{needCommonParam:!0});case 11:case"end":return e.stop()}}),n)})));return function(e){return i.apply(this,arguments)}}();module.exports={postRequestListenProgress:function(e){var r=e.bookId,t=e.chapterId,n=e.listenWordProcess,o=e.listenTime,i=e.listenChapterEnd;a({url:p,method:"POST",data:{bookId:r,chapterId:t,listenWordProcess:n,listenTime:o,listenChapterEnd:i}})},postRequestListenJobTime:d,useGlobalAlbumManage:function(){var e=c(),r=e.platform,t=e.appVersion;if("android"===r){var n="mt"===i&&u(t,"12.10.200")>=0,o="dp"===i&&u(t,"11.4.10")>=0;return n||o}if("iOS"===r){var a="mt"===i&&u(t,"12.10.400")>=0,s="dp"===i&&u(t,"11.4.10")>=0;return a||s}return!1},useAudioVolume:function(){var e=c(),r=e.platform,t=e.appVersion;return"android"===r?"mt"===i&&u(t,"12.11.200")>=0:"iOS"===r&&("mt"===i&&u(t,"12.11.400")>=0)},isValidVolume:function(e){return"number"==typeof e&&e>=0&&e<=1},formatTime:function(e){var r=Math.floor(Math.floor(e/1e3)/60);r<0&&(r=0);var t=Math.floor(Math.floor(e/1e3)%60);return t<0&&(t=0),"".concat(r<10?"0":"").concat(r,":").concat(t<10?"0":"").concat(t)},useAudioCloseTimer:function(){var e=c().appVersion;return"mt"===i&&u(e,"12.12.400")>=0},getCurrentTime:function(){var e;try{e=(wx.getNetworkTimeSync()||{}).timestamp||Date.now()}catch(r){e=Date.now()}return e}}; 
 			}); 
		define("utils/bookContentUrlUtil.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";function r(r){return"string"==typeof r&&r.length>0}module.exports={isChapterUrlVaild:r,getChapterUrlInfo:function(e){var t=e||{},n=t.chapterUrl,a=t.sentenceUrl,l=t.paragraphUrl,p=t.ttsParagraphUrl,s=!1,u=!1,c=n;return r(p)||r(a)?(u=!0,r(p)?(s=!0,c=p):c=a):r(l)&&(s=!0,c=l),{chapterUrl:c,isNewStructure:s,useTTSSentence:u}}}; 
 			}); 
		define("utils/changeAudioVoiceManage.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../@babel/runtime/helpers/toConsumableArray");module.exports={getNavMapAndAllChapterList:function(e){var r={},a=[];return e.forEach((function(n,l){var u=(n||{}).chapterList,h=void 0===u?[]:u;a.push.apply(a,t(h));var i=0===l?null:e[l-1].chapterList,p=i?i[i.length-1]:null,c=l+1===e.length?null:e[l+1].chapterList,s=c?c[0]:null;h.forEach((function(t,e){var a=t.chapterId;r[a]={prev:0===e?p:h[e-1],next:e+1===h.length?s:h[e+1],curr:t}}))})),r.head=e[0]&&e[0].chapterList&&e[0].chapterList[0],{navMap:r,allChapterList:a}},useChangeAudioVoice:function(){return!1}}; 
 			}); 
		define("utils/constants.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var S,_=require("../@babel/runtime/helpers/defineProperty"),E=require("./constants/uniqueConstants.js"),e={RECOMMEND:0,SERIALIZE:1,SUSPEND:2,END:3,UPDATING:4},T=(_(S={},e.RECOMMEND,{text:"推荐"}),_(S,e.SERIALIZE,{text:"连载中"}),_(S,e.SUSPEND,{text:"暂停更新"}),_(S,e.END,{text:"已完结"}),_(S,e.UPDATING,{text:"更新"}),S),t={SUB_TAB_RECOMMEND:{key:0,title:"推荐榜"},SUB_TAB_FINISH:{key:1,title:"完结榜"},SUB_TAB_CLASSIC:{key:2,title:"经典榜"}},A=t.SUB_TAB_RECOMMEND,L=t.SUB_TAB_FINISH,I={SUBS_SCENE:{ACTIVITY:1,NOVEL_UPDATE:2,SIGN_REMIND:3},WELFARE_SUBSCRIBE_FROM:{SIGN_POP_READ:"福利专区签到弹窗-立即阅读",SIGN_POP_CLOSE:"福利专区签到弹窗-右上角X"},SERIAL_STATUS:e,BOOK_STATE_MAP:T,USER_CATEGORY:{WELFATE_USER:1,NOT_AUTO_PLAY_AUDIO:3},LOGIN_STATUS_MAP:{LOGIN_START:1,LOGIN_SUCCESS:2,SILENT_LOGIN_SUCCESS:3,SILENT_LOGIN_FAIL:4,PAGE_LOGIN_SUCCESS:5},LOGIN_TYPE:{silentLogin:"silentLogin",pageLogin:"pageLogin"},NOOP:function(){},NOVEL_VERSION:"1.2.0",AUTO_TURN_EVENT:{inListenMode:"inListenMode",readerShow:"readerShow",audioPlayerShow:"audioPlayerShow"},AUDIO_CUSTOM_POINT:{EXPECT_PLAY:"novel-audio-expect-play",EXPECT_PLAY_SUCCESS:"novel-audio-expect-play-success",PLAY_COST_TIME:"novel-audio-play-cost-time",LISTEN_CARD_PLAY_COST:"novel-audio-listen-card-play-cost"},GET_USER_TASK_API_VERSION:6,APP_START_TYPE:{COLD_START:"coldStart",KEEP_ALIVE:"keepAlive"},ONLINE_STATUS:{ONLINE:1,OFFLINE:2,OFFLINE_FOR_NEW_USER:3},SUB_TAB_ENUM:t,DEFAULT_TAB_LIST:[{key:0,title:"推荐",subTabList:[A,L]},{key:1,title:"男生",subTabList:[A,L]},{key:2,title:"女生",subTabList:[A,L]},{key:3,title:"出版",subTabList:[A,t.SUB_TAB_CLASSIC]}],DEFAULT_SUB_TAB_LIST:[A]},N=Object.assign(I,E);module.exports=N; 
 			}); 
		define("utils/constants/uniqueConstants.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e={RAPTOR_CUSTOM_POINT:{READER_UNKNOWN_CITY:"free_novel_reader_unknown_city",READER_PV_STATUS:"free_novel_reader_pv_status",READER_MEMORY_WARN:"free_novel_reader_memory_warn",READER_LOAD:"free_novel_reader_load",INDEX_LOAD:"free_novel_index_load",READER_READ_MODE:"free_novel_read_mode",READER_USER_CHANGE_SET:"free_novel_user_change_set",READER_CANVAS_NULL:"free_novel_reader_canvas_null",READER_CANVAS_WRONG_AREA:"free_novel_reader_canvas_wrong_area",READER_WRONG_ESTIMATE_NUM:"free_novel_reader_wrong_estimate_num",READER_VALID_ESTIMATE_WORD_IN_PAGE:"free_novel_reader_estimate_word_in_page",READER_WRONG_MEASURE_TEXT:"free_novel_reader_wrong_measure_text",READER_CANVAS_WRONG_AREA_GAP:"free_novel_reader_canvas_wrong_area_gap"},BOOK_STORE_METRICS:"free-novel-book-store-wx",BOOK_HISTORY_METRICS:"free-novel-book-history-wx",BOOK_SHELF_METRICS:"free-novel-book-shelf-wx",BOOK_READER_METRICS:"free-novel-book-reader-wx",SELECT_TASTE_METRICS:"free-novel-select-taste-wx",CHANGE_TASTE_METRICS:"free-novel-change-taste-wx",WELFARE_AREA_METRICS:"free-novel-welfare-area",SHARE_LCH:"mhqqZeYvdA96vDuJSXp4tXZpQ",channel:"wx",SHARE_SCENE:"0208",WELFARE_AERA_PATH:"plugin://novel/welfareArea/index",WELFARE_DETAIL_PATH:"plugin://novel/welfareArea/detail",WELFARE_AERA_LITE_PATH:"plugin://novel/welfareArea/lite",WELFARE_SHARE_INFO_PATH:"plugin://novel/reader?bookRecommend=1&defaultBookId=2611385&bookId=2611385",WELFARE_SHARE_LCH:"mhqOLGA31HnCEMpUztSKPC3XQ",TAB_PAGE_PATH_LIST:["plugin://novel/index","plugin://novel/bookShelf","plugin://novel/welfareArea/index","plugin://novel/userCenter"],AD_NOVEL_SCENE:[],PUSH_SCENE:22};module.exports=e; 
 			}); 
		define("utils/formatBookContent.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var r=require("../@babel/runtime/helpers/objectSpread2"),e=require("../@babel/runtime/helpers/objectWithoutProperties"),a=["volumeList"],t=["chapterList"],i=["chapterUrl","paragraphUrl","audioInfoMap"],o=require("./changeAudioVoiceManage.js").useChangeAudioVoice,n=function(r,e){return"string"!=typeof r?r:"string"!=typeof e?e:"".concat(r).concat(e)},u=function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=r.preferVoiceCode,a=void 0===e?"":e,t=r.defaultVoiceCode,i=void 0===t?"":t,o=r.audioInfoMap;try{var n=o||{},u=n[a]||n[i];return u||{}}catch(r){return{}}};module.exports={formatBookContent:function(o){var l=o||{},d=l.volumeList,p=e(l,a);if(!Array.isArray(d))return r({volumeList:[]},p);if(!function(r){var e,a=(r||{}).chapterUrlPrefix;return"string"==typeof(e=a)&&e.length>0}(p))return o;var c=p||{},f=c.chapterUrlPrefix,U=c.paragraphUrlPrefix,h=d.map((function(a){var o=a||{},l=o.chapterList,d=void 0===l?[]:l,c=e(o,t),h=d.map((function(a){var t=a.chapterUrl,o=a.paragraphUrl,l=a.audioInfoMap,d=e(a,i),c=n(f,t),h=n(U,o),s=function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=r.audioUrlPrefix,a=r.sentenceUrlPrefix,t=r.ttsParagraphUrlPrefix,i=r.endingAudioUrlPrefix,o=r.defaultVoiceCode,l=r.audioInfoMap;if(l){var d=u({defaultVoiceCode:o,audioInfoMap:l});if(d&&d.audioUrl){var p=d.audioUrl,c=d.sentenceUrl,f=d.ttsParagraphUrl,U=d.endingAudioUrl;p=n(e,p),c=n(a,c),f=n(t,f),U=n(i,U);var h={};return Object.keys(l).forEach((function(r){var o=l[r],u=o.audioUrl,d=o.sentenceUrl,p=o.ttsParagraphUrl,c=o.endingAudioUrl;h[r]={audioUrl:n(e,u),sentenceUrl:n(a,d),ttsParagraphUrl:n(t,p),endingAudioUrl:n(i,c)}})),{audioUrl:p,sentenceUrl:c,ttsParagraphUrl:f,endingAudioUrl:U,audioInfoMap:h}}return{}}return{}}(r(r({},p),{},{audioInfoMap:l}));return r(r({chapterUrl:c,paragraphUrl:h},s),d)}));return r({chapterList:h},c)}));return r({volumeList:h},p)},getValidUrlOfChapter:function(r){var e=r.chapterItem,a=void 0===e?{}:e,t=r.preferVoiceCode,i=void 0===t?"":t,n=r.defaultVoiceCode,l=void 0===n?"":n,d=a||{},p=d.chapterId,c=d.chapterUrl,f=d.paragraphUrl,U=d.audioInfoMap;if(!p)return{};if(U){var h=o(),s=u({preferVoiceCode:h?i:l,defaultVoiceCode:l,audioInfoMap:U});return{chapterUrl:c,paragraphUrl:f,audioUrl:s.audioUrl,sentenceUrl:s.sentenceUrl,ttsParagraphUrl:s.ttsParagraphUrl,endingAudioUrl:s.endingAudioUrl}}return a}}; 
 			}); 
		define("utils/getEvent.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={getEvent:function(){var e=new Map,E=0;return{on:function(n,t){if("function"==typeof t){var T={id:E+=1,listener:t};return e.has(n)?e.get(n).push(T):e.set(n,[T]),E}},emit:function(E){for(var n=arguments.length,t=new Array(n>1?n-1:0),T=1;T<n;T++)t[T-1]=arguments[T];if(e.has(E)){var r=e.get(E);Array.isArray(r)&&r.map((function(e){return e.listener.apply(null,t)}))}},off:function(E,n){var t,T=e.get(E);T&&T.length&&("function"==typeof n?t=T.findIndex((function(e){return e.listener===n})):"number"==typeof n&&(t=T.findIndex((function(e){return e.id===n}))),t>-1&&T.splice(t,1))},destroy:function(){e.clear()}}},EVENT_CONSTANTS:{eventRefreshStore:"EVENT-REFRESH-STORE",eventReaderPageShow:"EVENT-READER-PAGE-SHOW",eventReaderPageHide:"EVENT-READER-PAGE-HIDE",eventReaderTaskShow:"EVENT-READER-TASK-SHOW",eventReaderTaskHide:"EVENT-READER-TASK-HIDE",eventReaderOpenLink:"EVENT-READER-OPEN-LINK",eventTabBarChange:"EVENT-TAB-BAR-CHANGE",eventReaderAudioWordUpdate:"EVENT-READER-AUDIO-WORD-UPDATE",eventReaderAudioAutoTurnPage:"EVENT-READER-AUDIO-AUTO-TURN-UPDATE",eventNovelLoginStatusChange:"EVENT-NOVEL-LOGIN-STATUS-CHANGE",eventRefreshShelf:"EVENT-REFRESH-SHELF",eventReaderBookContentChange:"EVENT-READER-BOOKCONTENT-CHANGE",eventAudioStatusUpdate:"EVENT-AUDIO-STATUS-UPDATE",eventAudioExitListen:"EVENT-AUDIO-EXIT-LISTEN",eventAudioListenWordUpdate:"EVENT-AUDIO-LISTEN-WORD-UPDATE",eventBookInShelfUpdate:"EVENT-BOOK-IN-SHELF-UPDATE",eventUserCenterMsgRead:"EVENT-USERCENTER-MSG-READ",eventCurrentBookAddToShelf:"EVENT-CURRENT-BOOK-ADD-TO-SHELF",eventShowSceneTaskPop:"EVENT-SHOW-SCENE-TASK-POP",eventGetCurrentPlayingInfoFinish:"EVENT-GET-CURRENT-PLAYING-INFO-FINISH",eventReaderCommentPublishSuccess:"EVENT-READER-COMMENT-PUBLISH-SUCCESS",eventReaderChangeCommentDialog:"EVENT-READER-CHANGE-COMMENT-DIALOG",eventReaderChapterDetailChange:"EVENT-READER-CHAPTER-DETAIL-CHANGE",eventBookEndSubscribe:"EVENT-READER-BOOK-END-SUBSCRIBE"}}; 
 			}); 
		define("utils/getTaskRiskParams.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../@babel/runtime/helpers/interopRequireDefault")(require("../@babel/runtime/regenerator")),r=require("../@babel/runtime/helpers/objectSpread2"),t=require("../@babel/runtime/helpers/objectWithoutProperties"),n=require("../@babel/runtime/helpers/asyncToGenerator"),i=["fingerPrint","appletsFingerprint","version","app"],a=require("./util.js").getRiskParams;module.exports=function(){return new Promise(function(){var u=n(e.default.mark((function n(u){var s,p,o,l,c,b;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a();case 2:if(e.t0=e.sent,e.t0){e.next=5;break}e.t0={};case 5:s=e.t0,p=s.fingerPrint,o=s.appletsFingerprint,l=s.version,s.app,c=t(s,i),b=p,Object.keys(s).includes("appletsFingerprint")&&(b=o),u(r({fingerprint:b,appVersion:l},c));case 10:case"end":return e.stop()}}),n)})));return function(e){return u.apply(this,arguments)}}())}; 
 			}); 
		define("utils/getToken.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("./index.js");module.exports=function(){return e().globalApp.globalData.token}; 
 			}); 
		define("utils/hashCode.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={hashCode:function(e){for(var r=5381,t=e.length,o=0;o<t;o+=1){r=(r<<5)+r+e.charCodeAt(o),r&=2147483647}return r}}; 
 			}); 
		define("utils/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var n=require("./novelData.js");function t(t){return function(n,t){var o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:function(){},r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:function(){},a="is".concat(t,"hookedByNovel"),e=n[a];if(!e){n[a]=!0;var i=n[t];n[t]=function(){for(var n=arguments.length,t=new Array(n),a=0;a<n;a++)t[a]=arguments[a];o.call.apply(o,[this].concat(t)),"function"==typeof i&&i.call.apply(i,[this].concat(t)),r.call.apply(r,[this].concat(t))}}}(t.lxSDK,"pageView",(function(){for(var t=arguments.length,o=new Array(t),r=0;r<t;r++)o[r]=arguments[r];n.latestPvArgs=o}),(function(){})),t}module.exports=function(){return t(requireMiniProgram())}; 
 			}); 
		define("utils/inviteUserTask.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../pages/welfareArea/index/utils/util.js").inviteUserTask;module.exports={reportInviteTask:function(){var t=getCurrentPages()||[],i=t[t.length-1];if(i&&i.options){var r=i.options,s=r.taskId,a=r.inviteUserId;s&&a&&e({taskId:s,inviteUserId:a})}}}; 
 			}); 
		define("utils/monitorReport.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e,t,r,i=require("../@babel/runtime/helpers/objectSpread2"),o=require("../@babel/runtime/helpers/defineProperty"),n=require("./index.js"),a="positive",u="nagtive",v="navigate",s="render",l="dubbleclick",c=(o(e={},v,2e4),o(e,s,8e3),o(e,l,500),e),f=new Map,d=new Map,p=(o(t={},s,d),o(t,v,f),t),g=(r=0,function(){return r+=1});function y(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:s;return p[e]}function h(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:s;return c[e]}function m(e){for(var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=y(t.type),i=r?[r]:[d,f],o=0;o<i.length;o+=1)for(var n=i[o],a=Array.from(n.keys()),u=0;u<a.length;u+=1){var v=n.get(a[u]);if(v&&v.key===e)return a[u]}}function b(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},i=n()||{},o=i.owl;o&&e&&(r.appType="group",o.setMetric(e,t,r))}function k(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=t.val,o=t.set,n=t.timeout,v=t.behavior,s=void 0===v?a:v,l=t.time,c=void 0===l?Date.now():l,p=t.type,g=void 0===p?"all":p;"string"==typeof e&&(e=m(e,{type:g}));var h=o||y(g),k=h||[d,f].find((function(t){return t.has(e)})),w=r;if(k&&k.get(e)){var A=k&&k.get(e);if("number"!=typeof w)if(s===a){var T=c-A.startTime>(n||A.timeout);w=T?0:1,A.tags=i(i({},A.tags||{}),{},{behaviorResult:T?"positive-timeout":"positive"})}else s===u&&0===(w=c-A.startTime>(n||A.timeout)?0:null)&&(A.tags=i(i({},A.tags||{}),{},{behaviorResult:"nagtive-timeout"}));"number"==typeof w?(b(A.key,w,A.tags),k.delete(e)):void 0===w&&k.delete(e)}}function w(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=Date.now(),r=e.val,i=e.behavior,o=e.timeout,n=e.type,a=void 0===n?"all":n,u=y(a),v=u?[u]:[d,f];v.forEach((function(e){Array.from(e.keys()).forEach((function(n){return k(n,{time:t,behavior:i,set:e,val:r,timeout:o})}))}))}function A(e,t){return e===v&&t.size>0&&w({type:e,behavior:u,timeout:c[l]}),!0}function T(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=t.tags,i=t.type,o=void 0===i?s:i,n=t.startTime,a=void 0===n?Date.now():n,u=t.timeout;u=u||h(o);var v=y(o);if(A(o,v)){var l=g();return v.set(l,{key:e,timeout:u,startTime:a,tags:r}),{id:l,type:o,key:e}}return{}}module.exports={reportAction:b,recordAction:T,recordActionMult:function(e){var t=Date.now(),r={};return e.forEach((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=e.key,o=e.type,n=e.tags,a=T(i,{startTime:t,type:o,tags:n});r[i]=a})),r},reduceAction:k,reduceActionMult:w,pageHideReduce:function(){w({type:s,behavior:u}),w({type:v,behavior:a})}}; 
 			}); 
		define("utils/navigator.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../@babel/runtime/helpers/interopRequireDefault")(require("../@babel/runtime/regenerator")),t=require("../@babel/runtime/helpers/asyncToGenerator"),r=require("./novelData.js"),a=require("./index.js");function n(){return new Promise((function(e){var t=a().globalApp;t.getSysInfo((function(a){var n=t&&t.getMenuRect(a),i=a.statusBarHeight,u=void 0===i?0:i,s={navHeight:2*(n.top-u)+n.height+u,menuHeight:n.height,menuTop:n.top,hasInited:!0,statusBarHeight:u};r.navigatorHeight=s,e(s)}))}))}function i(){return(i=t(e.default.mark((function t(r){var a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!r||r.data.hasInited){e.next=5;break}return e.next=3,n();case 3:a=e.sent,r.setData&&r.setData(a);case 5:case"end":return e.stop()}}),t)})))).apply(this,arguments)}module.exports={getNavigatorHeight:function(){return Object.assign({hasInited:!1,navHeight:0,menuHeight:0,menuTop:0,statusBarHeight:0},r.navigatorHeight||{})},refreshNavigatorHeight:n,quickSetNavigator:function(e){return i.apply(this,arguments)}}; 
 			}); 
		define("utils/novelComponent.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../@babel/runtime/helpers/interopRequireDefault")(require("../@babel/runtime/regenerator")),t=require("../@babel/runtime/helpers/asyncToGenerator"),n=require("./novelLogin.js"),r=n.novelCheckLogin,i=n.novelGetUUID,o=["created","attached","ready","moved","detached","error"];function a(){return s.apply(this,arguments)}function s(){return(s=t(e.default.mark((function t(){var n,i,o;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.novelComponentAttachFinished){e.next=2;break}return e.abrupt("return");case 2:return n=this.token,e.next=5,r();case 5:i=e.sent,(o=i.token)!==n&&(this.token=o,"function"==typeof this.onLoginStatusChange&&this.onLoginStatusChange(o,n));case 8:case"end":return e.stop()}}),t,this)})))).apply(this,arguments)}function u(){return c.apply(this,arguments)}function c(){return(c=t(e.default.mark((function t(){var n,o,a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r();case 2:return n=e.sent,(o=n.token)&&(this.token=o),e.next=7,i();case 7:(a=e.sent)&&(this.uuid=a);case 9:case"end":return e.stop()}}),t,this)})))).apply(this,arguments)}module.exports=function(n){return function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.lifetimes||(e.lifetimes={}),o.forEach((function(t){e[t]&&!e.lifetimes[t]&&(e.lifetimes[t]=e[t]),delete e[t]}))}(n),function(n,r,i){n.lifetimes||(n.lifetimes={});var o=n.lifetimes[r];n.lifetimes[r]="function"==typeof o?function(){var n=t(e.default.mark((function t(){var n,r,a,s=arguments;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.call(this);case 2:for(n=s.length,r=new Array(n),a=0;a<n;a++)r[a]=s[a];o.call.apply(o,[this].concat(r));case 4:case"end":return e.stop()}}),t,this)})));return function(){return n.apply(this,arguments)}}():i}(n,"attached",(function(){this.novelComponentAttachFinished=!0})),n&&n.methods&&!n.methods.initNovelUserInfo&&(n.methods.initNovelUserInfo=u),n&&n.methods&&!n.methods.checkLoginStatusChange&&(n.methods.checkLoginStatusChange=a),Component(n)}; 
 			}); 
		define("utils/novelData.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={}; 
 			}); 
		define("utils/novelLogin.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e,n=require("../@babel/runtime/helpers/interopRequireDefault")(require("../@babel/runtime/regenerator")),t=require("../@babel/runtime/helpers/asyncToGenerator"),o=require("../@babel/runtime/helpers/objectSpread2"),r=require("./constants.js").channel,i=require("./index.js"),a=require("./util.js"),u=a.sendLxReport,l=a.eventStore,c=a.EVENT_CONSTANTS,s="undefined"!=typeof mmp,v=10,f=11,d=12,g="".concat("https://web.meituan.com/","novel/login/syncInfo"),p=!0,b=function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];p=e},m=function(e){var n=e||{},t=n.status,r=n.loginValLab;u({method:"MV",bid:"b_mtnovel_nhgodaoc_mv",valLab:o({status:t},void 0===r?{}:r),cid:"c_mtnovel_2d2ko3q9"})},h=function(){var e=(i().globalApp||{}).globalData,n=e.systemInfo;n||(n=wx.getSystemInfoSync()||{});var t=n.app||e.appName;return s||(t=t?"wx_".concat(t):"wx"),t},k=function(e){if("yx"===r)return Promise.resolve();var n=e||{},t=n.bookId,o=n.token,a=n.uuid;return o&&a?new Promise((function(e){var n=i().wx,r=t?{bookViewId:t}:{};n.request({url:g,data:r,header:{token:o,uuid:a,appType:h()},complete:function(){e()}})})):Promise.resolve()},I=function(){var e=t(n.default.mark((function e(){var t,o,r,a;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=i(),o=t.reLoginInMMP,r=t.reLoginInWx,a=s?o:r,n=void 0,(n=i().globalApp)&&n.globalData&&delete n.globalData.token,e.abrupt("return",new Promise((function(e){a().then((function(n){n&&b(!0),e(n)})).catch((function(){e()}))})));case 4:case"end":return e.stop()}var n}),e)})));return function(){return e.apply(this,arguments)}}();module.exports={novelLogin:function(n){if(e)return e;var t=n||{},o=t.waitAsync,r=void 0!==o&&o,a=t.currentBookId,u=t.userLoginReport,g=void 0!==u&&u,h=t.loginValLab;return e=new Promise((function(n){var t=i(),o=t.getTokenInMMP,u=t.getTokenInWx,I=t.reLoginInMMP,L=t.reLoginInWx,w=s?o:u;p||(w=s?I:L),g&&m({status:v,loginValLab:h});var x=(i().globalApp||{}).globalData||{},y=x.token,T=x.uuid;w().then((function(t){t&&b(!0),t!==y?(r||(n(t),l.emit(c.eventNovelLoginStatusChange)),k({token:t,uuid:T,bookId:a}).then((function(){n(t),l.emit(c.eventNovelLoginStatusChange)}))):n(t),e=void 0,g&&m({status:t?f:d,loginValLab:h})})).catch((function(){n(),e=void 0,g&&m({status:d,loginValLab:h})}))}))},novelCheckLogin:function(){return new Promise((function(e){var n=((i().globalApp||{}).globalData||{}).token;n?e({token:n&&p?n:void 0,isUserLogin:!!n,isTokenValid:p}):new Promise((function(e){var n=i(),t=n.getTokenSilentInMMP,o=n.getTokenSilentInWx;(s?t:o)().then((function(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e(n)})).catch((function(){e({})}))})).then((function(n){var t=(n||{}).token;e({token:t&&p?t:void 0,isUserLogin:!!t&&p,isTokenValid:p})})).catch((function(){e({})}))}))},novelRelogin:I,setTokenStatus:b,syncUserInfo:k,novelGetUUID:function(){var e=i().globalApp,n=(void 0===e?{}:e)||{},t=n.getUUID,o=n.getOpenId,r=n.globalData||{},a=r.uuid,u=r.openId;if(s&&a)return a;if(!s&&u)return u;var l=s?t:o;return"function"==typeof l?l().catch((function(){})):void 0}}; 
 			}); 
		define("utils/novelNavigation.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("./util.js"),n=e.getFullPagePath,r=e.errorReport,t=e.getCurrentPageUrl,o="undefined"!=typeof mmp,i=function(e){return!(!e||"string"!=typeof e)&&(e.indexOf("pages/reader/index")>-1||e.indexOf("plugin://novel/reader")>-1)};module.exports={novelNavigateTo:function(e){var n=(e||{}).url,r=getCurrentPages()||[],t=0;r.forEach((function(e){var n=(e||{}).route;i(void 0===n?"":n)&&(t+=1)})),t>=3&&i(n)?wx.redirectTo(e):wx.navigateTo(e)},jumpToReader:function(e){if((e||{}).bookId){var r=n(o?"/pages/reader/index":"plugin://novel/reader",e);wx.navigateTo({url:r})}},novelOpenLink:function(e){var n=e||{},i=n.url,a=n.fail,u=n.success;e&&i&&(e.success=function(e){"function"==typeof u&&u.call(this,e)},e.fail=function(e){"function"==typeof a&&a.call(this,e),r({sec_category:"免费小说-路由跳转-外部链接跳转失败",content:{targetUrl:i,errMsg:e},pageUrl:t()})},o?wx.openLink(e):wx.navigateTo(e))}}; 
 			}); 
		define("utils/novelPage.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../@babel/runtime/helpers/interopRequireDefault")(require("../@babel/runtime/regenerator")),t=require("../@babel/runtime/helpers/objectSpread2"),n=require("../@babel/runtime/helpers/objectWithoutProperties"),r=require("../@babel/runtime/helpers/slicedToArray"),i=require("../@babel/runtime/helpers/asyncToGenerator"),o=["tag"],a=require("./novelData.js"),u=require("./novelLogin.js"),c=u.novelCheckLogin,s=u.novelGetUUID,l=u.syncUserInfo,f=require("./util.js"),h=f.sendLxReport,p=f.autoReportPdPvOn12PM;function v(e){var t=e||{},n=t.novelScene,r=void 0===n?"":n,i=t.from,o=void 0===i?"":i;r&&(a.novelScene=r),o&&(a.from=o),this.novelScene=a.novelScene,this.from=a.from,e&&(e.novelScene=a.novelScene)}function d(){return g.apply(this,arguments)}function g(){return(g=i(e.default.mark((function t(){var n,r,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.novelFirstOnShowFinished){e.next=2;break}return e.abrupt("return");case 2:return n=this.token,e.next=5,c();case 5:if(r=e.sent,(i=r.token)===n){e.next=12;break}if(this.token=i,"function"!=typeof this.onLoginStatusChange){e.next=12;break}return e.next=12,this.onLoginStatusChange(i,n);case 12:case"end":return e.stop()}}),t,this)})))).apply(this,arguments)}function b(){return m.apply(this,arguments)}function m(){return(m=i(e.default.mark((function t(){var n,r,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,c();case 2:return n=e.sent,(r=n.token)&&(this.token=r),e.next=7,s();case 7:(i=e.sent)&&(this.uuid=i);case 9:case"end":return e.stop()}}),t,this)})))).apply(this,arguments)}function x(e){return y.apply(this,arguments)}function y(){return(y=i(e.default.mark((function t(n){var r,i,o;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!(n||{}).fromLoginPage){e.next=10;break}return e.next=4,c();case 4:return r=e.sent,i=r.token,e.next=8,s();case 8:o=e.sent,l({token:i,uuid:o});case 10:case"end":return e.stop()}}),t)})))).apply(this,arguments)}function k(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:function(){},r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:function(){},i=e[t];e[t]=function(){for(var e=arguments.length,t=new Array(e),o=0;o<e;o++)t[o]=arguments[o];n.call.apply(n,[this].concat(t)),"function"==typeof i&&i.call.apply(i,[this].concat(t)),r.call.apply(r,[this].concat(t))}}module.exports=function(e){var i,a;return k(e,"onLoad",(function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];v.call.apply(v,[this].concat(t)),x.call.apply(x,[this].concat(t))})),k(e,"onShow",(function(){}),(function(){this.novelFirstOnShowFinished=!0,clearTimeout(i),clearTimeout(a);var e=p(),t=r(e,2),n=t[0],o=t[1];i=n,a=o})),k(e,"onHide",(function(){}),(function(){clearTimeout(i),clearTimeout(a)})),e.triggerLxReport||(e.triggerLxReport=function(e){var r=(e||{}).detail,i=r||{},a=i.tag,u=n(i,o);if(a){var c=t(t({},a),{},{ctx:this});h(t({tag:c},u))}else h(r)}),e&&!e.initNovelUserInfo&&(e.initNovelUserInfo=b),e&&!e.checkLoginStatusChange&&(e.checkLoginStatusChange=d),Page(e)}; 
 			}); 
		define("utils/object.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={safeGet:function(t,e,r){for(var i=t,n=(e||"").split("."),o=0;o<n.length;o+=1){if(!i)return r;i=i[n[o]]}return void 0===i?r:i}}; 
 			}); 
		define("utils/readingRecord.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={setReadingBook:function(){},getReadingBook:function(){},clearReadingBook:function(){},setReaderBackSign:function(){},getReaderBackSign:function(){}}; 
 			}); 
		define("utils/reportPagePoint.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={setLxReportParams:function(){},lxReportScriptExecStart:function(){},lxReportPageRenderEnd:function(){}}; 
 			}); 
		define("utils/request.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../@babel/runtime/helpers/interopRequireDefault")(require("../@babel/runtime/regenerator")),r=require("../@babel/runtime/helpers/asyncToGenerator");require("../@babel/runtime/helpers/Objectentries");var t,n=require("../@babel/runtime/helpers/slicedToArray"),a=require("../@babel/runtime/helpers/typeof"),o=require("./index.js"),i=require("./getToken.js"),u=require("./novelData.js"),c=require("./constants.js").NOVEL_VERSION,s=require("./novelLogin.js").setTokenStatus,l="undefined"!=typeof mmp,p="group_wx";function d(e,r,t){var n=a(t);"number"!==n&&"string"!==n||(e[r]=t)}function f(e,r){var s=o(),f=s.globalApp,v=void 0===f?{}:f,b=s.citySDK,h=v.globalData,y=void 0===h?{}:h,m={};if(d(m,"token",i()),d(m,"uuid",l?y.uuid:y.openId),!t){var q=y.systemInfo;q||(q=wx.getSystemInfoSync()||{});var g=q.app||y.appName;l||(g=g?"wx_".concat(g):"wx"),g||(g=p),t={appType:g,clientType:(q.platform||"").toLowerCase()}}if(d(m,"appType",t.appType),r){var j=b.localCity();"object"===a(j)&&(d(m,"cityId",j.id),d(m,"lat",j.lat),d(m,"lng",j.lng)),d(m,"clientType",t.clientType),d(m,"clientVersion",c),l||d(m,"clientversion",c),d(m,"novelScene",u.novelScene),u.adBookId&&d(m,"adBookId",u.adBookId)}e.header&&"object"===a(e.header)?(Object.entries(e.header).forEach((function(r){var t=n(r,2),a=t[0];void 0===t[1]&&delete e.header[a]})),e.header=Object.assign(m,e.header)):e.header=m}function v(e){var r=e.data;"object"===a(r)&&Object.entries(r).forEach((function(e){var t=n(e,2),a=t[0];void 0===t[1]&&delete r[a]}))}function b(e){var r=this,t=e||{},n=t.header,a=t.success,o=(n||{}).token;e.success=function(e){var t=((e||{}).data||{}).code;o&&3===t&&"function"==typeof s&&s(!1),"function"==typeof a&&a.call(r,e)}}function h(){return(h=r(e.default.mark((function r(){var t,n,a,i,u,c,s,l=arguments;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=l.length>0&&void 0!==l[0]?l[0]:{},n=l.length>1&&void 0!==l[1]?l[1]:{},a=n.needCommonParam,i=void 0!==a&&a,u=o(),c=u.wx,s=u.perfRequest,f(t,i),v(t),b(t),!s){e.next=8;break}return e.abrupt("return",s(t,c.request));case 8:return e.abrupt("return",c.request(t));case 9:case"end":return e.stop()}}),r)})))).apply(this,arguments)}module.exports=function(){return h.apply(this,arguments)}; 
 			}); 
		define("utils/scene-task.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={reportSceneTask:function(){return Promise.resolve(!1)},checkAndReportTask:function(){},checkModalState:function(){return!1},updateModalStateStorage:function(){},showSceneTaskModal:function(){return Promise.resolve()},closeSceneTaskModal:function(){},closeSceneTaskTimer:function(){}}; 
 			}); 
		define("utils/storage.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={setStorage:function(e,t){wx.setStorage({key:e,data:t}),wx.setSharedStorage&&wx.setSharedStorage({key:e,data:t})},getStorage:function(e){return new Promise((function(t,a){var r;try{var S=wx.getStorageSync(e);if(wx.getSharedStorageSync){var o=wx.getSharedStorageSync(e);S&&o?r=S:S&&!o?(r=S,wx.setSharedStorage({key:e,data:r})):!S&&o?(r=o,wx.setStorage({key:e,data:r})):S||o||(r=void 0)}else r=S;t(r)}catch(e){a()}}))}}; 
 			}); 
		define("utils/string.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={introContentHandle:function(r){return r?r.replace(/\n/g,"").replace(/\u21b5/g,"").replace(/\u3000/g,"").replace(/^\s+/,"").replace(/\s+/g," "):r},groupByUUID:function(r,e){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:16;if(!r||r.length<2)return!1;var t=r.substring(r.length-2),u=parseInt(t,n);return u%100<=e},transformVariable:function(r){return r?r.split("-").map((function(r,e){return 0===e?r:function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return r.charAt(0).toUpperCase()+r.slice(1)}(r)})).join(""):r},isSpaceStr:function(r){return/^\s+$/.test(r)}}; 
 			}); 
		define("utils/subscribe.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../@babel/runtime/helpers/interopRequireDefault")(require("../@babel/runtime/regenerator")),t=require("../@babel/runtime/helpers/asyncToGenerator"),n=require("../@babel/runtime/helpers/objectSpread2"),r=require("./constants.js").SUBS_SCENE,a=require("./index.js"),u=require("./request.js"),o=require("./util.js"),i=o.formatTime,c=o.sendLxReport,s=o.errorReport,p=[{pushScene:r.ACTIVITY,templateId:"fj6Z7QjPPvNVFOZwGaY9RElqkK9EwAVjzzh7ihkA3CE"},{pushScene:r.NOVEL_UPDATE,templateId:"nVf1WF2NS24XPdCvbvzNmQqDx1HNV2dREGiQWdVyqGw"},{pushScene:r.SIGN_REMIND,templateId:"oiy8aKLjwuhOMLGOtIy-fqA0aN4PI8KIFWhNot3GSLU"}],l="b_mtnovel_xp3wj2ot_mv",m="b_mtnovel_xp3wj2ot_mc",d="b_mtnovel_nqfogn44_mv",b="b_mtnovel_nqfogn44_mc",f="c_mtnovel_qno56p05",h="c_mtnovel_nztcclp6",v=function(e){try{return wx.getStorageSync("novelSubscribeTime")!==e}catch(e){return!1}},S=function(e){wx.setStorage({key:"novelSubscribeTime",data:e})},_=function(e){var t=[];p.forEach((function(n){"accept"===e[n.templateId]&&t.push(n.pushScene)})),t.length>0&&u({url:"".concat("https://web.meituan.com/","novel/push/wechat/subscribe"),method:"POST",data:{pushScenesList:t}})};module.exports={requestSubscription:function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],u=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",q=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"",g=q?h:f,I=q?d:l,w=q?b:m,x={pageinfo:o,type:u};return q&&(x=n(n({},x),{},{org:q})),new Promise(function(){var l=t(e.default.mark((function t(l){var m,d,b,f;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!("undefined"!=typeof mmp)){e.next=3;break}return e.abrupt("return",l());case 3:if(m=i(new Date,"-"),!v(m)){e.next=12;break}S(m),d=[],b=r.map((function(e){var t="";return p.forEach((function(n){n.pushScene===e&&(t=n.templateId)})),t})),f=a(),f.wx.requestSubscribeMessage({tmplIds:b,_bizType:"2302",_scenesType:"XiaoshuoSign20230426,Xiaoshuo2022112801,Xiaoshuo2022112802",success:function(e){l();var t=e||{};_(t);d=p.map((function(e){return{templateId:e.templateId,accept:"accept"===t[e.templateId]?1:0}})),x=n(n({},x),{},{status:d}),c({method:"MC",bid:w,valLab:x,cid:g})},fail:function(e){x=n(n({},x),{},{status:[]}),l(),s({sec_category:"免费小说-阅读器页-订阅消息api调用失败",content:{novelScene:o,from:u,templateIdList:b,errMsg:e}})},complete:function(){c({method:"MV",bid:I,valLab:x,cid:g})}}),e.next=13;break;case 12:return e.abrupt("return",l());case 13:case"end":return e.stop()}}),t)})));return function(e){return l.apply(this,arguments)}}())}}; 
 			}); 
		define("utils/tabManager.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e,n,r=require("../@babel/runtime/helpers/interopRequireDefault")(require("../@babel/runtime/regenerator")),t=require("../@babel/runtime/helpers/asyncToGenerator"),a=require("../@babel/runtime/helpers/objectSpread2"),o=require("./request.js"),c=require("./util.js"),i=c.sendLxReport,u=c.eventStore,s=c.EVENT_CONSTANTS,f=c.errorReport,p=c.getCurrentPageUrl,l=require("./constants.js"),d=l.TAB_PAGE_PATH_LIST,b=l.channel,h="https://web.meituan.com/",g="".concat(h,"novel/homepage/menu"),m="".concat(h,"novel/homepage/menu/corner/query"),v="".concat(h,"novel/homepage/menu/corner/click"),T="undefined"!=typeof mmp,y={BOOKSTORE:1,WELFARE:2,BOOKSHELF:3,USERCENTER:4},x=[{id:y.BOOKSTORE,name:"书城",icon:"https://p0.meituan.net/novel/b4c363be4186499b9476f0f32fc07a521304.png",selectedIcon:"https://p0.meituan.net/novel/69df9735440d9e4b2a573f153fadecf01364.png",pagePath:T?"/pages/index/index":"plugin://novel/index",routeSuffix:"/pages/index/index",cornerIcon:"",cornerIconType:"",showCornerIcon:!1},{id:y.WELFARE,name:"赚钱",icon:"https://p0.meituan.net/novel/7b62114d7e73503f32a8682abfc6c48a2761.png",selectedIcon:"https://p1.meituan.net/novel/6751ced3817a3ca313965329f4af77fc3085.png",pagePath:T?"/pages/welfareArea/index/index":"plugin://novel/welfareArea/index",routeSuffix:"/pages/welfareArea/index/index",cornerIcon:"",cornerIconType:"",showCornerIcon:!1},{id:y.BOOKSHELF,name:"书架",icon:"https://p0.meituan.net/novel/078278e03e353d514b564520b9c651e31976.png",selectedIcon:"https://p1.meituan.net/novel/068c506517c04a0c5bb9a1ebb213770f2098.png",pagePath:T?"/pages/bookShelf/index":"plugin://novel/bookShelf",routeSuffix:"/pages/bookShelf/index",cornerIcon:"",cornerIconType:"",showCornerIcon:!1}],S=["name","icon","selectedIcon","pagePath","routeSuffix"],I=!1,A=!1;"wx"!==b&&x.push({id:y.USERCENTER,name:"我的",icon:"https://p0.meituan.net/novel/46563a4aef6a484015b3884b8e28b46d2029.png",selectedIcon:"https://p0.meituan.net/novel/2cc4559cb252225f87c748ac697b5b012101.png",pagePath:T?"/pages/userCenter/index":"plugin://novel/userCenter",routeSuffix:"/pages/userCenter/index",cornerIcon:"",cornerIconType:"",showCornerIcon:!1});var w=function(e){return!(!e||"string"!=typeof e)&&d.find((function(n){return e.startsWith(n)}))},C=function(e){return e&&Array.isArray(e)?e.filter((function(e){return function(e){var n=e||{},r=n.id,t=n.name,a=n.icon,o=n.selectedIcon,c=n.pagePath,i=n.routeSuffix;return!!(r&&t&&a&&o&&c&&w(c)&&i)}(e)})):x},P=function(){return new Promise((function(e){return o({url:g,success:function(n){var r,t=(n||{}).data,a=t||{},o=a.code,c=a.data,i=(c||{}).tabList;0===o&&c&&Array.isArray(i)?(i=C(i),!(r=i)||!Array.isArray(r)||r.length<2?i=x:function(e){Array.isArray(e)&&e.forEach((function(e){e.showCornerIcon=!!e.cornerIcon}))}(i),e({tabList:i,shouldUpdate:!0})):(e({tabList:x,shouldUpdate:!0}),f({sec_category:"免费小说-底tab-后端下发tab接口请求失败",content:t,pageUrl:p()}))},fail:function(){e({tabList:x,shouldUpdate:!0})}},{needCommonParam:!0})}))},E=function(e){var n=e;return e&&Array.isArray(e)||(n=x),n.map((function(e){return a({},e)}))},_=function(){var n=t(r.default.mark((function n(){var t,a;return r.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(!e){n.next=2;break}return n.abrupt("return",E(e));case 2:return n.next=4,P();case 4:return t=n.sent,a=t.tabList,t.shouldUpdate&&(e=a),n.abrupt("return",E(a));case 9:case"end":return n.stop()}}),n)})));return function(){return n.apply(this,arguments)}}(),L=function(e,n){return"string"==typeof e&&"string"==typeof n&&-1!==n.search(e)},k=function(){I&&(I=!1),e&&(e=void 0),n&&(n={})},q=function(){var e=t(r.default.mark((function e(){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return k(),e.next=3,_();case 3:u.emit(s.eventTabBarChange);case 4:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}();module.exports={getTabList:_,novelSwitchTab:function(e){var n=e||{},r=n.url,t=n.fail;e&&r&&(e.fail=function(e){"function"==typeof t&&t.call(this,e),f({sec_category:"免费小说-路由跳转-tab页跳转失败",content:{targetUrl:r,errMsg:e},pageUrl:p()})},w(r)?T?wx.switchTab(e):wx.reLaunch(e):wx.navigateTo(e))},isTabPage:w,isCurrentTab:L,reportTabMV:function(r){I||e&&Array.isArray(e)&&(I=!0,e.forEach((function(e){var t=e||{},a=t.id,o=t.name,c=t.routeSuffix,u=n&&n[a]?n[a]:{};i({method:"MV",bid:"b_mtnovel_sllltm9d_mv",valLab:{title:o,status:L(c,r)?"选中":"未选中",sub_title:u.cornerType||"无角标"},cid:"c_mtnovel_ht799rn0"})})))},resetTabStatus:k,clearCornerData:function(r){e&&Array.isArray(e)&&(e.find((function(e){return(e||{}).id===r}))&&n&&n[r]&&(delete n[r],u.emit(s.eventTabBarChange)))},isTabListDifferent:function(e,n){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:S;return!(e&&n&&Array.isArray(e)&&Array.isArray(n))||(e.length!==n.length||e.some((function(e,t){var a=n[t]||{};return r.some((function(n){return!e||!a||e[n]!==a[n]}))})))},refreshTabList:q,requestTabCornerData:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return!e&&n?Promise.resolve(n):new Promise((function(e,r){o({url:m,success:function(t){var a=(t||{}).data,o=(a=void 0===a?{}:a).code,c=a.data,i=(c||{}).cornerIconList,u=void 0===i?[]:i;0===o&&c||r("请求状态不为0或请求无数据，code: ".concat(o));var s={};u.forEach((function(e){var n=e.cornerIconShowContent;s[e.menuTabId]={cornerType:e.cornerIconShowType,cornerIcon:e.cornerIconShowPic,cornerText:n&&n.length>3?n.substring(0,3):n}})),n=s,e(s)},fail:function(e){r(e)}})}),{needCommonParam:!0})},requestTabClick:function(e){return new Promise((function(n){return o({url:v,method:"POST",data:e,success:function(e){var r=(e||{}).data;0!==(r||{}).code?(n(),f({sec_category:"免费小说-底tab-上报TabClick失败",content:r,pageUrl:p()})):n()},fail:function(e){f({sec_category:"免费小说-底tab-上报TabClick失败",content:e.msg||e.message||"请求失败",pageUrl:p()}),n()}},{needCommonParam:!0})}))},TAB_ID_MAP:y,TAB_DIFF_KEY:["name","icon","selectedIcon","pagePath","routeSuffix","cornerIcon","cornerType","cornerText"],getSceneTaskPopState:function(){return A},changeSceneTaskPopState:function(e){A=e}}; 
 			}); 
		define("utils/transBookStruct.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../@babel/runtime/helpers/objectSpread2");function e(t){var e=t.chapterName,n=t.chapterContent,r=0;return{title:{text:e},paragraphs:(n||"").split("\n\n").map((function(t){return r+=t.length,{text:t}})),wordCount:r}}module.exports={ttsSentenceToOld:function(e){var n=e.title,r=e.paragraphs,a=[];return a.push(t(t({},n),{},{isTitle:!0})),(r||[]).reduce((function(t,e){var n=e.sentences,r=void 0===n?[]:n,a=r.length-1;return r.forEach((function(e,n){var r=e.text,o=e.begin,c=e.end;t.push({text:n===a?"".concat(r,"\n\n"):r,begin:o,end:c})})),t}),a),{sentences:a}},oldTtsToParagraph:function(t){var n=t.sentences,r="",a="";return(n||[]).forEach((function(t){var e=t||{},n=e.text;e.isTitle?r+=n:a+=n})),e({chapterName:r,chapterContent:a,wordCount:a.length})},contentToOld:function(t){var e=t.title,n=t.paragraphs,r=t.wordCount,a=void 0===r?0:r,o=(e||{}).text;return{chapterName:void 0===o?"":o,chapterContent:(n||[]).reduce((function(t,e){var n=(e||{}).text,r=void 0===n?"":n;return"".concat(t).concat(r,"\n\n")}),""),wordCount:a}},contentToNew:e,newTtsToParagraph:function(t){var e=t.title,n=t.paragraphs,r=t.wordCount,a=0;return{title:e,paragraphs:(n||[]).map((function(t){var e=t.id,n=t.sentences.reduce((function(t,e){var n=e.text;return"".concat(t).concat(n)}),"");return a+=n.length,{id:e,text:n}})),wordCount:r||a}}}; 
 			}); 
		define("utils/userCategory.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("./request.js"),o=require("./index.js"),t={};module.exports={USER_CATEGORY_SCENE_MAP:{WELFARE_SCENE:1,NOT_AUTO_PLAY_AUDIO_SCENE:3},requestUserCategory:function(n){var a=(o().globalApp||{}).globalData.token?"login":"unlogin",r="".concat(a,"_").concat(n);return new Promise((function(o){void 0===t[r]?e({url:"".concat("https://web.meituan.com/").concat("novel/user/userCategory"),data:{sceneId:n},method:"GET",success:function(e){var n=e&&e.data||{},a=n.code,c=n.data;0===a&&c?(t[r]=c,o(c)):o({})},fail:function(){o({})}},{needCommonParam:!0}):o(t[r])}))}}; 
 			}); 
		define("utils/util.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../@babel/runtime/helpers/interopRequireDefault"),t=require("../@babel/runtime/helpers/objectWithoutProperties"),r=e(require("../@babel/runtime/regenerator")),n=require("../@babel/runtime/helpers/asyncToGenerator"),o=require("../@babel/runtime/helpers/toConsumableArray"),i=require("../@babel/runtime/helpers/objectSpread2");require("../@babel/runtime/helpers/Arrayincludes");var a=require("../@babel/runtime/helpers/typeof"),u=require("../@babel/runtime/helpers/slicedToArray");require("../@babel/runtime/helpers/Objectentries");var c,s=["fingerPrint","appletsFingerprint","version","app"],p=require("./index.js"),f=require("./getEvent.js"),l=f.getEvent,g=f.EVENT_CONSTANTS,v=require("./novelData.js"),h=require("./constants.js"),d=h.channel,m=h.FLOOR_CHANNEL_ID,y=function(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];return c&&e?c:c=wx.getSystemInfoSync()};function b(e){try{return JSON.stringify(e)}catch(e){return"数据异常，JSON.stringify 处理失败"}}var P=function(e){return e<10?"0".concat(e):e};function w(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=Object.entries(t),n=[],o="";return r.forEach((function(e){var t=u(e,2),r=t[0],o=t[1],i=a(o);"string"!==i&&"number"!==i||n.push("".concat(r,"=").concat(o))})),n.length&&(o=n.join("&"),e.includes("?")?e.endsWith("?")||(o="&".concat(o)):o="?".concat(o)),"".concat(e).concat(o)}var x=function(){var e="undefined"!=typeof mmp,t=getCurrentPages(),r=t[t.length-1]||{},n=r.options,o=void 0===n?{}:n,i=r.route,a=void 0===i?"unknown":i,u=a;return e&&a&&!a.startsWith("/")&&(u="/".concat(a)),{route:u,options:o}},S=function(){var e=n(r.default.mark((function e(){var t,n,o,i,a,u,c,s,f,l,g,v,h,d,m,b,P,w,x,S,T;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=p(),n=t.globalApp,o=t.fingerSDK,i=(n||{}).globalData,a="undefined"!=typeof mmp,u="groupTurbo"===y().app,a){e.next=12;break}if(s=(c=i||{}).appid,f=c.uuid,l=c.openId,g=c.openIdCipher,v="",!o||!o.g||"function"!=typeof o.g){e.next=11;break}return e.next=10,new Promise((function(e){o.g((function(t){e(t)}))}));case 10:v=e.sent;case 11:return e.abrupt("return",{uuid:f,appid:s,openid:l,expoId:g,appletsFingerprint:v,platform:13});case 12:return d=(h=i||{}).uuid,m=h.systemInfo,P=(b=m||{}).appVersion,w=b.system,S=4,(x=void 0===w?"":w)&&x.startsWith("iOS")&&(S=5),e.next=18,new Promise((function(e){mmp.getRiskControlFingerprint({success:function(t){var r=(t||{}).fingerprint;e(r)},fail:function(){e("")}})}));case 18:return T=e.sent,e.abrupt("return",{uuid:d,app:u?113:0,version:P,platform:S,fingerPrint:T});case 20:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}();module.exports={imageUrlFormat:function(e,t,r){var n,o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:1,i=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1;try{n=y().pixelRatio||2}catch(e){}if(!n)return e;if(!e)return"";if(!t||!r)return e;if(t=Math.floor(t*n),r=Math.floor(r*n),-1===e.indexOf("@"))return"".concat(e,"@").concat(t,"w_").concat(r,"h_").concat(o,"e_").concat(i,"c");var a=e.split("@")[0];return"".concat(a,"@").concat(t,"w_").concat(r,"h_").concat(o,"e_").concat(i,"c")},timestampFormat:function(e){if(e){var t=new Date(e);if(isNaN(t.getDate()))return"";var r=t.getFullYear(),n=P(t.getMonth()+1),o=P(t.getDate()),i=P(t.getHours()),a=P(t.getMinutes());return"".concat(r,".").concat(n,".").concat(o," ").concat(i,":").concat(a)}return""},debounce:function(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:50;if("function"!=typeof e)return e;if("function"!=typeof t)return function(){};var n=null;return function(){for(var o=this,i=arguments.length,a=new Array(i),u=0;u<i;u++)a[u]=arguments[u];clearTimeout(n),t.apply(this,a),n=setTimeout((function(){e.apply(o,a)}),r)}},throttle:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:300,r=0;function n(){var n=this,o=Date.now();if(o-r>t){r=o;for(var i=arguments.length,a=new Array(i),u=0;u<i;u++)a[u]=arguments[u];e.apply(n,a)}}return n},redirectToLoginPage:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.pagePath;t&&wx.redirectTo({url:"/free-novel/pages/login?pagePath=".concat(encodeURIComponent(t))})},formatHeat:function(e){if(!isNaN(e)){var t=Math.round(e/1e4);return t<1&&(t=1),t}return 1},formatScore:function(e){if(!isNaN(e)){var t=Math.abs(e%10).toFixed(1);return(t<7.9||t>9.9)&&(t=7.9),t}return 7.9},getFullPagePath:w,sendLxReport:function(e){var t=p().lxSDK,r=e||{},n=r.method,o=r.bid,a=r.valLab,u=void 0===a?{}:a,c=r.tag,s=r.cid,f=(v||{}).novelScene,l={};if("PV"===n){var g=(u||{}).custom;l={custom:i({pageinfo:f},void 0===g?{}:g)},"mt"===d&&(l.custom.pt_channel_pv_first=m)}else l=i({pageinfo:f},u);if(t&&n)switch(n){case"PV":t.pageView(s,l,{category:"mtnovel"});break;case"MC":if(c){var h=c||{},y=h.ctx,b=h.key,P=h.value;P&&s&&P[s]&&(P[s].pageinfo=f),y&&t.clearTag(y),t.setTagWithCtx(y,b,P)}t.moduleClick(o,l,{cid:s,category:"mtnovel"});break;case"MV":t.moduleView(o,l,{cid:s,category:"mtnovel"});break;case"PD":t.pageDisappear(l)}},getSystemInfoSync:y,errorReport:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.sec_category,r=e.content,n=e.pageUrl,o=e.level,i=void 0===o?"info":o,a=p(),u=a.owl,c="string"==typeof r?r:b(r);u&&u.error&&u.error.pushError&&u.error.pushError({sec_category:t,level:i,content:c,category:"jsError",pageUrl:n},!0)},safeStringify:b,splitNovelScene:function(e){return e&&"string"==typeof e&&4===e.length?{terminalCode:e.slice(0,2),sceneValue:e.slice(2,4)}:{}},getRiskParams:S,formatTime:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:".";if(!e)return"";t&&"string"==typeof t||(t=".");var r=new Date(e),n=r.getFullYear(),o=r.getMonth()+1,i=o<10?"0".concat(o):"".concat(o),a=r.getDate(),u=a<10?"0".concat(a):"".concat(a);return[n,i,u].join(t)},eventStore:l(),EVENT_CONSTANTS:g,reportCustomPoint:function(e,t){if(e){var r=p().owl,n=("object"===a(t)?t:{}).pointValue;n="number"==typeof n?n:1,r&&"function"==typeof r.setMetric&&r.setMetric(e,n,t)}},getPlatform:function(){var e=(y()||{}).platform;if("string"!=typeof e)return 0;return{ios:1,android:2}[e.toLowerCase()]||0},getCurrentPageUrl:function(){var e=x();return w(e.route,e.options)},getCurrentRouteInfo:x,getBaseRiskParams:function(){return new Promise(function(){var e=n(r.default.mark((function e(n){var o,a,u,c,p,f;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,S();case 2:if(e.t0=e.sent,e.t0){e.next=5;break}e.t0={};case 5:o=e.t0,a=o.fingerPrint,u=o.appletsFingerprint,c=o.version,o.app,p=t(o,s),f=a,Object.keys(o).includes("appletsFingerprint")&&(f=u),n(i({fingerprint:f,appVersion:c},p));case 10:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}())},getCurrentPageQuery:function(){var e=getCurrentPages();return e[e.length-1].options},compareVersion:function(e,t){if("string"!=typeof e||"string"!=typeof t)return-2;for(var r=e.split("."),n=t.split("."),o=Math.max(r.length,n.length);r.length<o;)r.push("0");for(;n.length<o;)n.push("0");for(var i=0;i<o;i+=1){var a=Math.floor(r[i]),u=Math.floor(n[i]);if(a>u)return 1;if(a<u)return-1}return 0},autoReportPdPvOn12PM:function(){var e,t,r=p().lxSDK,n=new Date,i=86400-(60*n.getHours()*60+60*n.getMinutes()+n.getSeconds())-5,a=function(){r&&r.pageDisappear&&r.pageDisappear()},u=function(){var e=v&&v.latestPvArgs?v.latestPvArgs:[];r&&r.pageView&&r.pageView.apply(r,o(e))};return i>0?(e=setTimeout(a,1e3*i),t=setTimeout(u,1e3*(i+6))):(a(),t=setTimeout(u,6e3)),[e,t]}}; 
 			}); 
		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/app.js';global.__wxRouteBegin = true; 	define("app.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict"; 
 			}); 	require("app.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/addToShelfModal/index.js';global.__wxRouteBegin = true; 	define("components/addToShelfModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault")(require("../../@babel/runtime/regenerator")),t=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../utils/constants.js").SUBS_SCENE,n=require("../../utils/subscribe.js").requestSubscription,o=r.ACTIVITY,a=r.NOVEL_UPDATE,s=r.SIGN_REMIND;Component({data:{people:.1},properties:{bookTitle:{type:String,default:""},novelScene:{type:String,default:""},bookHeat:{type:Number,value:1,observer:function(e){e>=100?this.setData({people:Math.floor(e/100)}):e>=10?this.setData({people:(e/100).toFixed(1)}):this.setData({people:.1})}}},methods:{addToShelf:function(){var r=this;return t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r.triggerEvent("triggerSendReport",{method:"MC",bid:"b_mtnovel_x5jt44x2_mc",vallab:{button_name:"立即加入"}}),e.next=3,n([a,o,s],"阅读器页面加入书架弹窗-立即加入",r.properties.novelScene);case 3:r.triggerEvent("addToShelf",{needClosePage:!0});case 4:case"end":return e.stop()}}),t)})))()},noAddToShelf:function(){var r=this;return t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n([a,o,s],"阅读器页面加入书架弹窗-下次再说",r.properties.novelScene);case 2:r.triggerEvent("closeAddToShelfModal",{navBack:!0});case 3:case"end":return e.stop()}}),t)})))()},closeAddToShelfModal:function(){this.triggerEvent("closeAddToShelfModal")},closeAddToShelfModalWithSubs:function(){var r=this;return t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n([a,o,s],"阅读器页面加入书架弹窗-左上角X",r.properties.novelScene);case 2:r.triggerEvent("closeAddToShelfModal");case 3:case"end":return e.stop()}}),t)})))()},noAction:function(){}}}); 
 			}); 	require("components/addToShelfModal/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/app-subscribe/index.js';global.__wxRouteBegin = true; 	define("components/app-subscribe/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("components/app-subscribe/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/audio-player/components/audio-content/index.js';global.__wxRouteBegin = true; 	define("components/audio-player/components/audio-content/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault"),e=require("../../../../@babel/runtime/helpers/defineProperty"),r=t(require("../../../../@babel/runtime/regenerator")),i=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../utils/util.js").getSystemInfoSync;Component({data:{scrollTop:0,contentList:[],stepPercentLocal:0},properties:{playStatus:{type:String,value:"waiting",observer:function(t){this.setData({playStatus:t})}},stepPercent:{type:Number,value:0,observer:function(t){t<0&&(t=0),t>100&&(t=100),this.data.stepPercentLocal!==t&&this.setData({stepPercentLocal:t})}},allChapterList:{type:Array,value:[],observer:function(t){Array.isArray(t)&&t.length>0&&this.listFirstInit()}},targetOrder:{type:String,value:"reverse",observer:function(t){this.firstInit&&this.changeOrder(t)}},currentAudioChapterId:{type:Number,value:0,observer:function(t,e){if(t!==e&&"number"==typeof t&&t>0)if(this.firstInit){this.contentObserver&&this.contentObserver.disconnect();var r=this.calculateChapIndex(t);"order"===this.data.targetOrder?this.initOrderList(r):this.initReverseList(r)}else this.listFirstInit()}},showContent:{type:Boolean,value:!1,observer:function(t){if(t&&this.firstInit){var e="order"===this.data.targetOrder?this.orderList:this.reverseList;this.initContentObserver(e),this.setData({scrollTop:this.scrollTop})}else this.contentObserver&&this.contentObserver.disconnect()}},useShortHeight:{type:Boolean,value:!1}},detached:function(){this.contentObserver&&this.contentObserver.disconnect()},methods:{listFirstInit:function(){var t=this.data,e=t.allChapterList,r=t.currentAudioChapterId;if(Array.isArray(e)&&e.length>0&&"number"==typeof r&&r>0){var i=this.calculateChapIndex(r);this.initOrderList(i),this.firstInit=!0}},initOrderList:function(){var t=arguments,e=this;return i(r.default.mark((function s(){var a,o,h,c,l,u;return r.default.wrap((function(s){for(;;)switch(s.prev=s.next){case 0:a=t.length>0&&void 0!==t[0]?t[0]:0,o=e.data.allChapterList,h=e.getOrderList(o,a),c=h.emptyList,l=h.allChapterList,e.orderList=l,u=a>3?a-3:0,e.data.listHeight?(e.scrollTop=u*e.data.listHeight/20,e.setData({contentList:c,scrollTop:e.scrollTop})):e.setData({contentList:c},i(r.default.mark((function t(){var i,s,a,o,h;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getNode(".content-item");case 2:i=t.sent,(s=Array.isArray(i)&&i.length>0&&i[0]||{})&&"number"==typeof s.height&&s.height>0?e.scrollTop=u*s.height/20:(a=n(),o=a.windowWidth,h=o/750*100*20,e.scrollTop=u*h/20),e.setData({scrollTop:e.scrollTop});case 6:case"end":return t.stop()}}),t)}))));case 6:case"end":return s.stop()}}),s)})))()},getNode:function(t){var e=this;return new Promise((function(r){e.createSelectorQuery().select(t).fields({node:!0,size:!0}).exec((function(t){r(t)}))}))},initReverseList:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,e=this.data.allChapterList,r=this.getReverseList(e,t),i=r.emptyList,s=r.allChapterList;this.reverseList=s;var a=t+3<=e.length-1?t+3:e.length-1,o=n(),h=o.windowWidth,c=h/750*100*20,l="number"==typeof this.data.listHeight&&this.data.listHeight>0?this.data.listHeight:c;this.scrollTop=(e.length-1-a)*l/20,this.setData({contentList:i,scrollTop:this.scrollTop})},getOrderList:function(t,e){var r=this.getChunkList(t,e);return{emptyList:r.emptyList,allChapterList:r.allChapterList}},getReverseList:function(t,e){var r=[].concat(t).reverse(),i=this.getChunkList(r,e);return{emptyList:i.emptyList,allChapterList:i.allChapterList}},getChunkList:function(t){for(var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,r=[],i=[],n=0;n<t.length;n+=20){var s=t.slice(n,n+20);r.push({chunkLength:s.length,chunk:s});var a=n<=e&&n+20>=e;a?i.push({chunkLength:s.length,chunk:s}):i.push({chunkLength:s.length,chunk:[]})}return{emptyList:i,allChapterList:r}},initContentObserver:function(t){var r=this;this.contentObserver&&this.contentObserver.disconnect();var i=n().windowHeight;i="number"==typeof i&&i>100?i:1e3,this.contentObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({top:3*i,bottom:3*i}),this.contentObserver.observe(".content-item",(function(i){r.listHeightUpdated||(r.setData({listHeight:i.boundingClientRect.height}),r.listHeightUpdated=!0);var n=Number(i.id),s=t[n],a=s.chunk,o=s.chunkLength;i.intersectionRatio<=0?r.setData(e({},"contentList[".concat(n,"]"),{chunkLength:o,chunk:[]})):r.setData(e({},"contentList[".concat(n,"]"),{chunkLength:o,chunk:a}))}))},changeOrder:function(t){"reverse"===t?this.initReverseList(this.data.allChapterList.length-1):"order"===t&&this.initOrderList(0);var e="order"===t?this.orderList:this.reverseList;this.initContentObserver(e)},calculateChapIndex:function(t){var e=0;return this.data.allChapterList.find((function(r,i){return r.chapterId===t&&(e=i,!0)})),e},tapAudioItem:function(t){var e=((t||{}).currentTarget||{}).dataset||{},r=e.enableListen,i=e.chapterId;r?this.triggerEvent("tapChapterAudio",{chapterId:i,tapFrom:"contentItem"}):wx.showToast({title:"当前音频暂时未就绪，请试试其他音频~",icon:"none"})}}}); 
 			}); 	require("components/audio-player/components/audio-content/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/audio-player/components/playbackRateSelector/index.js';global.__wxRouteBegin = true; 	define("components/audio-player/components/playbackRateSelector/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";require("../../../../utils/novelComponent.js")({properties:{playbackRate:{type:Number,value:1,observer:function(e,t){e!==t&&this.setData({playbackRate:e})}}},data:{closeIcon:"https://p0.meituan.net/ingee/5bb9136bf9ddfece7476eccd7bb04440552.png",selectIcon:"https://p0.meituan.net/travelcube/a8ddae235b8f0a8f3209b79cb86e54aa1343.png",playbackRateList:[.5,.75,1,1.25,1.5,1.75,2]},methods:{selectRate:function(e){var t=(e.currentTarget||{}).id,a=parseFloat(t);a!==this.data.playbackRate&&this.triggerEvent("changePlaybackRate",{playbackRate:a})},closeCard:function(){this.triggerEvent("closePlaybackRateSetting",{})},tapContainer:function(){return!1}}}); 
 			}); 	require("components/audio-player/components/playbackRateSelector/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/audio-player/index.js';global.__wxRouteBegin = true; 	define("components/audio-player/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../@babel/runtime/helpers/interopRequireDefault"),e=require("../../@babel/runtime/helpers/defineProperty"),i=t(require("../../@babel/runtime/regenerator")),a=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../@babel/runtime/helpers/objectSpread2"),n=require("../../@babel/runtime/helpers/typeof"),o=require("../../utils/util.js"),s=o.imageUrlFormat,d=o.errorReport,u=o.getSystemInfoSync,h=o.reportCustomPoint,g=o.eventStore,l=o.EVENT_CONSTANTS,p=o.throttle,c=require("../../utils/novelComponent.js"),m=require("../../utils/constants.js"),v=m.RAPTOR_CUSTOM_POINT,f=m.AUTO_TURN_EVENT,b=require("../../bg-audio-manager/index.js"),y=b.BackgroundAudioManager,S=b.AUDIO_MANAGER_EVENTS,A=b.PAGE_STATUS,I=b.PAGE_MODULE,_=b.PAGE_MODULE_CH_NAME,x=require("../../pages/reader/theme.js").AUDIO_THEME,L=require("./util.js"),M=L.formatTime,C=L.ALL_MARK_REG,T=require("../../utils/request.js"),E=require("../../end-audio-manager/index.js").EndAudioManager,P=require("../../utils/bookContentUrlUtil.js").isChapterUrlVaild,k=require("../../utils/transBookStruct.js").ttsSentenceToOld,R="https://web.meituan.com/",w="b_mtnovel_gcm9zqcn_mc";c({data:{CONTENT_IMG:"https://p0.meituan.net/travelcube/f717e9092fa2fb4767401805f37a78a2297.png",PLAY_IMG:"https://p0.meituan.net/travelcube/1fc00e7b220e2a8ac3150690f6503c562340.png",STOP_IMG:"https://p0.meituan.net/travelcube/62624882f44cd37229a42789e7ddcb682028.png",WAITING_IMG:"https://p0.meituan.net/travelcube/5c3bf9a803351d5618712608e3ca07198480.png",NEXT_BLACK_IMG:"https://p1.meituan.net/travelcube/91bf18ca4294ff7294ea7a6f809e35191160.png",NEXT_GRAY_IMG:"https://p0.meituan.net/travelcube/c03da99f7b92bdebf443738398a4d0721070.png",PREV_BLACK_IMG:"https://p1.meituan.net/travelcube/4e401b5c6ee595ee806ffe09e946a2d81132.png",PREV_GRAY_IMG:"https://p0.meituan.net/travelcube/0ff4d67700160a6f536d3bef962d30711025.png",ALBUM_PLAY_IMG:"https://p1.meituan.net/travelcube/7b20fa65fe813322fd56a62cdd4e2aee1338.png",ALBUM_STOP_IMG:"https://p1.meituan.net/travelcube/9a20a0c07a5686adbbf85be91f503a9e756.png",SPEED_ICON:"https://p0.meituan.net/travelcube/baf5fb04e3308b21893862a3169096e72616.png",BOOK_ICON:"https://p0.meituan.net/ingee/5a5fa5151a4d818892d3e3681411f8d53093.png",SHELF_ICON:"https://p0.meituan.net/ingee/a841e53e0035069eeb9c66f32750093a3867.png",ORDER_IMG:"https://p1.meituan.net/travelcube/405d3e017e31e1fb102ce182da26cb3b522.png",REVERSE_IMG:"https://p0.meituan.net/travelcube/af8c457061c5ddb1d0dd557e643fba29524.png",GRAY_SHELF_ICON:"https://p0.meituan.net/travelcube/16554d457e09909ce60132e46f403f301894.png",showListenBtn:!0,showPlayer:!1,targetOrder:"order",useShortHeight:!1,existPrev:!0,existNext:!0,playStatus:"waiting",showGuide:!1,step:0,maxStep:0,isSliding:!1,stepTime:"00:00",maxStepTime:"00:00",stepPercent:0,playbackRateSelectorShow:!1,playbackRate:1},observers:{},properties:{themeName:{type:String,value:"",observer:function(t){var e=x[t];"object"===n(e)&&this.setData(r({},e))}},bookId:{type:String,observer:function(t){this.updateChapterInfo({bookId:t})}},currentChapterInfo:{type:Object,observer:function(t){this.updateChapterInfo({currentChapterInfo:t})}},bookName:{type:String,value:""},authorName:{type:String,value:""},statusBarHeight:{type:Number,value:0},sliderInfoIsVisible:{type:Boolean,value:!1,observer:function(t){t&&this.chapterSliderCloseGuide()}},sliderMax:{type:Number,value:0},coverImageUrl:{type:String,value:"",observer:function(t){var e=s(t,76,76),i=s(t,352,469),a=s(t,150,200);this.setData({rectImageUrl:e,playImageUrl:i,backgroundUrl:a})}},bookStatusText:{tyoe:String,value:""},allChapterList:{type:Array,value:[],observer:function(t){Array.isArray(t)&&t.length>0&&this.updatePlayList(t)}},audioStartChapterId:{type:Number,value:0,observer:function(t){"number"==typeof t&&t>0&&this.updateCurrentAudioInfo({chapterId:t})}},ttsSentence:{type:Array,value:[],observer:function(t){Array.isArray(t)&&t.length>0&&this.updateAudioSentence(t)}},isReadModeHorizental:{type:Boolean,value:!1,observer:function(t){t&&this.finishTapListen()}},hideBottomConfig:{type:Boolean,value:!0,observer:function(t){t||this.reportListenBtnMV||(this.triggerEvent("triggerLxReportForListen",{method:"MV",bid:"b_mtnovel_f2goc0rb_mv"}),this.reportListenBtnMV=!0)}},collected:{type:Boolean,value:!1,observer:function(t){this.setData({collected:t})}}},attached:function(){var t=this;return a(i.default.mark((function e(){var a,r,n,o,s,d,h,c,m;return i.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.initNovelUserInfo();case 2:a=u(),r=a.windowWidth,n=a.windowHeight,o=a.platform,s=a.system,d=n<r/750*1380,h=n<r/750*1340,t.setData({useShortHeight:d,shinkMargin:h}),c=t.splitSystem(s)||{},m=c.version,t.platform=o,t.isBelowAndriod9="android"===o&&m<9,t.jumpOutOfNovel=t.jumpOutOfNovel.bind(t),t.isShowGuide(),g.on(l.eventReaderOpenLink,t.jumpOutOfNovel),t.resetAudioReadControlVar(),t.throttleHandleAudioTimeUpdate=p(t.handleAudioTimeUpdate.bind(t),1e3);case 14:case"end":return e.stop()}}),e)})))()},detached:function(){this.endAudioManager&&this.endAudioManager.destroy(),g.off(l.eventReaderOpenLink,this.jumpOutOfNovel)},pageLifetimes:{show:function(){this.audioManager&&this.audioManager.changeAudioPlayStatus({pageStatus:A.foreground,resetStart:!0,changeType:"pageModule"})},hide:function(){this.audioManager&&this.audioManager.changeAudioPlayStatus({pageStatus:A.background,resetStart:!0,changeType:"pageModule"})}},methods:{isShowGuide:function(){var t=this;wx.getStorageSync("novel-has-listened")||(this.setData({showGuide:!0}),this.triggerEvent("triggerLxReportForListen",{method:"MV",bid:"b_mtnovel_akus2gml_mv",valLab:{}}),setTimeout((function(){t&&t.setData&&t.setData({showGuide:!1})}),5e3))},onGuideClick:function(){this.triggerEvent("triggerLxReportForListen",{method:"MC",bid:"b_mtnovel_akus2gml_mc",valLab:{}})},chapterSliderCloseGuide:function(){this&&this.setData&&this.setData({showGuide:!1})},finishGuide:function(){this.setData({showGuide:!1}),wx.setStorage({key:"novel-has-listened",data:!0})},sliderChanging:function(t){this.data.isSliding||this.setData({isSliding:!0});var e=(new Date).getTime();if(this.sliderInterval){if(e-this.sliderInterval>100){var i=t.detail.value;this.setData({stepTime:M(i)}),this.sliderInterval=e}}else this.sliderInterval=(new Date).getTime()},sliderChange:function(t){var e=this,i=t.detail.value,a=i>=this.data.maxStep;i=i<this.data.maxStep?i:this.data.maxStep-10,"play"===this.data.playStatus?this.getAudioManager().seek({position:i/1e3}):this.pauseSeekPosition=i/1e3,this.isSlideEndInterval=!0,this.setData({step:i,stepTime:M(a?this.data.maxStep:i),stepPercent:this.data.maxStep?Math.round(i/this.data.maxStep*100):0},(function(){e.setData({isSliding:!1})})),this.triggerEvent("triggerLxReportForListen",{method:"MC",bid:"b_mtnovel_31vqq9wn_mc",useVirtuleCid:!0})},setMaxStep:function(t){var e=Math.floor(1e3*t);e&&this.data.maxStep!==e&&this.setData({maxStep:e,maxStepTime:M(e)})},getAudioManager:function(){var t;return this.audioManager||(this.audioManager=new y({playRecordDuration:1e4,progressDuration:6e4,eventListener:(t={},e(t,S.onAudioStatus,this.onAudioStatus.bind(this)),e(t,S.onAudioPerf,this.onAudioPerf.bind(this)),e(t,S.onAudioTimeRecord,this.onAudioTimeRecord.bind(this)),t)})),this.audioManager},getEndAudioManager:function(){return this.endAudioManager||(this.endAudioManager=new E),this.endAudioManager},updateAudioSentence:function(t){var e=0;this.audioSentence=t.map((function(t){var i=(t||{}).text.replace(/\u3000\u3000/g,"").replace(/\n\n/g,"");return t.startIndex=e,e+=i.length,t.endIndex=e-1,t})),this.updateChapterInfo()},updatePlayList:function(t){this.audioList=t.filter((function(t){return t&&t.enableListen})).map((function(t,e){var i=t||{};return{audioId:i.chapterId,audioName:i.chapterName,audioSrc:i.audioUrl,audioIndex:e,endingAudioUrl:i.endingAudioUrl}})),this.getAudioManager().updatePlayList(this.audioList)},finishTapListen:function(){this.listenTaped&&!this.tapListenExcuted&&this.initFirstAudio()},onAddShelfBtnClick:function(){this.data.collected||this.triggerEvent("addToShelf",{}),this.triggerEvent("triggerLxReportForListen",{method:"MC",bid:"b_mtnovel_1crkgt5z_mc",useVirtuleCid:!0})},closePlaybackRateSetting:function(){this.setData({playbackRateSelectorShow:!1})},requestUserPlayRate:function(){var t=this;T({url:"".concat(R).concat("novel/config/get"),header:{uuid:this.uuid,token:this.token,appType:"wx_group"},method:"GET"}).then((function(e){var i=e.data,a=(void 0===i?{}:i).data.config,r=(void 0===a?{}:a).audioSpeed;r="number"!=typeof r?1:r,t.getAudioManager().goToAudio({audioId:t.data.audioStartChapterId,audioStartTime:t.audioStartTime,coverImgUrl:t.data.backgroundUrl,author:t.data.bookName,title:t.data.chapterName,playbackRate:r}),t.setData({playbackRate:r})})).catch((function(){t.getAudioManager().goToAudio({audioId:t.data.audioStartChapterId,audioStartTime:t.audioStartTime,coverImgUrl:t.data.backgroundUrl,author:t.data.bookName,title:t.data.chapterName,playbackRate:1})}))},saveUserPlayRate:function(t){T({url:"".concat(R).concat("novel/config/add"),method:"POST",data:{config:{audioSpeed:t}},header:{uuid:this.uuid,token:this.token,appType:"wx_group"}}).catch((function(){}))},changePlaybackRate:function(t){var e=u(),i=e.platform,a=e.system,r=(this.splitSystem(a)||{}).version;if("android"===i&&r<6)wx.showToast({title:"当前系统版本不支持该功能",icon:"none"});else{var n=t.detail;if(n){var o=n.playbackRate;this.triggerEvent("triggerLxReportForListen",{method:"MC",bid:"b_mtnovel_swvo2t5z_mc",valLab:{status:this.data.playbackRate,speed_type:o},useVirtuleCid:!0}),this.saveUserPlayRate(o),this.getAudioManager().changePlaybackRate(o),this.closePlaybackRateSetting(),this.setData({playbackRate:o})}}},showPlaybackRateSelector:function(){this.setData({playbackRateSelectorShow:!0}),this.triggerEvent("triggerLxReportForListen",{method:"MC",bid:"b_mtnovel_buzygdub_mc",useVirtuleCid:!0,valLab:{status:this.data.playbackRate}}),this.triggerEvent("triggerLxReportForListen",{method:"MV",bid:"b_mtnovel_swvo2t5z_mv",useVirtuleCid:!0})},tapListen:function(t){var e=(t||{}).type;this.playAudioType=e,this.listenTaped=!0,this.triggerEvent("recordAudioModeStatus",{isInAudioPlayMode:!0}),this.triggerEvent("recordAudioPlayerStatus",{showPlayer:!0}),this.setData({showListenBtn:!1,showAlbum:!1,showPlayer:!0}),this.triggerEvent("triggerAutoTurnPage",{eventType:f.audioPlayerShow,eventValue:!0}),this.data.isReadModeHorizental&&(this.tapListenExcuted=!0,this.initFirstAudio())},initFirstAudio:function(){var t=0;if(this.data.isReadModeHorizental){var e=getCurrentPages()||[],i=e[e.length-1],a=i.audioStartWordIndex,r=i.wordStartIndex;"autoPlay"===this.playAudioType&&(r=Number(a));var n=this.getSentenceItem({wordStartIndex:r})||{},o=this.getTimeByWordIndex({wordIndex:r,sentenceItem:n});t="number"==typeof o?o:0}this.audioStartTime=t/1e3,this.requestUserPlayRate(),this.finishGuide(),"autoPlay"!==this.playAudioType&&this.triggerEvent("triggerLxReportForListen",{method:"MC",bid:"b_mtnovel_f2goc0rb_mc"}),this.reportPlayerMV(),h(v.READER_AUDIO_PLAY,{chapterId:this.data.audioStartChapterId}),this.changeVisibleModule({moduleName:I.player})},getSentenceItem:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.wordStartIndex;return"number"!=typeof e?{begin:0}:this.audioSentence.find((function(t){var i=t.startIndex,a=t.endIndex;return e>=i&&e<=a}))},getSentenceItemByTime:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.audioTime;return"number"!=typeof e?{begin:0,end:0,startIndex:0,endIndex:0}:this.audioSentence.find((function(t){var i=t.begin,a=t.end;return e>=i&&e<=a&&i!==a}))},getTimeByWordIndex:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.wordIndex,i=t.sentenceItem;if("number"!=typeof e||"object"!==n(i))return 0;var a=i||{},r=a.begin,o=a.end,s=a.startIndex,d=a.endIndex;return d===s?r:r+Math.floor((e-s)/(d-s)*(o-r))},getWordIndexByTime:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.audioTime,i=t.sentenceItem;if("number"!=typeof e||"object"!==n(i))return-1;var a=i||{},r=a.begin,o=a.end,s=a.startIndex,d=a.endIndex;return o===r?s:s+Math.floor((e-r)/(o-r)*(d-s))},reportPlayerMV:function(){this.reportPFlag||(this.triggerEvent("triggerLxReportForListen",{method:"MV",bid:"b_mtnovel_5ooziyaz_mv"}),this.triggerEvent("triggerLxReportForListen",{method:"MV",bid:"b_mtnovel_00ejg5qe_mv",useVirtuleCid:!0}),this.triggerEvent("triggerLxReportForListen",{method:"MV",bid:"b_mtnovel_5nhxklrs_mv",useVirtuleCid:!0}),this.triggerEvent("triggerLxReportForListen",{method:"MV",bid:"b_mtnovel_z3zqtnyf_mv",useVirtuleCid:!0}),this.triggerEvent("triggerLxReportForListen",{method:"MV",bid:"b_mtnovel_gcm9zqcn_mv",useVirtuleCid:!0}),this.triggerEvent("triggerLxReportForListen",{method:"MV",bid:"b_mtnovel_ahfoay6z_mv",useVirtuleCid:!0}),this.triggerEvent("triggerLxReportForListen",{method:"MV",bid:"b_mtnovel_31vqq9wn_mv",useVirtuleCid:!0}),this.triggerEvent("triggerLxReportForListen",{method:"MV",bid:"b_mtnovel_0dlughf5_mv"}),this.triggerEvent("triggerLxReportForListen",{method:"MV",bid:"b_mtnovel_buzygdub_mv",useVirtuleCid:!0}),this.triggerEvent("triggerLxReportForListen",{method:"MV",bid:"b_mtnovel_1crkgt5z_mv",useVirtuleCid:!0}),this.reportPFlag=!0)},tapAlbumCover:function(){this.setData({showListenBtn:!1,showAlbum:!1,showPlayer:!0}),this.triggerEvent("recordAudioPlayerStatus",{showPlayer:!0}),this.triggerEvent("triggerAutoTurnPage",{eventType:f.audioPlayerShow,eventValue:!0}),this.triggerEvent("triggerLxReportForListen",{method:"MC",bid:"b_mtnovel_ap9s1ozo_mc",valLab:{status:"play"===this.data.playStatus?"播放":"暂停"}}),this.reportPlayerMV(),this.changeVisibleModule({moduleName:I.player})},closeAlbum:function(){this.setData({showAlbum:!1,showListenBtn:!0,showPlayer:!1}),this.triggerEvent("recordAudioPlayerStatus",{showPlayer:!1}),this.getAudioManager().pause(),this.triggerEvent("recordAudioModeStatus",{isInAudioPlayMode:!1}),this.triggerEvent("checkListenGuide",{checkType:"forceCheck"}),this.triggerEvent("triggerLxReportForListen",{method:"MC",bid:"b_mtnovel_cukr8z8s_mc",valLab:{status:"play"===this.data.playStatus?"播放":"暂停"}}),this.resetAudioReadControlVar()},hiddenAudioPlayer:function(){return!!this.data.showPlayer&&(this.setData({showAlbum:!0,showListenBtn:!1,showPlayer:!1}),this.triggerEvent("recordAudioPlayerStatus",{showPlayer:!1}),this.triggerEvent("triggerAutoTurnPage",{eventType:f.audioPlayerShow,eventValue:!1}),this.changeVisibleModule({moduleName:I.reader}),!0)},onHiddenBtnClick:function(t){var e=(((t||{}).currentTarget||{}).dataset||{}).name;this.hiddenAudioPlayer();var i="",a={},r=!1;"string"==typeof e&&e.startsWith("book-")?(i="b_mtnovel_z3zqtnyf_mc",a={button_name:{cover:"封面",chapter:"章节区域",name:"书名区域"}[e.split("book-")[1]]},r=!0):"arrow"===e?(i="b_mtnovel_00ejg5qe_mc",r=!0):"listenAndRead"===e&&(i="b_mtnovel_5nhxklrs_mc",r=!0);i&&this.triggerEvent("triggerLxReportForListen",{method:"MC",bid:i,valLab:a,useVirtuleCid:r}),this.reportAFlag||(this.triggerEvent("triggerLxReportForListen",{method:"MV",bid:"b_mtnovel_94g8e661_mv",valLab:{status:"play"===this.data.playStatus?"播放":"暂停"}}),this.reportAFlag=!0)},goToPrev:function(){var t=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(this.data.existPrev){var e=this.data.currentAudioChapterId,i=this.audioList.find((function(t){return(t&&t.audioId)===e})),a=i||{},r=a.audioIndex,n=this.audioList[r-1]||{},o=n.audioId;this.changeChapter=!0,this.tapChapterAudio({detail:{chapterId:o}}),this.triggerEvent("triggerLxReportForListen",{method:"MC",bid:w,valLab:{button_name:"上一章"},useVirtuleCid:!0})}else t||wx.showToast({title:"去听听去其他音频吧～",icon:"none"})},goToNext:function(){var t=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(this.data.existNext){var e=this.data.currentAudioChapterId,i=this.audioList.find((function(t){return(t&&t.audioId)===e})),a=i||{},r=a.audioIndex,n=this.audioList[r+1]||{},o=n.audioId;this.changeChapter=!0,this.tapChapterAudio({detail:{chapterId:o}}),this.triggerEvent("triggerLxReportForListen",{method:"MC",bid:w,valLab:{button_name:"下一章"},useVirtuleCid:!0})}else t||wx.showToast({title:"去听听去其他音频吧～",icon:"none"})},changeAudioStatus:function(t){var e=(((t||{}).currentTarget||{}).dataset||{}).name,i="play"===this.data.playStatus;if(i)"android"===this.platform&&this.setData({playStatus:"stop"}),this.getAudioManager().pause();else{if(!this.data.existNext&&this.data.step>=this.data.maxStep-10)return;this.getEndAudioManager().stop();var a=this.data.step/1e3;"number"==typeof this.pauseSeekPosition&&(this.getAudioManager().seek({position:this.pauseSeekPosition}),a=this.pauseSeekPosition,this.pauseSeekPosition=null),"android"===this.platform?this.getAudioManager().setAudioConfig({startTime:a,coverImgUrl:this.data.backgroundUrl,author:this.data.bookName,title:this.data.chapterName}):this.getAudioManager().goToAudio({audioId:this.data.currentAudioChapterId,audioStartTime:a,coverImgUrl:this.data.backgroundUrl,author:this.data.bookName,title:this.data.chapterName})}var r="",n={},o=!1;"album"===e?(r="b_mtnovel_94g8e661_mc",n={status:i?"播放":"暂停",type:i?"暂停":"播放"}):"player"===e&&(r=w,n={button_name:i?"暂停":"播放"},o=!0),this.triggerEvent("triggerLxReportForListen",{method:"MC",bid:r,valLab:n,useVirtuleCid:o})},fastbackwardBtnClick:function(){var t=this.data.step-15e3;t=t>=0?t:0,"play"===this.data.playStatus?this.getAudioManager().seek({position:t/1e3}):(this.setData({step:t,stepTime:M(t),stepPercent:this.data.maxStep?Math.round(t/this.data.maxStep*100):0}),this.pauseSeekPosition=t/1e3),this.triggerEvent("triggerLxReportForListen",{method:"MC",bid:w,valLab:{button_name:"快退15s"},useVirtuleCid:!0})},fastforwardBtnClick:function(){if(!(this.data.step+10>=this.data.maxStep||this.changeChapter)){var t=this.data.step+15e3,e=t>=this.data.maxStep;t=t<=this.data.maxStep?t:this.data.maxStep-10,this.getAudioManager().seek({position:t/1e3}),"play"===this.data.playStatus?this.getAudioManager().seek({position:t/1e3}):(this.setData({step:t,stepTime:M(e?this.data.maxStep:t),stepPercent:this.data.maxStep?Math.round(t/this.data.maxStep*100):0}),this.pauseSeekPosition=t/1e3),this.triggerEvent("triggerLxReportForListen",{method:"MC",bid:w,valLab:{button_name:"前进15s"},useVirtuleCid:!0})}},jumpOutOfNovel:function(){"play"===this.data.playStatus&&this.getAudioManager().pause()},resetAudioReadControlVar:function(){this.listenTaped=!1,this.tapListenExcuted=!1,this.highlightSentence=null},getUpdateTime:function(t){return"number"==typeof this.pauseSeekPosition?this.pauseSeekPosition:this.changeChapter?0:t},playEndingAudio:function(t){var e=(this.audioList[t]||{}).endingAudioUrl;this.getEndAudioManager().play(e),this.setData({step:this.data.maxStep,stepTime:M(this.data.maxStep),stepPercent:100}),this.getAudioManager().seek({position:(this.data.maxStep-10)/1e3}),this.triggerEvent("listenWordUpdate",{listenToEnd:!0,currAudioId:this.data.currentAudioChapterId})},onAudioStatus:function(t){var e=t||{},i=e.type,a=e.info,r=void 0===a?{}:a,n=(r||{}).duration,o=void 0===n?0:n,s=this.data.playStatus;if("play"===i)this.setData({playStatus:"play"}),i!==s&&(o>0&&(this.duration=o),this.changeChapter=!1,"number"==typeof this.pauseSeekPosition&&(this.getAudioManager().seek({position:this.pauseSeekPosition}),this.pauseSeekPosition=null)),this.changeChapter&&(this.changeChapter=!1);else if("pause"===i||"stop"===i||"end"===i||"error"===i){this.setData({playStatus:"stop"});var u=this.data.currentAudioChapterId,h=(this.audioList.find((function(t){return(t&&t.audioId)===u}))||{}).audioIndex;if("end"===i)if(this.data.existNext){var g=(this.audioList[h+1]||{}).audioId;g&&this.tapChapterAudio({detail:{chapterId:g}})}else this.playEndingAudio(h);else"error"===i&&("ios"===this.platform&&this.data.step+15e3>=this.data.maxStep-10&&(this.data.existNext?this.goToNext():this.playEndingAudio(h)),d({sec_category:"免费小说-阅读器页-音频异常",content:r}))}else if("waiting"===i)this.isBelowAndriod9||this.setData({playStatus:"waiting"});else if("timeUpdate"===i){var l=r&&r.currentTime,p=Math.floor(1e3*l);"function"==typeof this.throttleHandleAudioTimeUpdate&&this.throttleHandleAudioTimeUpdate({timeInMs:p}),this.changeSliderProcess(r)}else"next"===i?this.goToNext():"prev"===i&&this.goToPrev()},handleAudioTimeUpdate:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.timeInMs,i=this.getSentenceItemByTime({audioTime:e}),a=this.isTwoSentenceItemEqual(this.highlightSentence,i);if(!a){var r=i||{},n=r.text,o=void 0===n?"":n,s=(o="string"==typeof o?o.replace(/\u3000\u3000/g,"").replace(/\n\n/g,""):"").match(C),d=Array.isArray(s)&&s.length>0?s[0]:"",u="string"==typeof d?d.length:0;if(i&&(i.markLen=u),"string"==typeof o&&o.length>0){var h=this.getAudioManager(),g=h.listenWordNum;this.getAudioManager().updateListenNum(g+o.length)}}this.highlightSentence=i;var l=this.getWordIndexByTime({audioTime:e,sentenceItem:i}),p=i||{},c=p.startIndex,m=p.endIndex,v=p.markLen;this.triggerEvent("listenWordUpdate",{currentWordIndex:l,startIndex:c,endIndex:m,sentenceChanged:!a,markLen:v,currAudioId:this.data.currentAudioChapterId,currAudioIndex:this.currentAudioChapterIndex})},getCurrentPageWordEndIndex:function(){var t=getCurrentPages()||[];return{wordEndIndex:(t[t.length-1]||{}).wordEndIndex}},isTwoSentenceItemEqual:function(t,e){if("object"===n(t)&&"object"===n(e)){var i=t||{},a=i.begin,r=i.end,o=e||{},s=o.begin,d=o.end;return a===s&&r===d}return!1},changeSliderProcess:function(t){var e=this;if(!this.data.isSliding)if(this.isSlideEndInterval)setTimeout((function(){e.isSlideEndInterval=!1}),300);else{var i=t.currentTime,a=Math.floor(1e3*i);Math.floor(i)!==Math.floor(this.data.step/1e3)&&i>0&&this.setData({step:a,stepTime:M(a),stepPercent:this.data.maxStep?Math.round(a/this.data.maxStep*100):0}),this.setMaxStep(t.duration)}},onAudioPerf:function(t){var e=(t||{}).costTime;this.triggerEvent("triggerReportEveryTime",{key:"book-reader-chapter-TTS-audio",duration:e})},onAudioTimeRecord:function(t){var e=t||{},i=e.playDuration,a=e.pageStatus,n=e.pageModule,o=a===A.background?"b_mtnovel_fgu1cbwv_mv":"b_mtnovel_njp1hb19_mv",s=a===A.foreground?{type:_[n]}:{};this.conut||(this.conut=1),this.count+=1;var d=this.getAudioManager().listenWordNum;this.triggerEvent("triggerLxReportForListen",{method:"MV",bid:o,valLab:r({read_num:d,stay_time:i,speed_type:this.data.playbackRate},s),reportEveryTime:!0,useVirtuleCid:!0}),this.getAudioManager().updateListenNum(0)},showContentEvent:function(){this.setData({showContent:!0}),this.triggerEvent("triggerLxReportForListen",{method:"MC",bid:"b_mtnovel_ahfoay6z_mc",useVirtuleCid:!0}),this.reportContentWindowMV()},reportContentWindowMV:function(){this.reportCWFlag||(this.triggerEvent("triggerLxReportForListen",{method:"MV",bid:"b_mtnovel_xk8qg6qv_mv"}),this.triggerEvent("triggerLxReportForListen",{method:"MV",bid:"b_mtnovel_zfyh044r_mv"}),this.reportCWFlag=!0)},closeContentEvent:function(){this.setData({showContent:!1})},changeOrder:function(){var t=this.data.targetOrder;t="order"===t?"reverse":"order",this.setData({targetOrder:t}),this.triggerEvent("triggerLxReportForListen",{method:"MC",bid:"b_mtnovel_zfyh044r_mc",valLab:{type:"order"===this.data.targetOrder?"正序":"倒序"}})},tapChapterAudio:function(t){var e=(t||{}).detail||{},i=e.chapterId,a=e.tapFrom;this.changeChapter=!0,this.pauseSeekPosition=null,this.triggerEvent("goToChapterForAudio",{chapterId:i}),this.audioStartTime=0,this.getAudioManager().goToAudio({audioId:i,audioStartTime:0,coverImgUrl:this.data.backgroundUrl,author:this.data.bookName,title:this.data.chapterName}),this.closeContentEvent(),this.updateCurrentAudioInfo({chapterId:i}),"contentItem"===a&&this.triggerEvent("triggerLxReportForListen",{method:"MC",bid:"b_mtnovel_xk8qg6qv_mc"}),h(v.READER_AUDIO_PLAY,{chapterId:i})},updateCurrentAudioInfo:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.chapterId,i=this.audioList.find((function(t){return(t&&t.audioId)===e})),a=-1;this.data.allChapterList.some((function(t,i){return(t&&t.chapterId)===e&&(a=i,!0)}));var r=i||{},n=r.audioId,o=r.audioName,s=r.audioIndex;this.setData({currentAudioChapterId:n,chapterName:o,existPrev:s>0,existNext:s<this.audioList.length-1}),this.currentAudioChapterIndex=a,this.getChapterContent({chapterId:n})},splitSystem:function(t){if("string"==typeof t){var e=t.split(" "),i=e.length>1?e[0]:"",a=e.length>1?e[1]:"",r=("string"==typeof a?a.split("."):[]).slice(0,2).join(".");return{platform:i,version:Number(r)}}return{platform:"",version:0}},changeVisibleModule:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.moduleName;this.audioManager&&this.audioManager.changeAudioPlayStatus({pageModule:e,changeType:"pageModule",resetStart:!0})},getChapterContent:function(t){var e=this,i=t.chapterId,a=this.data.allChapterList.find((function(t){return t&&t.chapterId===i}))||{},n=a.sentenceUrl,o=a.ttsParagraphUrl,s=P(o),d=s?o:n,u=(this.data||{}).bookId;return T({url:d,data:{bookId:u}}).then((function(t){var a=t&&t.data||{},n=a.sentences;s&&(n=k(a).sentences);Array.isArray(n)&&n.length>0&&(e.updateAudioSentence(n),e.updateChapterInfo({currentAudioChapterId:i,currentChapterInfo:r(r({},e.data.currentChapterInfo),{},{ttsSentence:e.audioSentence,ttsChapterId:i})}))})).catch((function(){}))},updateChapterInfo:function(t){this.audioManager.updateAudioInfo(r({bookId:this.data.bookId,currentChapterInfo:this.data.currentChapterInfo,currentAudioChapterId:this.data.currentAudioChapterId,audioSentence:this.audioSentence},t))}}}); 
 			}); 	require("components/audio-player/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/book-comment-textarea/index.js';global.__wxRouteBegin = true; 	define("components/book-comment-textarea/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("components/book-comment-textarea/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/book-end-recommend/index.js';global.__wxRouteBegin = true; 	define("components/book-end-recommend/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("components/book-end-recommend/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/bookContent/index.js';global.__wxRouteBegin = true; 	define("components/bookContent/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../@babel/runtime/helpers/defineProperty"),e=require("../../utils/index.js"),i=require("../../utils/constants.js").BOOK_READER_METRICS,r=require("../../utils/util.js").throttle,o={"background-color":"rgba(247,247,247,1)",processColor:"#E79916",processLabelColor:"#E79916",labelTextColor:"rgba(0, 0, 0, 0.6)",selectedColor:"rgba(0, 0, 0, 0.9)",textColor:"rgba(0, 0, 0, 0.9)",downIcon:"https://p0.meituan.net/travelcube/573a5b6ff9969cafd353f7f0c148ee19344.png",upIcon:"https://p0.meituan.net/travelcube/6324a7d5f18400bc996b3ae4b3082a3c364.png"};Component({data:{scrollTop:0,needReverse:!0,contentPageList:[],currentVolumeName:"",currentPageId:0,quickScrollTop:0,quickScrollShow:!1,quickScrollHideAnimation:!1,selfThemeConfig:o,animate:"",showCurrentDialog:!1},properties:{lxReportData:{type:Object,default:{}},bookTitle:{type:String,default:""},bookAuthor:{type:String,default:""},bookCover:{type:String,default:""},currentChapterId:{type:Number,default:0,observer:function(t){t&&this.hasInited&&(this.updateScrollTop(t),this.hasShowQSInCurrentChapterId=!1)}},updateInfo:{type:String,default:""},volumeList:{type:Array,default:[],observer:function(t){t&&t.length>0&&this.initData(t,!0)}},themeConfig:{type:Object,default:o,observer:function(t){this.setData({selfThemeConfig:Object.assign({},o,t||{})})}},windowWidth:{type:Number,default:0},hideBookContentPanel:{type:Boolean,default:!0,observer:function(t){this.clearShowHideTimer(),t?this.hideContent():(this.hasInited?this.initContentObserver():this.initMetrics(),this.reportCoverAndReverseOrder(),this.reportPanel(),this.hasShowQSInCurrentChapterId||(this.showQuickScroll(),this.hideQuickScrollAfter3Seconds()),this.showContent(this.data.currentChapterId)),t&&this.hasInited&&(this.destroyObserver(),this.reportMetrics(this.points))}},readingPercent:Number,scrollType:String},attached:function(){this.data.hideBookContentPanel||this.showContent()},detached:function(){this.clearHideQuickScrollTimer(),this.destroyObserver(),this.clearShowHideTimer()},methods:{showContent:function(t){var e=this;this.setData({showCurrentDialog:!0},(function(){e.setData({animate:"show"},(function(){t&&(e.showContentTimer=setTimeout((function(){e.changeScrollTop(t)}),200))}))}))},hideContent:function(){var t=this;this.setData({animate:"hide"}),this.hideTimer=setTimeout((function(){t.setData({showCurrentDialog:!1})}),200)},clearShowHideTimer:function(){this.hideTimer&&(clearTimeout(this.hideTimer),this.hideTimer=null),this.showContentTimer&&(clearTimeout(this.showContentTimer),this.showContentTimer=null)},initContentObserver:function(){var t=this;this.contentObserver&&this.contentObserver.disconnect(),this.contentObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({top:50,bottom:50}),this.contentObserver.observe(".content-page",(function(e){var i=Number(e.id);e.intersectionRatio>0&&t.setData({currentPageId:i},(function(){}))}))},destroyObserver:function(){this.contentObserver&&this.contentObserver.disconnect(),this.volumeObserver&&this.volumeObserver.disconnect()},getChunkData:function(t){var e=this.data.windowWidth,i=e?parseInt(88/(750/e)+1,10):0,r=e?parseInt(100/(750/e)+1,10):0;return t.reduce((function(t,e,o){var n=Math.floor(o/100);return t[n]||(t[n]={pageHeight:0,chapterList:[]}),t[n].chapterList.push(e),t[n].pageHeight+=e.isVolume?i:r,t}),[])},initData:function(t){var e=this,i=arguments.length>1&&void 0!==arguments[1]&&arguments[1];this.hasInited||(this.setPointInfo("book-content-init-time","startTime",Date.now()),this.getOrderData(t),this.setData({contentPageList:this.chunkData},(function(){e.initContentObserver()})),i&&(this.vl=[].concat(t)),this.hasInited=!0,this.updateScrollTop(this.data.currentChapterId),this.changeScrollTop(this.data.currentChapterId))},getOrderData:function(t){if(!this.chunkData){var e=[];t&&Array.isArray(t)||(t=[]),t.forEach((function(t){var i=t.volumeName,r=t.chapterList;r.forEach((function(t){t.volumeName=i}));var o=i;e=e.concat({displayVolumeName:o,volumeName:i,isVolume:!0},r)})),this.flatList=e;var i=this.getChunkData(e),r=0;this.chunkData=i;for(var o=[],n=0;n<i.length;n+=1)o.push({pageHeight:i[n].pageHeight,chapterList:[]}),r+=i[n].pageHeight;this.emptyData=o,this.allPageHeight=r}},getReverseData:function(t){if(!this.reverseChunkData){var e=[];t&&Array.isArray(t)||(t=[]),t.reverse().forEach((function(t){var e=t.chapterList;(void 0===e?[]:e).reverse()})),t.forEach((function(t){var i=t.volumeName,r=t.chapterList,o=i;e=e.concat({displayVolumeName:o,volumeName:i,isVolume:!0},r)})),this.reverseFlatList=e;var i=this.getChunkData(e);this.reverseChunkData=i;for(var r=[],o=0;o<i.length;o+=1)r.push({pageHeight:i[o].pageHeight,chapterList:[]});this.reverseEmptyData=r}},noAction:function(){},changeOrder:function(){var t=this;this.setPointInfo("book-content-reverse-time","startTime",Date.now());var e=this.data.needReverse;e?this.getReverseData(this.vl):this.getOrderData(this.vl),this.setData({contentPageList:e?this.reverseChunkData:this.chunkData,needReverse:!e,scrollTop:0,quickScrollTop:0},(function(){t.setPointInfo("book-content-reverse-time","endTime",Date.now()),t.initContentObserver(),t.updateScrollTop(t.data.currentChapterId)})),this.triggerEvent("triggerSendReport",{method:"MC",bid:(this.data.lxReportData||{}).orderBtnMcBid||"b_mtnovel_bvzpl5cs_mc",vallab:{button_name:e?"倒序":"正序"}}),this.reportOrderBtn()},updateScrollTop:function(e){var i=this.calculateScrollTop(e);this.scrollTop=t({},e,i)},calculateScrollTop:function(t){var e=this.data.windowWidth,i=e?parseInt(88/(750/e)+1,10):0,r=e?parseInt(100/(750/e)+1,10):0,o=-i;return(this.data.needReverse?this.flatList:this.reverseFlatList).some((function(e){return!(!e||e.chapterId!==t)||(o+=e.isVolume?i:r,!1)})),(o-=4*r)<0&&(o=0),o},changeScrollTop:function(t){t&&this.scrollTop&&void 0!==this.scrollTop[t]&&this.setData({scrollTop:this.scrollTop[t],quickScrollTop:this.scrollTop[t]})},goToChapter:r((function(t){var e=(t||{}).currentTarget,i=e&&e.dataset||{},r=i.chapterId,o=i.chapterUrl;this.triggerEvent("triggerSendReport",{method:"MC",bid:(this.data.lxReportData||{}).chapterInContentMcBid||"b_mtnovel_gsarrev3_mc"}),r&&o&&this.triggerEvent("goToChapterById",{chapterId:r,chapterUrl:o,needHideBottomConfig:!0})}),2e3),goToCover:function(){this.triggerEvent("triggerSendReport",{method:"MC",bid:"b_mtnovel_cpg1azui_mc"}),this.triggerEvent("goToCover",{needHideBottomConfig:!0})},hideBookContents:function(){this.triggerEvent("hideBookContents")},reportPanel:function(){this.triggerEvent("triggerSendReport",{method:"MV",bid:"b_mtnovel_gsarrev3_mv"})},reportCoverAndReverseOrder:function(){this.coverAndReverseOrderReport||(this.coverAndReverseOrderReport=!0,this.triggerEvent("triggerSendReport",{method:"MV",bid:"b_mtnovel_cpg1azui_mv"}),this.triggerEvent("triggerSendReport",{method:"MV",bid:"b_mtnovel_bvzpl5cs_mv",vallab:{button_name:"倒序"}}))},reportOrderBtn:function(){this.data.needReverse||this.OrderReport||(this.OrderReport=!0,this.triggerEvent("triggerSendReport",{method:"MV",bid:"b_mtnovel_bvzpl5cs_mv",vallab:{button_name:"正序"}}))},setPointInfo:function(t,e,i){this[t]&&(this[t][e]||(this[t][e]=i))},initMetrics:function(){var t=this;this.points=["book-content-init-time","book-content-reverse-time"],this.points.forEach((function(e){t[e]={startTime:0,endTime:0,duration:0,hasReport:!1}}))},reportMetrics:function(t){var r=this,o=e().globalApp,n=function(t){var e=r[t],n=e.startTime,s=e.endTime,a=e.hasReport;if(n&&s&&!a){r[t].duration=s-n;var c=(o||{}).monitor;c&&c.report&&(c.report("custom-pref",{page:i,key:t,value:r[t].duration},!0),r[t].hasReport=!0)}};Array.isArray(t)?t.forEach((function(t){return n(t)})):n(t)},setScrollTop:function(t){this.setData({scrollTop:t}),this.showQuickScroll(),this.hideQuickScrollAfter3Seconds()},clearHideQuickScrollTimer:function(){this.hideQuickScrollTimer&&(clearTimeout(this.hideQuickScrollTimer),this.hideQuickScrollTimer=null),this.hideQuickScrollAniationTimer&&(clearTimeout(this.hideQuickScrollAniationTimer),this.hideQuickScrollAniationTimer=null)},showQuickScroll:function(){this.hasShowQSInCurrentChapterId=!0,this.data.quickScrollShow&&!this.data.quickScrollHideAnimation||this.setData({quickScrollShow:!0,quickScrollHideAnimation:!1})},hideQuickScrollAfter3Seconds:function(){var t=this;this.clearHideQuickScrollTimer(),this.hideQuickScrollTimer=setTimeout((function(){t.clearHideQuickScrollTimer(),t.hideQuickScroll()}),3e3)},hideQuickScroll:function(){var t=this;this.data.quickScrollShow&&this.setData({quickScrollHideAnimation:!0},(function(){t.hideQuickScrollAniationTimer=setTimeout((function(){t.setData({quickScrollHideAnimation:!1,quickScrollShow:!1})}),2e3)}))},scrollChange:function(t){if(!this.quickScrollDraging){var e=(t.detail||{}).scrollTop;void 0!==e&&(this.setData({quickScrollTop:e}),this.showQuickScroll(),this.hideQuickScrollAfter3Seconds())}},quickScrollTouchStart:function(){this.quickScrollDraging=!0,this.clearHideQuickScrollTimer(),this.showQuickScroll()},quickScrollTouchEnd:function(){this.quickScrollDraging=!1,this.hideQuickScrollAfter3Seconds()}}}); 
 			}); 	require("components/bookContent/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/bookstoreLeaveModal/index.js';global.__wxRouteBegin = true; 	define("components/bookstoreLeaveModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/objectSpread2");require("../../@babel/runtime/helpers/Arrayincludes");var t=require("../../utils/constants.js"),i=t.channel,a=t.AD_NOVEL_SCENE,n=require("../../utils/novelData.js"),r={wx:{title:"确定离开吗?",prefix:"下次可从",entrance:"“我的-看小说赚钱”",highlightEntrance:!0,suffix:"进入",imageUrl:"https://p0.meituan.net/ingee/cd61b2eae6afdaef13ddbddbaa855e4e291642.png",longImage:!1},mt:{title:"确定离开吗?",prefix:"下次可从",entrance:"“我的-看小说赚钱”",highlightEntrance:!0,suffix:"进入",imageUrl:"https://p0.meituan.net/ingee/29343660fbf85aaa090ce6a2d5658844265583.png",longImage:!1},turbo:{title:"确定离开吗?",prefix:"下次从",entrance:"“首页顶部”",highlightEntrance:!0,suffix:"第二屏找我吧！",imageUrl:"https://p0.meituan.net/travelcube/b8e4501860af11ec828b21a78a84795d53905.png@600w_80q",longImage:!1},dp:{title:"确定离开吗?",prefix:"下次从",entrance:"“大众点评-我的-免费看小说”",highlightEntrance:!0,suffix:"进入",imageUrl:"https://p1.meituan.net/travelcube/522162fac87e9565436152fe56c27810518217.gif",longImage:!1}},g={title:"现在要离开吗？",prefix:"下次从",entrance:"「美团App首页」",highlightEntrance:!1,suffix:"进入继续看小说",imageUrl:"https://p0.meituan.net/ingee/e84083361122b32143efcbea76bb92d2220169.png@552w_80q",longImage:!0};Component({lifetimes:{ready:function(){var t=r[i],l=n?n.novelScene:"";a.includes(l)?this.setData(e({},g)):this.setData(e({},t)),this.triggerEvent("triggerLxUpload",{method:"MV",bid:"b_mtnovel_0smvixbe_mv",valLab:{}})}},methods:{hideModal:function(e){var t=(((e||{}).currentTarget||{}).dataset||{}).name,i="";"close"===t?i="b_mtnovel_dd3pimcg_mc":"continue"===t&&(i="b_mtnovel_jsn6kg3e_mc"),this.triggerEvent("hideModal"),i&&this.triggerEvent("triggerLxUpload",{method:"MC",bid:i,valLab:{}})},navBack:function(){this.triggerEvent("navBack"),this.triggerEvent("triggerLxUpload",{method:"MC",bid:"b_mtnovel_mm3lg86s_mc",valLab:{}})}}}); 
 			}); 	require("components/bookstoreLeaveModal/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/cash-task-card/index.js';global.__wxRouteBegin = true; 	define("components/cash-task-card/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("components/cash-task-card/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/chapter-end-recommend/index.js';global.__wxRouteBegin = true; 	define("components/chapter-end-recommend/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("components/chapter-end-recommend/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/coupon-guide/index.js';global.__wxRouteBegin = true; 	define("components/coupon-guide/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("components/coupon-guide/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/coupon-modal/index.js';global.__wxRouteBegin = true; 	define("components/coupon-modal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("components/coupon-modal/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/coupon-task/index.js';global.__wxRouteBegin = true; 	define("components/coupon-task/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("components/coupon-task/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/delete-btn/index.js';global.__wxRouteBegin = true; 	define("components/delete-btn/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({properties:{show:{type:Boolean,value:!1},length:{type:Number,value:0}},data:{},attached:function(){},methods:{click:function(){this.triggerEvent("click")}}}); 
 			}); 	require("components/delete-btn/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/drawer/index.js';global.__wxRouteBegin = true; 	define("components/drawer/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({properties:{show:{type:Boolean,value:!1,observer:function(t){t?this.showCurrentDialog():this.hideCurrentDialog()}},title:String},data:{showDialog:!1,animate:""},attached:function(){},detached:function(){this.hideTimer&&clearTimeout(this.hideTimer)},methods:{showCurrentDialog:function(){var t=this;this.setData({showDialog:!0},(function(){t.setData({animate:"show"})}))},hideCurrentDialog:function(){var t=this;this.setData({animate:"hide"}),this.hideTimer=setTimeout((function(){t.setData({showDialog:!1})}),200)},clickClose:function(){this.triggerEvent("close")},noAction:function(){}}}); 
 			}); 	require("components/drawer/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/enterGuideModal/index.js';global.__wxRouteBegin = true; 	define("components/enterGuideModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("components/enterGuideModal/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/highScoreCard/index.js';global.__wxRouteBegin = true; 	define("components/highScoreCard/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../utils/util.js").getFullPagePath,t="undefined"!=typeof mmp;Component({data:{bookList:[]},properties:{pureHighScoreBookList:{type:Array,value:[],observer:function(e){var t=this;if(e.length>0){for(e.length>8&&(e=e.slice(0,8));e.length<8;)e.push({});this.setData({bookList:e},(function(){t.reportedIndexList=[],t.bookItemMvReport()}))}}},pureHighScoreGlobalId:{type:String,value:""},pureNovelScene:{type:String,value:""},pureCurrentTabTitle:{type:String,value:""}},attached:function(){},detached:function(){this.bookItemObserver&&this.bookItemObserver.disconnect()},methods:{onBookClick:function(o){var r=((o||{}).currentTarget||{}).dataset||{},i=r.bookId,a=r.bookIndex,n=r.collected;if(i)if(this.triggerEvent("triggerLxReport",{method:"MC",bid:"b_mtnovel_52u8lcrz_mc",valLab:{global_id:this.data.pureHighScoreGlobalId,item_id:i,item_index:a,pageinfo:this.data.pureNovelScene||"",type:this.data.pureCurrentTabTitle},cid:"c_mtnovel_ht799rn0"}),t&&!n){var d=e("/pages/community/bookIntroduction/index",{bookId:i,novelScene:this.data.pureNovelScene,globalId:this.data.pureHighScoreGlobalId});wx.navigateTo({url:d})}else{var l=e(t?"/pages/reader/index":"plugin://novel/reader",{bookId:i,novelScene:this.data.pureNovelScene,globalId:this.data.pureHighScoreGlobalId});wx.navigateTo({url:l})}},onMoreBtnClick:function(){this.triggerEvent("triggerLxReport",{method:"MC",bid:"b_mtnovel_azsvpbrc_mc",valLab:{pageinfo:this.data.pureNovelScene||"",type:this.data.pureCurrentTabTitle},cid:"c_mtnovel_ht799rn0"}),this.triggerEvent("goBookHighScore")},bookItemMvReport:function(){var e=this;this.bookItemObserver&&(this.bookItemObserver.disconnect(),this.bookItemObserver=void 0),this.bookItemObserver=this.createIntersectionObserver({observeAll:!0}),this.bookItemObserver.relativeToViewport().observe(".book",(function(t){var o=t.dataset,r=o.bookId,i=o.bookIndex;e.reportedIndexList.includes(i)||(e.triggerEvent("triggerLxReport",{method:"MV",bid:"b_mtnovel_7nmk2daz_mv",valLab:{global_id:e.data.pureHighScoreGlobalId,item_id:r,item_index:i,pageinfo:e.data.pureNovelScene||"",type:e.data.pureCurrentTabTitle},cid:"c_mtnovel_ht799rn0"}),e.reportedIndexList.push(i))}))}}}); 
 			}); 	require("components/highScoreCard/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/hookModal/index.js';global.__wxRouteBegin = true; 	define("components/hookModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../utils/util.js").sendLxReport;Component({data:{},properties:{showModal:{type:Boolean,observer:function(t,i){t&&!i&&e({method:"MV",bid:"b_mtnovel_wvmu7h2j_mv",valLab:{type:this.data.typeForLx,pageinfo:this.properties.novelScene}})}},title:{type:String},subTitle:{type:String},imageUrl:{type:String},backgroundImageUrl:{type:String},jumpUrl:{type:String},cancelText:{type:String},confirmText:{type:String},typeForLx:{type:String},novelScene:{type:String}},methods:{hideModal:function(){e({method:"MC",bid:"b_mtnovel_jlumwqvl_mc",valLab:{type:this.data.typeForLx,pageinfo:this.properties.novelScene}}),this.triggerEvent("hideHookModal")},jumpToLink:function(){var t=this;e({method:"MC",bid:"b_mtnovel_oo1xcqbl_mc",valLab:{type:this.data.typeForLx,pageinfo:this.properties.novelScene}}),"undefined"!=typeof mmp?wx.openLink({url:this.properties.jumpUrl,success:function(){t.triggerEvent("hideHookModal")}}):wx.navigateTo({url:this.properties.jumpUrl,success:function(){t.triggerEvent("hideHookModal")}})}}}); 
 			}); 	require("components/hookModal/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/index-add-favorite-btn/index.js';global.__wxRouteBegin = true; 	define("components/index-add-favorite-btn/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("components/index-add-favorite-btn/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/index-search-bar/index.js';global.__wxRouteBegin = true; 	define("components/index-search-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../utils/util.js"),t=e.sendLxReport,i=e.errorReport,a=e.getFullPagePath,r=require("../../utils/request.js"),o=require("../../utils/index.js"),n=require("../../utils/novelComponent.js"),s="".concat("https://web.meituan.com/","novel/recommendSearchMain"),d="undefined"!=typeof mmp,l=d?"/pages/index/index":"plugin://novel/index",u=[];n({data:{isMMP:!1,swiperList:[],interval:7e3,duration:1e3,autoplay:!0,currentIndex:0,placeholder:"找书籍/作者"},lifetimes:{attached:function(){this.setData({isMMP:d}),this.getRecWords()}},pageLifetimes:{show:function(){this.setData({autoplay:!0})},hide:function(){this.setData({autoplay:!1})}},methods:{onSearchBarConfirm:function(){var e,t,i,r=this.generateSearchId(),o=d?"/search/pages/searchEdu/index":"plugin://novel/searchEdu";this.swiperList&&this.swiperList[this.data.currentIndex]&&(i=(e=this.swiperList[this.data.currentIndex])&&e.query,t=e&&e.globalId,i&&(o=a(o,{placeholder:i,searchId:r,globalId:t}))),this.triggerEvent("triggerSendReport",{bid:"b_mtnovel_yi3yhfqk_mc",keyword:i,globalId:t}),wx.navigateTo({url:o})},getRecWords:function(){var e=this,a=this.getUUID();r({url:s,header:{uuid:a},success:function(t){if(t&&t.data&&t.data.data&&t.data.data.bookList){var i=t.data.data.bookList,a=(t.data.data||{}).globalId;e.globalId=a,i=i.map((function(e){var t=e.bookName,i=e.bookViewId;return{query:t,globalId:a,bookId:i}})),e.swiperList=i,i&&i.length>0&&e.setData({swiperList:i},(function(){e.reportSwiperMV(i[0])}))}},fail:function(e){i({sec_category:"免费小说-书城页面-获取推荐搜索词接口请求异常",content:e,pageUrl:l})},complete:function(){var i=-999;e.swiperList&&e.swiperList[0]&&(i=e.swiperList[0].query),t({method:"MV",bid:"b_mtnovel_yi3yhfqk_mv",cid:"c_mtnovel_ht799rn0",valLab:{keyword:i,global_id:e.globalId||-999}})}},{needCommonParam:!0})},swiperChange:function(e){var t=this,i=(e&&e.detail).current,a=void 0===i?0:i;this.setData({currentIndex:a},(function(){t.swiperList&&t.swiperList[a]&&t.reportSwiperMV(t.swiperList[a])}))},reportSwiperMV:function(e){var i=e||{},a=i.query,r=i.globalId,o=i.bookId,n=-1===u.indexOf(a);e&&n&&(u.push(a),t({method:"MV",bid:"b_mtnovel_hhv10v6m_mv",cid:"c_mtnovel_ht799rn0",valLab:{keyword:a,global_id:r,book_id:o}}))},catchTouchMove:function(){return!1},getUUID:function(){var e=o().globalApp,t=void 0===e?{}:e;return d?t.globalData.systemInfo.uuid:t.globalData.openId},generateSearchId:function(){var e=this.getUUID(),t=Date.now();return"".concat(e).concat(t)}}}); 
 			}); 	require("components/index-search-bar/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/listen-task-capsule/index.js';global.__wxRouteBegin = true; 	define("components/listen-task-capsule/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../@babel/runtime/helpers/interopRequireDefault"),e=require("../../@babel/runtime/helpers/objectSpread2"),s=t(require("../../@babel/runtime/regenerator")),i=require("../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../pages/welfareArea/index/utils/util.js"),n=a.getUserTask,r=a.lxReport,o=a.pageJump,u=a.throttle,p=require("../../utils/constants.js").WELFARE_AERA_LITE_PATH,c="c_mtnovel_2d2ko3q9",l="b_mtnovel_p4oqv3ld_mc",h="b_mtnovel_p4oqv3ld_mv";Component({properties:{bookId:{type:String,value:""},playStatus:{type:String,value:"",observer:function(t){"play"===t?this.startListenCountDown():"stop"===t&&this.stopListenCountDown()}}},pageLifetimes:{show:function(){this.refreshListenTask()}},data:{compVisible:!1,capsuleText:"",swiperCurrentIdx:0,swiperStages:[],taskCapsuleProcessWidth:"",taskCapsulePopoverPng:"",processOpacity:""},lifetimes:{attached:function(){this.init()},detached:function(){this.hasDetached=!0,this.stopListenCountDown()}},methods:{init:function(){this.hasDetached=!1,this.refreshListenTask()},refreshListenTask:function(){this.stopListenCountDown(),this.listenTask={listenTime:0,process:0,timer:null},this.getUserTaskInfo([4])},getUserTaskInfo:function(t){var e=this;this.hasInit=!0,n({propertyIdList:"".concat(t.join(","))}).then(function(){var t=i(s.default.mark((function t(i){var a,n,r;return s.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!i||!i.data){t.next=11;break}if(a=i.data,n=a.code,r=a.data,0!==n||!r||!Array.isArray(r)){t.next=8;break}return t.next=5,Promise.all(r.map((function(t){return e.formatTaskInfo(t)})));case 5:e.startListenCountDown(),t.next=9;break;case 8:e.updateCapsuleStyle();case 9:t.next=12;break;case 11:e.updateCapsuleStyle();case 12:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}())},formatTaskInfo:function(t){var a=this;return i(s.default.mark((function i(){var n,r,o,u,p,c,l,h,f,m,d,g;return s.default.wrap((function(s){for(;;)switch(s.prev=s.next){case 0:if(t){s.next=2;break}return s.abrupt("return");case 2:if(n=t.jobId,r=t.process,o=t.award,4===(u=t.property)){s.next=5;break}return s.abrupt("return");case 5:p=(o||{}).steps,c=void 0===p?[]:p,a.listenJobId=n,l=a.getStageTimeList(r,c),h=l.numOfFinishStages,f=l.stageList,m=l.currentStageIdx,4===Number(u)&&((d=c.map((function(t){return"".concat(t.amount,"金币")}))).push("赚金币"),g=-1!==m?m:d.length-1,a.setData({swiperStages:d,swiperCurrentIdx:g})),a.listenTask=e(e({},a.listenTask),{},{jobId:n,numOfFinishStages:h,stageList:f,currentStageIdx:m});case 10:case"end":return s.stop()}}),i)})))()},getStageTimeList:function(t,e){for(var s=0,i=0,a=[],n=0;n<e.length;n+=1){var r=e[n],o=r.amount,u=r.condition,p=u-i,c=p;t>=u?(c=0,s+=1):t>i&&(c=u-t),i=u,a.push({amount:o,condition:u,stageTime:p,stageLeftTime:c,hasListenTime:p-c})}var l=a.findIndex((function(t){return t.stageLeftTime>0}));return{numOfFinishStages:s,stageList:a,currentStageIdx:l}},startListenCountDown:function(){var t=this,e=this.listenTask;e&&(this.hasDetached||(this.updateCapsuleStyle(),"stop"!==this.properties.playStatus&&(this.stopListenCountDown(),this.listenTask.timer=setInterval((function(){var s=e.stageList,i=e.numOfFinishStages,a=e.currentStageIdx;if(!s||!s[a]||i===s.length)return t.stopListenCountDown(),void t.updateCapsuleStyle();if("play"===t.properties.playStatus){var n=s[a],r=n.stageLeftTime;if(e.listenTime+=6,e.listenTime>=r){var o=0;e.listenTime>=r&&(o=r,e.currentStageIdx+=1,t.setData({swiperCurrentIdx:e.currentStageIdx}),e.numOfFinishStages+=1,t.hasReportMv=!1),e.process+=o,n.stageLeftTime-=o,e.listenTime-=o}n.hasListenTime=n.stageTime-n.stageLeftTime+e.listenTime,t.updateCapsuleStyle()}}),6e3))))},stopListenCountDown:function(){var t=this.listenTask||{},e=t.timer;e&&(clearInterval(e),t.timer=null)},updateCapsuleStyle:function(){var t=this,e=this.listenTask||{},s=e.stageList,i=e.numOfFinishStages,a=e.currentStageIdx;if(s)if(i!==s.length){var n=s[a];if(n||!this.data.compVisible){var r=n.amount,o=n.stageTime,u=n.hasListenTime,p=this.computeProcessWidth(u,o);this.setData({compVisible:!0,capsuleText:"".concat(r,"金币"),taskCapsuleProcessWidth:p},(function(){t.reportCapsuleMv()}))}else this.setData({compVisible:!1})}else this.setData({compVisible:!0,capsuleText:"赚更多",taskCapsuleProcessWidth:0},(function(){t.reportCapsuleMv()}));else this.setData({compVisible:!1})},computeProcessWidth:function(t,e){var s=0;return t<=12&&(s+=t/12*54),t>12&&(s+=54,s+=(t-12)/(e-12)*108),s>162&&(s=162),Math.floor(s)},reportCapsuleMv:function(){if(!this.hasReportMv){var t=this.data,e=t.bookId,s=t.capsuleText;r(c,"MV",h,"mtnovel",{button_name:s,item_id:e,type:1}),this.hasReportMv=!0}},reportCapsuleMc:function(t,e){r(c,"MC",t,"mtnovel",e)},onClickCapsule:u((function(){this.triggerEvent("recordUserAction");var t=this.data,e=t.bookId,s=t.capsuleText;this.reportCapsuleMc(l,{item_id:e,button_name:s,type:1}),o({pageUrl:p})}),600),swiperCatchTouchMove:function(){return!1}}}); 
 			}); 	require("components/listen-task-capsule/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/listenCard/index.js';global.__wxRouteBegin = true; 	define("components/listenCard/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("components/listenCard/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/login-reminder/index.js';global.__wxRouteBegin = true; 	define("components/login-reminder/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault")(require("../../@babel/runtime/regenerator")),t=require("../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../utils/novelLogin.js").novelLogin,r=require("../../utils/novelComponent.js"),n=require("../../utils/util.js"),i=n.redirectToLoginPage,a=n.getFullPagePath,l=n.getCurrentRouteInfo,p=n.sendLxReport,s="undefined"!=typeof mmp,u="b_mtnovel_ad5ppl6g_mc",d="c_mtnovel_qno56p05";r({properties:{themeConfig:{type:Object,value:{}},bookId:{type:Number},globalId:{type:String}},attached:function(){p({method:"MV",bid:"b_mtnovel_ad5ppl6g_mv",valLab:{global_id:this.properties.globalId||-999,item_id:this.properties.bookId,type:"登录领福利"},cid:d})},methods:{onTapComponent:function(){var e={global_id:this.properties.globalId||-999,item_id:this.properties.bookId,type:"登录领福利"};p({method:"MC",bid:u,valLab:e,cid:d}),this.loginAndRefresh({event_id:u,event_info:e})},loginAndRefresh:function(r){var n=this;return t(e.default.mark((function t(){var p,u,d;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,o({userLoginReport:!0,loginValLab:r,waitAsync:!0,currentBookId:n.properties.bookId});case 2:if(e.sent){e.next=10;break}if(s){e.next=9;break}return p=l(),u=p.options,d=void 0===u?{}:u,n.properties.bookId&&(delete d.bookRecommend,d.bookId=n.properties.bookId,d.fromLoginPage="true"),i({pagePath:a("plugin://novel/reader",d)}),e.abrupt("return");case 9:wx.showToast({title:"该功能需要登录后才能使用",icon:"none"});case 10:case"end":return e.stop()}}),t)})))()}}}); 
 			}); 	require("components/login-reminder/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/modal/index.js';global.__wxRouteBegin = true; 	define("components/modal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({properties:{show:{type:Boolean,value:!1},title:{type:String,value:""}},data:{},methods:{clickMask:function(){},cancel:function(){this.setData({show:!1}),this.triggerEvent("cancel")},confirm:function(){this.setData({show:!1}),this.triggerEvent("confirm")}}}); 
 			}); 	require("components/modal/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/newUserWelfareModal/index.js';global.__wxRouteBegin = true; 	define("components/newUserWelfareModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../pages/welfareArea/index/utils/util.js").getUserTask;Component({data:{subTitle:""},properties:{showStopNewUserBackType:{type:String,value:"leave"}},attached:function(){var e=this;this.triggerEvent("triggerSendReport",{method:"MV",bid:"b_mtnovel_icnrytfp_mv",valLab:{}}),t({propertyIdList:"".concat(1)}).then((function(t){t.data&&t.data.data&&t.data.data.length>0&&e.setData({subTitle:t.data.data[0].subTitle})})).catch((function(){})),setTimeout((function(){e.closeModal()}),1e4)},methods:{onContinueBtnClick:function(){this.triggerEvent("triggerSendReport",{method:"MC",bid:"b_mtnovel_uekqnvy6_mc",valLab:{}}),this.closeModal()},onCloseBtnClick:function(){this.triggerEvent("triggerSendReport",{method:"MC",bid:"b_mtnovel_a2xkenms_mc",valLab:{}}),this.closeModal()},closeModal:function(){this.triggerEvent("closeNewUserWelfareModal")},stopBuble:function(){}}}); 
 			}); 	require("components/newUserWelfareModal/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/nodata/index.js';global.__wxRouteBegin = true; 	define("components/nodata/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({properties:{imageUrl:{type:String,value:""},title:{type:String,value:""},subTitle:{type:String,value:""},top:{type:Number,value:416},left:{type:Number,value:0}},data:{someData:{}},methods:{}}); 
 			}); 	require("components/nodata/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/notValidBook/index.js';global.__wxRouteBegin = true; 	define("components/notValidBook/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({properties:{isMMP:{type:Boolean,default:!1},statusBarHeight:{type:Number,default:0},customTop:{type:Number,default:20},customHeight:{type:Number,default:50},errorTitle:String,errorInfo:String,btnInfo:String},methods:{navBack:function(){this.triggerEvent("navBack")},btnClick:function(){this.triggerEvent("btnClick")}}}); 
 			}); 	require("components/notValidBook/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/novel-tab-bar/index.js';global.__wxRouteBegin = true; 	define("components/novel-tab-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault"),t=require("../../@babel/runtime/helpers/defineProperty"),n=require("../../@babel/runtime/helpers/objectSpread2"),r=e(require("../../@babel/runtime/regenerator")),a=require("../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../utils/novelComponent.js"),s=require("../../utils/tabManager.js"),o=s.novelSwitchTab,c=s.getTabList,u=s.isCurrentTab,f=s.reportTabMV,h=s.isTabListDifferent,b=s.resetTabStatus,l=s.refreshTabList,p=s.getSceneTaskPopState,d=s.changeSceneTaskPopState,T=s.TAB_ID_MAP,g=s.TAB_DIFF_KEY,v=s.requestTabCornerData,m=s.clearCornerData,k=s.requestTabClick,L=require("../../utils/util.js"),S=L.getCurrentRouteInfo,C=L.eventStore,x=L.EVENT_CONSTANTS,P=L.getCurrentPageUrl,w=L.errorReport,_=L.safeStringify,y="undefined"!=typeof mmp;i({properties:{},data:{},lifetimes:{attached:function(){var e=this;return a(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.initTabChangeListener(),e.initSceneTaskPopListener(),t.next=4,e.initNovelUserInfo();case 4:e.formatTabList(!0),e.tabInited=!0;case 6:case"end":return t.stop()}}),t)})))()},detached:function(){y&&b(),this.destroyTabChangeListener(),this.destroySceneTaskPopListener()}},pageLifetimes:{show:function(){var e=this;return a(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.tabInited){t.next=4;break}return t.next=3,e.checkLoginStatusChange();case 3:e.formatTabList(!0);case 4:case"end":return t.stop()}}),t)})))()}},methods:{onLoginStatusChange:function(){return a(r.default.mark((function e(){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,l();case 2:case"end":return e.stop()}}),e)})))()},formatTabList:function(){var e=arguments,t=this;return a(r.default.mark((function n(){var a,i,s,o,f;return r.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return a=e.length>0&&void 0!==e[0]&&e[0],n.next=3,c();case 3:i=n.sent,s=h(t.data.tabList,i),t.pageRoute||(o=S(),f=(o||{}).route,t.pageRoute=f),i.forEach((function(e){e.isCurrentTab=u(e.routeSuffix,t.pageRoute)})),s&&(t.welfareTabIndex=i.findIndex((function(e){return e.id===T.WELFARE})),t.setData({tabList:i})),t.formatTabCornerData(i,a,s);case 9:case"end":return n.stop()}}),n)})))()},formatTabCornerData:function(e,t,i){var s=this;return a(r.default.mark((function a(){var o,c,u,b;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.prev=0,r.next=3,v(t);case 3:o=r.sent,c=(e||[]).map((function(e){return n(n({},e),o[e.id]||{})})),(u=c.find((function(e){return e.isCurrentTab})))&&void 0!==u.cornerType&&(k({menuTabId:u.id,cornerIconType:u.cornerType}),u.id!==T.WELFARE&&(m(u.id),delete u.cornerType,delete u.cornerText)),b=function(){i&&(s.checkSceneTaskPopState(),f(s.pageRoute))},h(s.data.tabList,c,g)?s.setData({tabList:c},(function(){b()})):b(),r.next=14;break;case 11:r.prev=11,r.t0=r.catch(0),w({sec_category:"免费小说-底tab-后端下发tab角标错误",content:"错误信息: ".concat(r.t0.msg||r.t0.message||_(r.t0)),pageUrl:P()});case 14:case"end":return r.stop()}}),a,null,[[0,11]])})))()},handleTabChangeEvent:function(){var e=this;return a(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.formatTabList();case 1:case"end":return t.stop()}}),t)})))()},initTabChangeListener:function(){this.tabChangelistener=this.handleTabChangeEvent.bind(this),C.on(x.eventTabBarChange,this.tabChangelistener)},destroyTabChangeListener:function(){C.off(x.eventTabBarChange,this.tabChangelistener)},initSceneTaskPopListener:function(){var e=this;this.sceneTaskPopListener=function(t){var n=t.state;d(n),e.checkSceneTaskPopState()},C.on(x.eventShowSceneTaskPop,this.sceneTaskPopListener)},destroySceneTaskPopListener:function(){C.off(x.eventShowSceneTaskPop,this.sceneTaskPopListener)},checkSceneTaskPopState:function(){var e=p();this.welfareTabIndex>-1&&e!==this.data.tabList[this.welfareTabIndex].sceneTaskPopVisible&&this.setData(t({},"tabList[".concat(this.welfareTabIndex,"].sceneTaskPopVisible"),e))},switchTab:function(e){var r=((e||{}).currentTarget||{}).dataset||{},a=r.routeSuffix,i=r.pagePath,s=r.name,c=r.tabId,f=r.cornerType;if(d(!1),this.checkSceneTaskPopState(),!u(a,this.pageRoute)){void 0!==f&&k({menuTabId:c,cornerIconType:f}),Number(c)!==T.WELFARE&&m(c);var h=getCurrentPages(),b=h[h.length-1],l={title:s,status:"选中",sub_title:f||"无角标"};this.triggerEvent("triggerLxReport",{method:"MC",bid:"b_mtnovel_sllltm9d_mc",valLab:l,cid:"c_mtnovel_ht799rn0",tag:{ctx:b,key:"mtnovel",value:t({},"c_mtnovel_ht799rn0",n({bid:"b_mtnovel_sllltm9d_mc"},l))}}),o({url:i})}}}}); 
 			}); 	require("components/novel-tab-bar/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/public/book-feed/index.js';global.__wxRouteBegin = true; 	define("components/public/book-feed/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault"),t=require("../../../@babel/runtime/helpers/defineProperty"),o=require("../../../@babel/runtime/helpers/objectSpread2"),r=e(require("../../../@babel/runtime/regenerator")),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../utils/index.js"),s=require("../../../utils/request.js"),a=require("../../../utils/util.js"),d=a.imageUrlFormat,c=a.formatHeat,l=a.formatScore,h=a.safeStringify,m=a.errorReport,u=a.getFullPagePath,p="b_group_2pc66eid_mc",g="c_group_wu1v12es",b="".concat("https://web.meituan.com/","novel/homepage/guesslike");Component({data:{listHeight:2060,recommendBookList:[],currentRecommendPage:0,showComponent:!1,requestFail:!1,noLoadMore:!0,isSkeleton:!0,windowHeight:1e3},properties:{refreshTag:{type:Number,observer:function(e,t){e!==t&&this.refreshRecommendBook()}},loadMoreTag:{type:Number,observer:function(e,t){e!==t&&(this.data.noLoadMore||this.appendRecommendBook({isLoadMore:!0}))}},pageSource:{type:String}},pageLifetimes:{show:function(){var e=this.getToken();this.firstRequest||this.token||!e||(this.token=e,this.setData({noLoadMore:!1}),this.refreshRecommendBook())},hide:function(){this.ptReport.pageHideReduce()}},attached:function(){this.novelScene="0210",this.requestReported=!1,this.firstRequest=!0;var e=n(),t=e.globalApp,o=e.wx,r=e.ptReport,i=e.lxSDK;this.globalApp=t,this.ptReport=r,this.wx=o,this.lxSDK=i;var s=this.getToken();s&&(this.token=s,this.setData({noLoadMore:!1})),this.refreshRecommendBook()},detached:function(){var e=this;return i(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.clearObserver(),e.ptReport.pageHideReduce();case 2:case"end":return t.stop()}}),t)})))()},methods:{getToken:function(){return((this.globalApp||{}).globalData||{}).token},getWindowHeight:function(){var e=this;wx.getSystemInfo({success:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=t.windowHeight;e.setData({windowHeight:o})}})},refreshRecommendBook:function(){var e=this;this.totalRecommendBook=0,this.allRecommendBookList=[],this.listHeightUpdated=!1,this.currentRecommendPage=0,this.uploadedBookIndex=[],this.setData({isSkeleton:!0,showComponent:!1,recommendBookList:[]},(function(){e.appendRecommendBook()}))},jumpToReader:function(e){var t=u("plugin://novel/reader",{bookId:e,novelScene:this.novelScene,from:"mine",globalId:this.globalId});this.ptReport.recordAction("entertainment_book_feed_click",{type:"navigate"}),this.wx.navigateTo({url:t,fail:function(e){wx.hideLoading(),wx.hideToast(),wx.showToast({title:"页面跳转失败",icon:"none",duration:1e3}),m({sec_category:"娱乐大厅-精品力荐模块-跳转失败",content:"报错信息：".concat(h(e))})}})},onClickRecommendBook:function(e){var r=((e||{}).currentTarget||{}).dataset||{},i=r.bookId,n=r.index;if(this.lxSDK){var s={item_id:i,item_index:n,page_source:this.properties.pageSource,global_id:this.globalId||-999,pageinfo:this.novelScene};this.lxSDK.clearTag(this),this.lxSDK.setTagWithCtx(this,"group",t({},g,o(o({},s),{},{bid:p}))),this.lxSDK.moduleClick(p,s,{cid:g,category:"group"})}this.jumpToReader(i)},onTapRetry:function(){this.appendRecommendBook(),this.setData({requestFail:!1})},handleRequestError:function(e){this.setData({requestFail:!0,isSkeleton:!1}),m({sec_category:"娱乐大厅-精品力荐模块-获取书籍列表失败",content:"报错信息：".concat(h(e))})},appendRecommendBook:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=t.isLoadMore,r=void 0!==o&&o;this.requestReported||this.ptReport.recordAction("entertainment_book_feed_render",{type:"render"});var i={pageSize:20,interest:0,recommendScene:7};r&&(i.globalId=this.globalId),s({url:b,data:i,success:function(t){e.firstRequest=!1;var o=[],r=((t||{}).data||{}).data||{},i=r.bookList,n=r.globalId;if(e.globalId=n,i&&i.length>0){(o=i).forEach((function(t){t.index=e.totalRecommendBook,e.totalRecommendBook+=1,t.heat=c(t.heat),t.score=l(t.score),t.coverImageUrl=d(t.coverImageUrl,70,93)}));var s=e.data.recommendBookList;s.push(o),e.allRecommendBookList.push(o),e.currentRecommendPage+=1,e.setData({recommendBookList:s,showComponent:!0,requestFail:!1,isSkeleton:!1},(function(){e.initPageObserver(),e.initRecommendBookObserver(),e.requestReported||(e.ptReport.reduceAction("entertainment_book_feed_render",{type:"render",val:1}),e.requestReported=!0)}))}else e.handleRequestError({msg:"后端返回接口数据异常",res:t})},fail:function(t){e.firstRequest=!1,e.handleRequestError(t)}},{needCommonParam:!0})},initPageObserver:function(){var e=this;this.pageObserver&&this.pageObserver.disconnect(),this.pageObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({top:3*this.data.windowHeight,bottom:3*this.data.windowHeight}),this.pageObserver.observe(".recommend-book-list",(function(o){e.listHeightUpdated||e.setData({listHeight:o.boundingClientRect.height},(function(){e.listHeightUpdated=!0}));var r=Number(o.dataset.index),i=e.allRecommendBookList[r];o.intersectionRatio<=0?e.setData(t({},"recommendBookList[".concat(r,"]"),[])):e.data.recommendBookList[r]&&e.data.recommendBookList[r].length||e.setData(t({},"recommendBookList[".concat(r,"]"),i))}))},initRecommendBookObserver:function(){var e=this;this.recommendBookObserver&&this.recommendBookObserver.disconnect(),this.recommendBookObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport(),this.recommendBookObserver.observe(".recommend-book-view",(function(t){if(t.intersectionRatio>0&&e.uploadedBookIndex.indexOf(t.dataset.index)<0){if(e.uploadedBookIndex.push(t.dataset.index),!e.lxSDK)return;var o={item_id:t.dataset.bookId,item_index:t.dataset.index,page_source:e.properties.pageSource,global_id:e.globalId||-999,pageinfo:e.novelScene};e.lxSDK.moduleView("b_group_2pc66eid_mv",o,{cid:g,category:"group"})}}))},clearObserver:function(){this.pageObserver&&this.pageObserver.disconnect(),this.recommendBookObserver&&this.recommendBookObserver.disconnect()}}}); 
 			}); 	require("components/public/book-feed/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/public/novel-mine/index.js';global.__wxRouteBegin = true; 	define("components/public/novel-mine/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault"),t=require("../../../@babel/runtime/helpers/defineProperty"),o=require("../../../@babel/runtime/helpers/objectSpread2"),i=e(require("../../../@babel/runtime/regenerator")),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../utils/index.js"),r=require("../../../utils/util.js"),s=r.safeStringify,c=r.errorReport,h=r.getFullPagePath,l=require("../../../utils/request.js"),p="c_a3br2oqo",u="".concat("https://web.meituan.com/","api/miniprogram/my/novelZone"),d=[{text:"推荐",imageUrl:"https://p0.meituan.net/travelcube/ee51cbf42f1df5f31e4ca6c0ccd6214d1945.png"},{text:"连载中",imageUrl:"https://p0.meituan.net/travelcube/7761e1042f2c230f902be800d36806ba1999.png"},{text:"暂停中",imageUrl:"https://p0.meituan.net/travelcube/425959130f3624695e6c3a38f67e77c11006.png"},{text:"已完本",imageUrl:"https://p1.meituan.net/travelcube/2d3609edfaf320f67cfbee391339177e1105.png"},{text:"已更新",imageUrl:"https://p0.meituan.net/travelcube/cf1779ebdfee176495fc46d261f1469c2361.png"}];Component({data:{showComp:!1,bookFixed:!1},properties:{},pageLifetimes:{show:function(){this.compInited&&this.initComponent()}},attached:function(){var e=this,t=a(),o=t.globalApp,i=t.wx,n=t.lxSDK,r=t.event,s=t.ptReport;this.globalApp=o,this.wx=i,this.lxSDK=n,this.appEvent=r,this.ptReport=s,this.appEvent&&(this.handleLoginBind=this.handleLogin.bind(this),this.handleLogoutBind=this.handleLogout.bind(this),this.appEvent.on("login",(function(t){e.handleLoginBind(t)})),this.appEvent.on("logout",(function(){e.handleLogoutBind()}))),this.reportedBookIndexes=[],this.compInited||this.initComponent()},detached:function(){var e=this;return n(i.default.mark((function t(){return i.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.appEvent&&(e.appEvent.off("login",e.handleLoginBind),e.appEvent.off("logout",e.handleLogoutBind)),e.clearBookObserver();case 2:case"end":return t.stop()}}),t)})))()},methods:{getUserInfo:function(){var e=(this.globalApp||{}).globalData||{};return{token:e.token,openId:e.openId}},initComponent:function(){this.checkLogin()?this.requestZoneBook():this.setShowComp(!1)},requestZoneBook:function(){var e=this;l({url:u,header:{token:this.token},data:{openId:this.openId,recommendScene:5},success:function(t){var o=(t||{}).data,i=o||{},n=i.code,a=i.data;a&&0===n?e.handleBookData(a):(c({sec_category:"免费小说-我的专区-接口请求异常",content:o}),e.setShowComp(!1))},fail:function(t){c({sec_category:"免费小说-我的专区-接口请求异常",content:t}),e.setShowComp(!1)}},{needCommonParam:!0})},handleBookData:function(e){var t=this,o=e||{},i=o.showZone,n=o.title,a=o.subTitle,r=o.subTitleLink,s=o.bookList;if(i){this.titleJumpLink=r;var c=s.filter((function(e){return t.isBookValid(e)}));c.forEach((function(e){e.bookName.length>5&&(e.isBlur=!0),d.forEach((function(t){t.text===e.bookStatus&&(e.tagUrl=t.imageUrl)}))})),c.length>=4?(this.reportedBookIndexes=[],this.setShowComp(!0),this.setData({bookList:c,title:n||"我的小说",subTitle:r?a:"",bookFixed:4===c.length},(function(){t.lxSDK.moduleView("b_group_n8ao5wws_mv",{},{cid:p,category:"group"}),t.initBookObserver()}))):this.setShowComp(!1)}else this.setShowComp(!1)},isBookValid:function(e){var t=e.bookId,o=e.bookName,i=e.coverImageUrl,n=e.bookLink;return t&&o&&i&&n},checkLogin:function(){var e=this.getUserInfo(),t=e.token,o=e.openId;return t&&(this.token=t),o&&(this.openId=o),!(!this.token||!this.openId)},setShowComp:function(e){var t=this;this.data.showComp!==e?this.setData({showComp:e},(function(){t.compInited=!0})):this.compInited=!0},handleLogin:function(e){var t=(e||{}).token,o=void 0===t?"":t;this.token!==o&&(this.token=o,this.initComponent())},handleLogout:function(){this.setShowComp(!1),this.token="",this.openId=""},handleClickTitle:function(){var e=this;this.lxSDK.clearTag(this);var i={pageinfo:"0209"};this.lxSDK.setTagWithCtx(this,"group",t({},p,o({bid:"b_group_n8ao5wws_mc"},i))),this.lxSDK.moduleClick("b_group_n8ao5wws_mc",i,{cid:p,category:"group"}),this.titleJumpLink&&(this.ptReport.recordAction("mine_novel_click",{type:"navigate"}),this.wx.navigateTo({url:this.titleJumpLink,fail:function(t){c({sec_category:"免费小说-我的专区-跳转失败",content:"标题点击，目标页面：".concat(e.titleJumpLink,"，失败原因：").concat(s(t))})}}))},handleClickBook:function(e){var i=((e||{}).currentTarget||{}).dataset.index,n=this.data.bookList[i]||{},a={item_id:n.bookId,item_index:i,global_id:n.globalId||-999,pageinfo:"0209",extentions_type:n.extraData||-999};if(this.lxSDK.clearTag(this),this.lxSDK.setTagWithCtx(this,"group",t({},p,o(o({},a),{},{bid:"b_group_am4qf6x4_mc"}))),this.lxSDK.moduleClick("b_group_am4qf6x4_mc",a,{cid:p,category:"group"}),n.bookLink){var r=h(n.bookLink,{globalId:n.globalId});this.ptReport.recordAction("mine_novel_click",{type:"navigate"}),this.wx.navigateTo({url:r,fail:function(e){c({sec_category:"免费小说-我的专区-跳转失败",content:"书籍点击，目标页面：".concat(r,"，失败原因：").concat(s(e))})}})}},initBookObserver:function(){var e=this;this.bookObserver&&this.bookObserver.disconnect(),this.bookObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport(),this.bookObserver.observe(".book-item",(function(t){if(t.intersectionRatio>0){var o=((t||{}).dataset||{}).index;if(e.reportedBookIndexes.indexOf(o)<0){e.reportedBookIndexes.push(o);var i=e.data.bookList[o]||{},n={item_id:i.bookId,item_index:o,global_id:i.globalId||-999,pageinfo:"0209",extentions_type:i.extraData||-999};e.lxSDK.moduleView("b_group_am4qf6x4_mv",n,{cid:p,category:"group"})}}}))},clearBookObserver:function(){this.bookObserver&&this.bookObserver.disconnect()}}}); 
 			}); 	require("components/public/novel-mine/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/public/recommend-for-entertainment/index.js';global.__wxRouteBegin = true; 	define("components/public/recommend-for-entertainment/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../utils/index.js"),i=require("../../../utils/util.js"),r=i.imageUrlFormat,n=i.formatHeat,a=i.errorReport,s=i.safeStringify,l=i.getFullPagePath,c=require("../../../utils/request.js"),h="".concat("https://web.meituan.com/","novel/homepage/recommend"),d="c_group_wu1v12es",u="b_group_lixt5jhz_mc";Component({properties:{refreshTag:{type:Number,value:0,observer:function(e){e&&this.getBookList()}},pageSource:{type:String}},data:{bookList:[],dataShow:!1,isSkeleton:!0,contentWidth:816},lifetimes:{attached:function(){this.showStatusList=[],this.firstRequest=!0;var e=o(),t=e.globalApp,i=e.wx,r=e.ptReport,n=e.lxSDK;this.globalApp=t,this.wx=i,this.ptReport=r,this.lxSDK=n;var a=this.getToken();this.token=a,this.ptReport.recordAction("entertainment_recommend_novel_render",{type:"render"}),this.getBookList()},detached:function(){this.ptReport.pageHideReduce(),this.novelObserver&&this.novelObserver.disconnect()}},pageLifetimes:{hide:function(){this.ptReport.pageHideReduce()},show:function(){var e=this.getToken();this.firstRequest||this.token||!e||(this.token=e,this.getBookList())}},methods:{getToken:function(){return((this.globalApp||{}).globalData||{}).token},getBookList:function(){var e=this;this.setData({isSkeleton:!0,dataShow:!1}),c({method:"GET",url:h,data:{interest:0,pageSize:8,recommendScene:6,subTab:0}},{needCommonParam:!0}).then((function(t){e.firstRequest=!1;var o=[],i=((t||{}).data||{}).data||{},a=i.bookList,s=i.globalId;if(e.globalId=s,!(Array.isArray(a)&&a.length>=5))throw new Error("热门小说推荐接口异常，返回值：".concat(JSON.stringify(t)," "));var l=(o=a).length;e.showStatusList=new Array(l).fill(!1),o.forEach((function(e){e.isBlur=e.bookName.length>6,e.coverImageUrl=r(e.coverImageUrl,72,95),e.heat=n(e.heat)}));var c=144*l+24*(l-1);e.setData({bookList:o,contentWidth:c,dataShow:!0,isSkeleton:!1},(function(){e.ptReport.reduceAction("entertainment_recommend_novel_render",{type:"render",val:1}),e.initNovelObserver()}))})).catch((function(t){e.firstRequest=!1,wx.hideLoading(),wx.hideToast(),wx.showToast({title:"获取数据异常，请稍后重试",icon:"none",duration:1e3}),e.setData({dataShow:!1,isSkeleton:!1});var o=(t||{}).message;a({sec_category:"娱乐大厅-热门小说模块-获取书籍列表失败",content:"报错信息：".concat(s(o))})}))},handleViewNovel:function(o){var i=(o&&o.currentTarget&&o.currentTarget.dataset||{}).index,r=(this.data.bookList[i]||{}).bookId,n={item_id:r,item_index:i,page_source:this.data.pageSource,global_id:this.globalId||-999,pageinfo:"0210"};this.lxSDK.clearTag(this),this.lxSDK.setTagWithCtx(this,"group",e({},d,t(t({},n),{},{bid:u}))),this.lxSDK.moduleClick(u,n,{cid:d,category:"group"}),this.jumpToReader(r)},jumpToReader:function(e){var t=l("plugin://novel/reader",{bookId:e,novelScene:"0210",from:"mine",globalId:this.globalId});this.ptReport.recordAction("entertainment_recommend_novel_click",{type:"navigate"}),this.wx.navigateTo({url:t,fail:function(e){wx.hideLoading(),wx.hideToast(),wx.showToast({title:"页面跳转失败",icon:"none",duration:1e3}),a({sec_category:"娱乐大厅-热门小说模块-跳转失败",content:"报错信息：".concat(s(e))})}})},initNovelObserver:function(){var e=this;this.novelObserver&&this.novelObserver.disconnect(),this.novelObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport(),this.novelObserver.observe(".bookshelf-item-container",(function(t){if(t&&t.intersectionRatio>0){var o=(t.dataset||{}).index;if(!e.showStatusList[o]){var i=(e.data.bookList[o]||{}).bookId;e.showStatusList[o]=!0;var r={item_id:i,item_index:o,page_source:e.data.pageSource,global_id:e.globalId||-999,pageinfo:"0210"};e.lxSDK.moduleView("b_group_lixt5jhz_mv",r,{cid:d,category:"group"}),e.showStatusList.includes(!1)||e.novelObserver&&e.novelObserver.disconnect()}}}))}}}); 
 			}); 	require("components/public/recommend-for-entertainment/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/public/recommend-list-book-comp/index.js';global.__wxRouteBegin = true; 	define("components/public/recommend-list-book-comp/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({properties:{bookInfo:{type:Object},isSkeleton:{type:Boolean}},data:{}}); 
 			}); 	require("components/public/recommend-list-book-comp/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/rank-list-book/index.js';global.__wxRouteBegin = true; 	define("components/rank-list-book/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({properties:{bookInfo:{type:Object},rank:{type:Number}},data:{rankIconUrl:["https://p0.meituan.net/travelcube/23302903a82ee31b1c4dd80b4fe50e7f3019.png","https://p0.meituan.net/travelcube/06e39f88c4a2e1d53ea9e3a2bea1358d2511.png","https://p1.meituan.net/travelcube/cc1e9b02c15f69cdb77e432c6045a3a82758.png"]}}); 
 			}); 	require("components/rank-list-book/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/rank-list/index.js';global.__wxRouteBegin = true; 	define("components/rank-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault"),t=require("../../@babel/runtime/helpers/defineProperty"),a=require("../../@babel/runtime/helpers/objectSpread2"),r=require("../../@babel/runtime/helpers/slicedToArray"),i=e(require("../../@babel/runtime/regenerator")),n=require("../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../utils/request.js"),s=require("../../utils/util.js"),u=s.formatHeat,b=s.imageUrlFormat,l=s.errorReport,c=s.getCurrentPageUrl,d=s.getFullPagePath,h=require("../../utils/novelComponent.js"),v="https://web.meituan.com/",k="".concat(v,"novel/homepage/recommend"),g="".concat(v,"novel/homepage/tab"),T="c_mtnovel_ht799rn0",f="b_mtnovel_xeqj2oko_mv",m="b_mtnovel_c5l0dph5_mv",p=[{key:0,title:"推荐榜"},{key:1,title:"完结榜"},{key:2,title:"经典榜"}],y=p[0],L=p[1],_=[{key:0,title:"推荐",subTabList:[y,L]},{key:1,title:"男生",subTabList:[y,L]},{key:2,title:"女生",subTabList:[y,L]},{key:3,title:"出版",subTabList:[y,p[2]]}],B=[{key:0,title:"推荐榜"}];h({properties:{novelScene:{type:String},rankBookRefreshTag:{type:Number,value:0,observer:function(e,t){e!==t&&this.refreshRankBook()}},tabRefreshTag:{type:Number,value:0,observer:function(e,t){e!==t&&this.getTabList()}}},data:{tabList:_,subTabList:B,currentTab:0,currentSubTab:0,rankBookGroup:[],rankBookCount:0,rankBookRequestFail:!1},lifetimes:{attached:function(){var e=this;return n(i.default.mark((function t(){return i.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.isMMP="undefined"!=typeof mmp,t.next=3,e.initNovelUserInfo();case 3:return t.next=5,e.getTabList();case 5:e.getRankBook();case 6:case"end":return t.stop()}}),t)})))()},detached:function(){this.destroyBookObserver()}},methods:{tabKeyToTitle:function(e){var t=(_.find((function(t){return(t||{}).key===e}))||{}).title;return void 0===t?"":t},subTabKeyToTitle:function(e){var t=(p.find((function(t){return(t||{}).key===e}))||{}).title;return void 0===t?"":t},getDefaultSubTab:function(e){var t=(_.find((function(t){return(t||{}).key===e}))||{}).subTabList;return void 0===t?B:t},getCurrentSubTabIndex:function(){var e=this;return this.data.subTabList.findIndex((function(t){return(t||{}).key===e.data.currentSubTab}))},formatTabData:function(e){var t=this,a=_;return Array.isArray(e)&&e.length>0&&(a=e.map((function(e){var a=e||{},r=a.interest,i=a.tabName,n=a.subTabList,o=[];return o=n&&Array.isArray(n)&&0!==n.length?n.map((function(e){var a=e.tabValue;return{key:a,title:e.tabName||t.subTabKeyToTitle(a)}})):t.getDefaultSubTab(r),{key:r,title:i||t.tabKeyToTitle(r),subTabList:o}}))),a},setInitTab:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],a=r(t,1),i=a[0],n=i||{},o=n.key,s=n.title,u=n.subTabList,b=void 0===u?[]:u,l=r(b,1),c=l[0],d=c||{},h=d.key;this.setData({tabList:t,subTabList:b,currentTab:o,currentSubTab:h},(function(){e.triggerEvent("triggerTabChange",{tabKey:o,tabTitle:s}),t.forEach((function(t){var a=(t||{}).title;e.triggerEvent("triggerLxReport",{method:"MV",bid:f,valLab:{title:a},cid:T})})),b.forEach((function(t,a){var r=(t||{}).title;e.triggerEvent("triggerLxReport",{method:"MV",bid:m,valLab:{index:a,tab_name:r,type:s},cid:T})}))}))},handleTabRequestFail:function(e){var t=this;e&&l({sec_category:"免费小说-阅读器页-tab列表请求异常",content:e,pageUrl:c()}),this.setData({tabList:_,subTabList:this.getDefaultSubTab(0),currentTab:0,currentSubTab:0},(function(){t.triggerEvent("triggerTabChange",{tabKey:0,tabTitle:"推荐"})}))},getTabList:function(){var e=this;return new Promise((function(t){o({url:g,data:{},header:{token:e.token,uuid:e.uuid},success:function(a){var r=(a||{}).data,i=r||{},n=i.code,o=i.data;if(0!==n||!o)return e.handleTabRequestFail(r),t();var s=(o||{}).tabList,u=e.formatTabData(s);return e.setInitTab(u),t()},fail:function(){e.handleTabRequestFail(),t()}},{needCommonParam:!0})}))},formatBookList:function(e){var t={rankBookCount:0,rankBookGroup:[]},a={code:0,data:e};if(!e||!Array.isArray(e))return this.handleRankBookRequestFail(a),t;var r=e.filter((function(e){var t=e||{},a=t.bookId,r=t.bookName,i=t.coverImageUrl;return a&&r&&i}));r.length>16&&(r=r.slice(0,16));var i=r.length;if(0===i)return this.handleRankBookRequestFail(a),t;r.forEach((function(e,t){e.heat=u(e.heat),e.coverImageUrl=b(e.coverImageUrl,51,68),e.rank=t+1}));for(var n=[];r.length>0;){for(var o=[],s=0;s<4&&r.length>0;){var l=r.shift();o.push(l),s+=1}n.push(o)}return{rankBookCount:i,rankBookGroup:n}},handleRankBookRequestFail:function(e){e&&l({sec_category:"免费小说-阅读器页-推荐榜数据请求异常",content:e,pageUrl:c()}),this.setData({rankBookRequestFail:!0})},getRankBook:function(){var e=this,t=Date.now();o({url:k,data:{interest:this.data.currentTab,subTab:this.data.currentSubTab,pageSize:16,recommendScene:1},timeout:2e4,success:function(a){var r=Date.now(),i=(a||{}).data,n=i||{},o=n.data;if(0===n.code&&o){var s=o||{},u=s.bookList,b=s.globalId;e.globalId=b;var l=e.formatBookList(u),c=l.rankBookCount,d=l.rankBookGroup,h=Date.now();e.setData({rankBookGroup:d,rankBookCount:c},(function(){var a=Date.now();e.initBookObserver(),e.triggerEvent("triggerPerformanceReport",{requestStartTime:t,requestEndTime:r,setDataStartTime:h,setDataEndTime:a})}))}else e.handleRankBookRequestFail(i)},fail:function(){e.handleRankBookRequestFail()}},{needCommonParam:!0})},refreshRankBook:function(){this.setData({rankBookGroup:[],rankBookCount:0,rankBookRequestFail:!1}),this.getRankBook()},getSubTabList:function(e){var t=B;return this.data.tabList.forEach((function(a){var r=a.key,i=a.subTabList;r===e&&(t=i)})),t},onClickTab:function(e){var t=this,a=((e||{}).target||{}).dataset||{},i=a.tabKey,n=a.tabTitle;if(void 0!==i){if(this.data.currentTab!==i){var o=this.getSubTabList(i),s=(r(o||[],1)[0]||{}).key,u=void 0===s?0:s;this.setData({currentTab:i,subTabList:o,currentSubTab:u},(function(){o.forEach((function(e,a){var r=(e||{}).title;t.triggerEvent("triggerLxReport",{method:"MV",bid:m,valLab:{index:a,tab_name:r,type:n},cid:T})}))})),this.refreshRankBook(),this.triggerEvent("triggerTabChange",{tabKey:i,tabTitle:n})}this.triggerEvent("triggerLxReport",{method:"MC",bid:"b_mtnovel_xeqj2oko_mc",valLab:{title:n},cid:T})}},onClickSubTab:function(e){var t=((e||{}).target||{}).dataset||{},a=t.subTabKey,r=t.subTabTitle,i=t.subTabIndex;void 0!==a&&this.data.currentSubTab!==a&&(this.setData({currentSubTab:a}),this.refreshRankBook());var n={index:i,tab_name:r,type:this.tabKeyToTitle(this.data.currentTab)};this.triggerEvent("triggerLxReport",{method:"MC",bid:"b_mtnovel_c5l0dph5_mc",valLab:n,cid:T})},onClickRankBook:function(e){var r=((e||{}).currentTarget||{}).dataset||{},i=r.bookId,n=r.index;!1===r.collected&&this.isMMP?this.jumpToIntroduction(i):this.jumpToReader(i);var o={item_id:i,item_index:n,sub_tab_index:this.getCurrentSubTabIndex(),sub_tab_name:this.subTabKeyToTitle(this.data.currentSubTab),tab_name:"推荐榜",type:this.tabKeyToTitle(this.data.currentTab),global_id:this.globalId||-999},s={key:"mtnovel",value:t({},T,a({bid:"b_mtnovel_6akzv7en_mc"},o))};this.triggerEvent("triggerLxReport",{method:"MC",bid:"b_mtnovel_6akzv7en_mc",valLab:o,tag:s,cid:T})},initBookObserver:function(){var e=this;this.reportedBookIdList=[];var t=this.getCurrentSubTabIndex(),a=this.subTabKeyToTitle(this.data.currentSubTab),r=this.tabKeyToTitle(this.data.currentTab);this.destroyBookObserver(),this.bookObserver=this.createIntersectionObserver({observeAll:!0}).relativeTo(".rank-book-swiper"),this.bookObserver.observe(".rank-book-item",(function(i){if(i.intersectionRatio>0){var n=(i||{}).dataset||{},o=n.bookId,s=n.index;if(o)if(e.reportedBookIdList.findIndex((function(e){return e===o}))<0){e.reportedBookIdList.push(o);var u={item_id:o,item_index:s,sub_tab_index:t,sub_tab_name:a,tab_name:"推荐榜",type:r,global_id:e.globalId||-999};e.triggerEvent("triggerLxReport",{method:"MV",bid:"b_mtnovel_6akzv7en_mv",valLab:u,cid:T})}}}))},destroyBookObserver:function(){this.bookObserver&&this.bookObserver.disconnect()},jumpToReader:function(e){var t=d(this.isMMP?"/pages/reader/index":"plugin://novel/reader",{bookId:e,novelScene:this.properties.novelScene,globalId:this.globalId});wx.navigateTo({url:t})},jumpToIntroduction:function(e){var t=d("/pages/community/bookIntroduction/index",{bookId:e,novelScene:this.properties.novelScene,globalId:this.globalId});wx.navigateTo({url:t})}}}); 
 			}); 	require("components/rank-list/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/reader-config/index.js';global.__wxRouteBegin = true; 	define("components/reader-config/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault")(require("../../@babel/runtime/regenerator")),t=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../@babel/runtime/helpers/objectSpread2"),r=require("../../utils/request.js"),o=require("../../utils/util.js"),i=o.eventStore,a=o.EVENT_CONSTANTS,s=require("./theme.js").themeValue,h=require("../../utils/storage.js").setStorage,u={simulate:"仿真",overlap:"覆盖",move:"平移",vertical:"上下"},c="".concat("https://web.meituan.com/","novel/contents/list"),g="undefined"!=typeof mmp;Component({data:{hideBookContentPanel:!0,setVisible:!1,validMode:[{name:"overlap",chName:"覆盖"},{name:"move",chName:"平移"},{name:"vertical",chName:"上下"}],blockSize:48,bookName:"",authorName:"",coverImageUrl:"",volumeList:[],updateInfo:"",isMMP:g,selfThemeConfig:s.white,currentFontSize:0,currentTurnMode:""},properties:{showConfig:{type:Boolean,value:!1,observer:function(e){var t=this;this.setData({hideBookContentPanel:!0,setVisible:!1},(function(){t.handleDialogChange()})),e||this.clearContentSlider()}},themeConfig:{type:Object,value:{},observer:function(e){if(e){var t=s[e.name]||s.white;this.setData({selfThemeConfig:n(n({},e),t)}),this.changeStatusBarTextColor()}}},sliderValue:{type:Number,value:-1},bookId:{type:Number,observer:function(){this.bookContents=null}},prevChapterExist:Boolean,nextChapterExist:Boolean,sliderMax:Number,fontSize:Number,currentTurn:String,windowWidth:Number,currentChapterId:Number,showSetRedDot:Boolean,readingPercent:Number,contentPadding:Number,shelfTop:Number,collected:Boolean},attached:function(){this.bookContentsListener=this.bookContentsChange.bind(this),i.on(a.eventReaderBookContentChange,this.bookContentsListener)},detached:function(){i.off(a.eventReaderBookContentChange,this.bookContentsListener),this.clearRefreshScreenBrightTimer()},methods:{autoRefreshScreenBright:function(){var e=this;this.refreshScreenBrightTimer=setInterval((function(){e.data.setVisible?e.refreshScreenBrightness():e.clearRefreshScreenBrightTimer()}),500)},clearRefreshScreenBrightTimer:function(){this.refreshScreenBrightTimer&&(clearInterval(this.refreshScreenBrightTimer),this.refreshScreenBrightTimer=null)},refreshScreenBrightness:function(){var e=this;wx.getScreenBrightness({success:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=t.value,r=void 0===n?0:n;e.setData({phoneLight:parseInt(100*r,10)})}})},changePhoneLight:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.detail||{},n=t.value;wx.setScreenBrightness({value:n/100})},triggerBookContents:function(e){this.triggerEvent("recordUserAction"),this.data.hideBookContentPanel?this.showBookContents(e):this.hideBookContents()},showBookContents:function(n){var r=this;return t(e.default.mark((function t(){var o,i,a,s,h,u,c,g,d,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r.setData({hideBookContentPanel:!1,setVisible:!1},(function(){r.handleDialogChange(),r.triggerEvent("triggerAudioBarControl",{needToShowAudioBar:!1})})),e.next=3,r.requestContentsData();case 3:o=e.sent,a=(i=o||{}).bookName,s=i.authorName,h=i.coverImageUrl,u=i.desc,c=void 0===u?"":u,g=i.volumeList,r.setData({bookName:a,authorName:s,coverImageUrl:h,volumeList:g,updateInfo:c}),d=(n||{}).currentTarget,l=d&&d.dataset||{},"config"===l.btnName&&r.sendReport("MC","b_mtnovel_s34oo6bi_mc",{button_name:"目录",sub_title:""});case 9:case"end":return e.stop()}}),t)})))()},hideBookContents:function(){var e=this;this.setData({hideBookContentPanel:!0},(function(){e.handleDialogChange(),e.triggerEvent("triggerAudioBarControl",{needToShowAudioBar:!0})}))},reportReadMode:function(){var e=this,t=this.data,n=t.setVisible,r=t.validMode,o=t.turn;n&&r&&r.length>0&&r.forEach((function(t){var n=(t||{}).chName;e.sendReport("MV","b_mtnovel_m3zk9od2_mv",{button_name:n,type:u[o]})}))},changeSetVisivle:function(){var e=this;this.triggerEvent("recordUserAction");var t=!this.data.setVisible;this.setData({setVisible:t,hideBookContentPanel:!0},(function(){e.handleDialogChange(),e.triggerEvent("triggerAudioBarControl",{needToShowAudioBar:!t})})),t&&(this.refreshScreenBrightness(),this.autoRefreshScreenBright(),h("novel-set-reddot","1")),this.sendReport("MC","b_mtnovel_s34oo6bi_mc",{button_name:"设置",sub_title:this.data.showSetRedDot?"字号":""}),this.triggerEvent("hideRedDot"),this.reportReadMode()},bookContentsChange:function(e){e&&this.data.bookId===e.bookId&&(this.bookContents=e.data||e.contentData)},requestContentsData:function(){var n=this;return t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n.data.bookId){e.next=2;break}return e.abrupt("return",Promise.resolve());case 2:if(!n.bookContents){e.next=4;break}return e.abrupt("return",Promise.resolve(n.bookContents));case 4:return e.abrupt("return",new Promise((function(e,t){r({url:c,data:{bookId:n.data.bookId},success:function(r){var o=r&&r.data||{},i=o.code,a=o.data;0===i&&a?(n.bookContents=a,e(a)):t({})},fail:function(){t({})}},{needCommonParam:!0})})));case 5:case"end":return e.stop()}}),t)})))()},handleDialogChange:function(){this.triggerEvent("dialogChange",{setVisible:this.data.setVisible,hideBookContentPanel:this.data.hideBookContentPanel})},clearContentSlider:function(){this.contentSliderComp||(this.contentSliderComp=this.selectComponent("#contentSlider")),this.contentSliderComp&&this.contentSliderComp.clearOriginPoint()},changeContent:function(e){this.triggerEvent("recordUserAction"),this.triggerEvent("changeContent",e.detail)},dragSlider:function(e){this.triggerEvent("dragSlider",e.detail)},showOriginPoint:function(e){this.triggerEvent("showOriginPoint",e.detail)},reduceFontSize:function(){var e=this.data.fontSize;e&&Number(e)-1>=15&&this.changeFontSize(Number(e)-1)},addFontSize:function(){var e=this.data.fontSize;e&&Number(e)+1<=40&&this.changeFontSize(Number(e)+1)},changeFontSize:function(e){this.triggerEvent("fontSizeChange",{value:e})},addToShelf:function(){this.triggerEvent("addShelf")},goToPrevChapterInConfig:function(){this.triggerEvent("recordUserAction"),this.triggerEvent("goToPrevChapterInConfig")},goToNextChapterInConfig:function(){this.triggerEvent("recordUserAction"),this.triggerEvent("goToNextChapterInConfig")},changeTheme:function(e){var t=e||{},n=t.currentTarget,r=void 0===n?{}:n,o=t.type;this.triggerEvent("themeChange",{currentTarget:r,type:o})},changeTurnMode:function(e){var t=e||{},r=t.currentTarget,o=void 0===r?{}:r,i=t.type;this.triggerEvent("turnChange",n(n({},o),{},{type:i}))},changeWhiteBlackTheme:function(){this.triggerEvent("recordUserAction"),this.triggerEvent("changeWhiteBlackTheme")},goToChapterById:function(e){var t=this,r=e.detail;this.setData({hideBookContentPanel:!0},(function(){t.handleDialogChange()})),this.triggerEvent("goToChapterById",n({},r))},goToCover:function(e){var t=this,r=e.detail;this.setData({hideBookContentPanel:!0},(function(){t.handleDialogChange(),t.triggerEvent("triggerAudioBarControl",{needToShowAudioBar:!0})})),this.triggerEvent("goToCover",n({},r))},sendReport:function(e,t,n,r){var o={detail:{method:e,bid:t,vallab:n,tag:r}};this.triggerSendReport(o)},triggerSendReport:function(e){this.triggerEvent("triggerSendReport",e.detail)},changeStatusBarTextColor:function(){"black"===(this.data.themeConfig||{}).name?wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:"#000000"}):wx.setNavigationBarColor({frontColor:"#000000",backgroundColor:"#ffffff"})}}}); 
 			}); 	require("components/reader-config/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/readerLeaveModal/index.js';global.__wxRouteBegin = true; 	define("components/readerLeaveModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../pages/welfareArea/index/utils/util.js").getUserTask;Component({data:{subTitle:"",coinNum:"",showModal:!1,people:.1,isHasUnfinishTask:!1},attached:function(){var t=this;this.triggerEvent("triggerSendReport",{method:"MV",bid:"b_mtnovel_mm3v9pzb_mv",vallab:{}});try{var a=wx.getStorageSync("novel-leave-date");if(a){a=parseInt(a,10);var o=Date.now();if(Math.floor(o/864e5)!==Math.floor(a/864e5))this.setLeaveStorage(1);else{var n=wx.getStorageSync("novel-leave-count");if(!n)throw{msg:"leaveCount 应该被set storage过"};n=parseInt(n,10),this.setLeaveStorage(n+1)}}else this.setLeaveStorage(1)}catch(e){this.setLeaveStorage(1)}e({propertyIdList:"".concat(1)}).then((function(e){if(e.data&&e.data.data&&e.data.data.length>0){var a=e.data.data[0],o=a.process,n=(a.award||{}).steps,i=void 0===n?[]:n,s=t.getStageTimeList(o,i),r=s.numOfFinishStages,l=s.stageList,g=s.currentStageIdx;if(r>=i.length)return void t.closeModal(!0);t.setData({isHasUnfinishTask:!0});var c=r<i.length,d=i[g].amount,v=l[g].stageLeftTime;v=v>=60?"".concat(Math.floor(v/60),"分钟"):"".concat(v,"秒"),t.setData({coinNum:d,subTitle:"再读".concat(v,"即可获得，看得多赚得多"),showModal:c})}else t.closeModal(!0)})).catch((function(){t.closeModal(!0)}))},methods:{setLeaveStorage:function(e){wx.setStorage({key:"novel-leave-date",data:Date.now()}),wx.setStorage({key:"novel-leave-count",data:e})},onContinueBtnClick:function(){this.triggerEvent("triggerSendReport",{method:"MC",bid:"b_mtnovel_fh6orrad_mc",vallab:{}}),this.closeModal()},onReturnBtnClick:function(){this.triggerEvent("triggerSendReport",{method:"MC",bid:"b_mtnovel_qutiv326_mc",vallab:{}}),this.closeModal(!0)},onCloseBtnClick:function(){this.triggerEvent("triggerSendReport",{method:"MC",bid:"b_mtnovel_ar1whi3o_mc",vallab:{}}),this.closeModal()},closeModal:function(e){this.triggerEvent("closeLeaveModal",{isReturn:e})},stopBuble:function(){},getStageTimeList:function(e,t){for(var a=0,o=0,n=[],i=0;i<t.length;i+=1){var s=t[i],r=s.amount,l=s.condition,g=l-o,c=g;e>=l?(c=0,a+=1):e>o&&(c=l-e),o=l,n.push({amount:r,condition:l,stageTime:g,stageLeftTime:c,hasReadTime:g-c})}var d=n.findIndex((function(e){return e.stageLeftTime>0}));return{numOfFinishStages:a,stageList:n,currentStageIdx:d}}}}); 
 			}); 	require("components/readerLeaveModal/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/reading-area/index.js';global.__wxRouteBegin = true; 	define("components/reading-area/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("components/reading-area/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/readingBanner/index.js';global.__wxRouteBegin = true; 	define("components/readingBanner/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../utils/util.js").sendLxReport;Component({properties:{bannerInfo:{type:Object,value:{coverImageUrl:"",bookTitle:"",chapterName:"",bookId:0}}},methods:{jumpToBookReader:function(){var e=(this.properties.bannerInfo||{}).bookId,o={bookId:void 0===e?0:e};this.triggerEvent("bannerMcUpload",o),this.triggerEvent("jumpToReaderInComp",o),this.hideBanner()},onClickCloseButton:function(){var o=(this.properties.bannerInfo||{}).bookId;e({method:"MC",bid:"b_mtnovel_f1aru5s1_mc",cid:"c_mtnovel_ht799rn0",valLab:{item_id:void 0===o?-999:o}}),this.hideBanner()},hideBanner:function(){this.triggerEvent("hideBanner")}}}); 
 			}); 	require("components/readingBanner/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/recommend-list-book/index.js';global.__wxRouteBegin = true; 	define("components/recommend-list-book/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({properties:{bookInfo:{type:Object},isWaiTouNewCustomerHit:{type:Boolean,value:!1}},data:{bookTagUrl:[]}}); 
 			}); 	require("components/recommend-list-book/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/scene-task-modal/index.js';global.__wxRouteBegin = true; 	define("components/scene-task-modal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("components/scene-task-modal/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/select-taste/index.js';global.__wxRouteBegin = true; 	define("components/select-taste/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("components/select-taste/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/slider/index.js';global.__wxRouteBegin = true; 	define("components/slider/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({data:{originData:{},realValue:0},properties:{windowWidth:Number,blockSize:{type:Number,default:10},activeColor:{type:String,default:"rgba(0, 0, 0, 0.15)"},blockColor:{type:String,default:"#F1F1F1"},backgroundColor:{type:String,default:"rgba(0, 0, 0, 0.06)"},originColor:{type:String,default:"rgba(0, 0, 0, 0.06)"},value:{type:Number,default:0,observer:function(t){this.setData({realValue:t})}},max:{type:Number,default:100},showOriginPoint:Boolean,highlightActive:{type:Boolean,value:!1},sliderLineHeight:{type:Number,value:32},sliderLineRadius:{type:Number,value:16},useRect:{type:Boolean,value:!1},rectWidth:{type:Number,value:28},rectHeight:{type:Number,value:28},rectRadius:{type:Number,value:28},rectText:{type:String,value:""},disableDrag:{type:Boolean,value:!1}},methods:{sliderChanging:function(t){this.data.isSlidering||this.setData({isSlidering:!0}),this.triggerEvent("changing",t),t.inhaleOriginPoint&&"function"==typeof wx.vibrateShort&&wx.vibrateShort({type:"medium"})},sliderChange:function(t){this.setData({isSlidering:!1}),this.triggerEvent("change",t),t.inhaleOriginPoint&&this.setData({originData:{}})},clearOriginPoint:function(){this.setData({originData:{}})},sliderShowOriginPoint:function(t){this.data.showOriginPoint&&(this.setData({originData:{show:!0,left:t.pointLeft}}),this.originSliderValue=t.startProcessValue,this.triggerEvent("showOriginPoint"))},onOriginPointClick:function(){this.triggerEvent("change",{value:this.originSliderValue,inhaleOriginPoint:!0}),this.setData({realValue:this.originSliderValue,originData:{}}),"function"==typeof wx.vibrateShort&&wx.vibrateShort({type:"medium"})}}}); 
 			}); 	require("components/slider/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/stopNewUserBackModal/index.js';global.__wxRouteBegin = true; 	define("components/stopNewUserBackModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault")(require("../../@babel/runtime/regenerator")),t=require("../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../utils/request.js"),r=require("../../utils/tabManager.js").novelSwitchTab,n=require("../../utils/util.js"),a=n.getFullPagePath,i=n.formatScore,s=n.imageUrlFormat,d=require("../../utils/string.js").introContentHandle,c=require("../../utils/novelLogin.js").novelGetUUID,l="undefined"!=typeof mmp,v="".concat("https://web.meituan.com/","novel/newUserRecommend");Component({data:{bookList:[]},properties:{showStopNewUserBackType:{type:String,value:"leave",observer:function(e){e&&this.setData({showStopNewUserBackType:e})}},novelScene:{type:String,value:"",observer:function(e){e&&this.setData({novelScene:e})}}},attached:function(){this.triggerEvent("triggerSendReport",{method:"MV",bid:"leave"===this.properties.showStopNewUserBackType?"b_mtnovel_7wri2b52_mv":"b_mtnovel_uyn9nwo8_mv",valLab:{}}),this.requestBookList()},detached:function(){this.bookItemObserver&&this.bookItemObserver.disconnect()},methods:{requestBookList:function(){var r=this;return t(e.default.mark((function t(){var n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,c();case 2:n=e.sent,o({url:v,data:{pageSize:8,recommendScene:9},header:{uuid:n},success:function(e){if(e.data&&e.data.data){for(var t=e.data.data.bookList,o=0;o<t.length;o+=1)t[o].coverImageUrl=s(t[o].coverImageUrl,144,192),t[o].score=i(t[o].score),t[o].introduction=d(t[o].introduction);r.setData({bookList:t},(function(){r.bookItemMvReport()}))}},fail:function(){}},{needCommonParam:!0});case 4:case"end":return e.stop()}}),t)})))()},bookItemMvReport:function(){var e=this;this.reportedBookIdList=[],this.bookItemObserver&&this.bookItemObserver.disconnect(),this.bookItemObserver=this.createIntersectionObserver({observeAll:!0}),this.bookItemObserver.relativeTo(".book-list").observe(".book-view",(function(t){var o=t.dataset.book;-1===e.reportedBookIdList.indexOf(o.bookId)&&(e.triggerEvent("triggerSendReport",{method:"MV",bid:"leave"===e.data.showStopNewUserBackType?"b_mtnovel_3bp82kvg_mv":"b_mtnovel_b9jlascg_mv",valLab:{book_id:o.bookId}}),e.triggerEvent("triggerSendReport",{method:"MV",bid:"leave"===e.data.showStopNewUserBackType?"b_mtnovel_hh6sd7vz_mv":"b_mtnovel_awof2otl_mv",valLab:{book_id:o.bookId}}),e.reportedBookIdList.push(o.bookId))}))},onBookClick:function(e){var t=e.currentTarget.dataset.book;this.triggerEvent("triggerSendReport",{method:"MC",bid:"leave"===this.data.showStopNewUserBackType?"b_mtnovel_3bp82kvg_mc":"b_mtnovel_b9jlascg_mc",valLab:{book_id:t.bookId}}),this.jumpToReader({bookId:e.currentTarget.dataset.book.bookId})},onStartReadBtnClick:function(e){var t=e.currentTarget.dataset.book;this.triggerEvent("triggerSendReport",{method:"MC",bid:"leave"===this.data.showStopNewUserBackType?"b_mtnovel_hh6sd7vz_mc":"b_mtnovel_awof2otl_mc",valLab:{book_id:t.bookId}}),this.jumpToReader({bookId:e.currentTarget.dataset.book.bookId})},jumpToReader:function(e){var t=e.bookId,o=a(l?"/pages/reader/index":"plugin://novel/reader",{bookId:t,novelScene:this.data.novelScene});wx.navigateTo({url:o})},onGotoStoreBtnClick:function(){this.triggerEvent("triggerSendReport",{method:"MC",bid:"b_mtnovel_bk3wxpvp_mc",valLab:{}}),this.gotoBookstore()},gotoBookstore:function(){1===(getCurrentPages()||[]).length||this.bookRecommend&&"welfare"!==this.pageFrom?r({url:l?"/pages/index/index?novelScene=".concat(this.data.novelScene):"plugin://novel/index?novelScene=".concat(this.data.novelScene)}):wx.navigateBack()},onContinueBtnClick:function(){this.triggerEvent("triggerSendReport",{method:"MC",bid:"b_mtnovel_lbm3kcsj_mc",valLab:{}}),this.closeModal()},onLeaveBtnClick:function(){this.triggerEvent("triggerSendReport",{method:"MC",bid:"b_mtnovel_35eq5p7q_mc",valLab:{}}),this.gotoBookstore()},onCloseBtnClick:function(){this.triggerEvent("triggerSendReport",{method:"MC",bid:"leave"===this.data.showStopNewUserBackType?"b_mtnovel_bttrwusl_mc":"b_mtnovel_zd70tru1_mc",valLab:{}}),this.closeModal()},closeModal:function(){this.triggerEvent("closeStopNewUserBackModal")},stopBuble:function(){}}}); 
 			}); 	require("components/stopNewUserBackModal/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/task-capsule/index.js';global.__wxRouteBegin = true; 	define("components/task-capsule/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e,t=require("../../@babel/runtime/helpers/interopRequireDefault"),a=require("../../@babel/runtime/helpers/objectSpread2"),r=t(require("../../@babel/runtime/regenerator")),s=require("../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../@babel/runtime/helpers/defineProperty"),n=require("../../pages/welfareArea/index/utils/util.js"),o=n.getUserTask,u=n.startUserTask,c=n.updateUserTask,p=n.createNextDayTask,l=n.lxReport,d=n.pageJump,h=n.msgReport,m=n.throttle,v=require("../../utils/constants.js"),f=v.WELFARE_AERA_LITE_PATH,g=v.channel,T=require("../../utils/novelLogin.js"),k=T.setTokenStatus,b=T.novelGetUUID,w=require("../../utils/hashCode.js").hashCode,C=require("../../utils/novelData.js"),I=5,y=1,D=(i(e={},I,"newUserTask"),i(e,y,"normalTask"),e),S="c_mtnovel_qno56p05",x="b_mtnovel_p4oqv3ld_mc",P="b_mtnovel_p4oqv3ld_mv",R="b_mtnovel_s1swvvhv_mc",q="b_mtnovel_s1swvvhv_mv",U="rgba(0,0,0,0.04)",_="rgba(255,255,255,0.08)",M={app:"https://p1.meituan.net/travelcube/a5170ee90cb91a090f8a2398dfefac071980.png",wxImgUrl:"https://p0.meituan.net/travelcube/35471e50d4a179137c617abc3bf1ccdd2003.png"},L={black:"https://p0.meituan.net/travelcube/a71405bd7e0d302981fec1bd3cba24a121378.png@750w_80q",white:"https://p0.meituan.net/travelcube/42c791e412025b212f3effc82e0e369822265.png@750w_80q",wxImgUrl:"https://p0.meituan.net/travelcube/509609e0ac34ba333b5fcaab3c25ee5322319.png@750w_80q"},N="金币可提现，多读多得",j="第1个金币任务气泡",V={white:"0.2",yellow:"0.3",green:"0.25",black:"0.25"},A={white:"rgb(163,163,163)",yellow:"rgb(161,142,82)",green:"rgb(116,139,94)",black:"rgb(255,255,255)"};Component({properties:{themeConfigName:{type:String,value:"white",observer:function(){this.updateCapsuleStyle(y)}},bookId:{type:String,value:""},audioPlayerShow:{type:Boolean,value:!1},showBottomTaskModal:{type:Boolean,value:!1}},data:{taskCapsuleBorderColor:"",playTaskCapsuleAnimation:!1,compVisible:!1,popoverVisible:!1,popoverText:"",capsuleText:"",background:"transparent",swiperCurrentIdx:0,swiperStages:[],taskCapsuleProcessWidth:"",isWx:"wx"===g,taskCapsulePopoverPng:"",processOpacity:""},attached:function(){this.propertyToJob={}},detached:function(){var e=this;this.hasDetached=!0,this.crossDayTimer&&clearInterval(this.crossDayTimer),[y,I].forEach((function(t){e.updateProcess({propertyId:t,useReadTime:!0}),e.stopCountDown(t)}))},ready:function(){var e=this;return s(r.default.mark((function t(){var a;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,b();case 2:a=t.sent,e.uuid=a,e.uuidHashCode=0;try{e.uuidHashCode=w(a)}catch(e){}e.init();case 7:case"end":return t.stop()}}),t)})))()},pageLifetimes:{show:function(){var e=this;return s(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.hasInit&&e.init();case 1:case"end":return t.stop()}}),t)})))()},hide:function(){var e=this;this.crossDayTimer&&clearInterval(this.crossDayTimer),[y,I].forEach((function(t){e.updateProcess({propertyId:t,useReadTime:!0}),e.stopCountDown(t)}))}},methods:{initPreReqInfo:function(){this.reportInterval=50+this.uuidHashCode%20,this.taskResCache={},this.hasSendPreReq=!1,this.preReqTaskTime=this.calcPreSendTime()},init:function(){this.hasDetached=!1,this.newUserTask={readTime:0,process:0,timer:null,createTime:9999999999999},this.normalTask={readTime:0,process:0,timer:null,createTime:9999999999999},this.timeDiff=0,this.hasInit||this.initPreReqInfo(),this.getUserTaskInfo([y,I])},calcPreSendTime:function(){var e=this.getServerTime(),t="".concat(new Date(e).toDateString()," 23:45:20");return new Date(t).getTime()+this.uuidHashCode%540*1e3||9999999999999},welfarePopover:function(e){var t=this,a="number"!=typeof e?0:e;a<3&&this.setData({popoverVisible:!0,popoverText:"金币可提现，多读多得",playTaskCapsuleAnimation:!0,compVisible:!0,taskCapsulePopoverPng:this.getNewUserPopoverImg()},(function(){t.reportCapsulePopoverMv(N),wx.setStorage({key:"taskCapsulePopoverShow",data:a+1}),setTimeout((function(){t.setData({popoverVisible:!1,popoverText:"",playTaskCapsuleAnimation:!1})}),5e3)}))},getNewUserPopoverImg:function(){var e=this.data.themeConfigName,t=L,a=t.wxImgUrl,r=t.black,s=t.white;return"wx"===g?a:"black"===e?r:s},refreshNormalTask:function(){this.normalTask={readTime:0,process:0,timer:null,createTime:9999999999999},this.hasSendPreReq=!1,this.preReqTaskTime=this.calcPreSendTime(),this.getUserTaskInfo([y])},getNextDayTask:function(){var e=this.getServerTime(),t=new Date(e).toDateString(),a=this.taskResCache[t];return this.taskResCache[t]=null,a?Promise.resolve(a):null},preReqNextDayTask:function(){var e=this;return s(r.default.mark((function t(){var a,s,i;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.getServerTime(),s=new Date(a+864e5).toDateString(),t.next=5,p({propertyIdList:[y]});case 5:(i=t.sent)&&i.data&&0===i.data.code?e.taskResCache[s]=i:e.taskResCache[s]=null;case 7:case"end":return t.stop()}}),t)})))()},getUserTaskInfo:function(e){var t=this;this.hasInit=!0;var a=this.getNextDayTask(),i=!1;a?i=!0:a=o({propertyIdList:"".concat(e.join(","))}),a.then(function(){var a=s(r.default.mark((function a(s){var n,o,u,c;return r.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(!s||!s.data){a.next=14;break}if(i||((n=s.header&&(s.header.date||s.header.Date))?t.setServerTime(n):t.setServerTime("".concat(new Date))),o=s.data,u=o.code,c=o.data,0!==u||!c||!Array.isArray(c)){a.next=10;break}return a.next=6,Promise.all(c.map((function(e){return t.formatTaskInfo(e)})));case 6:e.map((function(e){return t.startCountDown(e)})),c.length>0&&t.crossDaysRefresh(),a.next=12;break;case 10:3===u&&(k(!1),t.triggerEvent("triggerTokenInvalid")),t.updateCapsuleStyle(y);case 12:a.next=15;break;case 14:t.updateCapsuleStyle(y);case 15:case"end":return a.stop()}}),a)})));return function(e){return a.apply(this,arguments)}}())},formatTaskInfo:function(e){var t=this;return s(r.default.mark((function s(){var i,n,o,u,c,p,l,d,h,m,v,f,g,T,k,b,w;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(e){r.next=2;break}return r.abrupt("return");case 2:if(i=e.jobId,n=e.process,o=e.award,u=e.property,c=(o||{}).steps,p=void 0===c?[]:c,l=e.taskId,d=e.createTime,h=e.status,m=D[u],t.propertyToJob[u]=i,m){r.next=9;break}return r.abrupt("return");case 9:if(0!==h||l){r.next=16;break}return r.next=12,t.startTask({jobId:i,property:u});case 12:v=r.sent,l=v.taskId,d=v.createTime,h=v.status;case 16:f=t.getStageTimeList(n,p),g=f.numOfFinishStages,T=f.stageList,k=f.currentStageIdx,Number(u)===y&&((b=p.map((function(e){return"".concat(e.amount,"金币")}))).push("赚金币"),w=-1!==k?k:b.length-1,t.setData({swiperStages:b,swiperCurrentIdx:w})),t[m]=a(a({},t[m]),{},{jobId:i,taskId:l,status:h,createTime:d,numOfFinishStages:g,stageList:T,currentStageIdx:k,backendProcess:n});case 19:case"end":return r.stop()}}),s)})))()},getStageTimeList:function(e,t){for(var a=0,r=0,s=[],i=0;i<t.length;i+=1){var n=t[i],o=n.amount,u=n.condition,c=u-r,p=c;e>=u?(p=0,a+=1):e>r&&(p=u-e),r=u,s.push({amount:o,condition:u,stageTime:c,stageLeftTime:p,hasReadTime:c-p})}var l=s.findIndex((function(e){return e.stageLeftTime>0}));return{numOfFinishStages:a,stageList:s,currentStageIdx:l}},startTask:function(e){var t=e.jobId,a=e.property;return new Promise((function(e){u({jobId:t,property:a}).then((function(t){if(t&&t.data){var a=t.data,r=a.code,s=a.data;if(0===r&&s){var i=s.taskId,n=s.createTime;return void e({taskId:i,createTime:n,status:1})}}e({})}))}))},startCountDown:function(e){var t=this,a=this[D[e]];a&&a.taskId&&(this.hasDetached||(this.updateCapsuleStyle(e),e===y&&this.saveFrontendProcess(),this.capsuleUpdateCount=0,a.timer=setInterval((function(){var r=a.stageList,s=a.numOfFinishStages,i=a.currentStageIdx;if(!a.taskId||!r||!r[i]||s===r.length)return t.stopCountDown(e),void t.updateCapsuleStyle(e);if(!t.data.audioPlayerShow&&!t.data.showBottomTaskModal){var n=r[i],o=n.stageLeftTime,u=!1;if(a.readTime+=1,a.readTime>=o||a.readTime>=t.reportInterval){var c=0;a.readTime>=o?(c=o,0===a.currentStageIdx&&e===y&&t.setData({popoverVisible:!0,popoverText:"".concat(t.data.swiperStages[a.currentStageIdx],"待领取"),taskCapsulePopoverPng:"wx"===g?M.wxImgUrl:M.app},(function(){t.reportCapsulePopoverMv(j),setTimeout((function(){t.setData({popoverVisible:!1})}),5e3)})),a.currentStageIdx+=1,e===y&&t.setData({swiperCurrentIdx:a.currentStageIdx}),a.numOfFinishStages+=1,t.hasReportMv=!1,u=!0):a.readTime>=t.reportInterval&&(c=a.readTime),a.process+=c,n.stageLeftTime-=c,a.readTime-=c,t.updateProcess({propertyId:e})}n.hasReadTime=n.stageTime-n.stageLeftTime+a.readTime,e===y&&(t.saveFrontendProcess(),t.capsuleUpdateCount||(t.capsuleUpdateCount=0),t.capsuleUpdateCount+=1,(t.capsuleUpdateCount>=6||u)&&(t.updateCapsuleStyle(e),t.capsuleUpdateCount=0))}}),1e3)))},stopCountDown:function(e){var t=this[D[e]];t&&clearInterval(t.timer)},crossDaysRefresh:function(){var e=this;if(this.crossDayTimer&&clearInterval(this.crossDayTimer),!this.hasDetached){var t=(this[D[y]]||{}).createTime,a=void 0===t?9999999999999:t;this.crossDayTimer=setInterval((function(){var t=e.getServerTime();a<t?(e.isSameDay(a,t)||(e.stopCountDown(y),e.crossDayTimer&&clearInterval(e.crossDayTimer),e.hasReportMv=!1,e.refreshNormalTask()),t>e.preReqTaskTime&&!e.hasSendPreReq&&(e.hasSendPreReq=!0,e.preReqNextDayTask())):clearInterval(e.crossDayTimer)}),6e3)}},getCapsuleBg:function(){var e=this.data.themeConfigName,t=U;return"black"===e&&(t=_),t},updateCapsuleStyle:function(e){var t=this;if(e===y){var a=this.normalTask||{},r=a.stageList,s=a.numOfFinishStages,i=a.currentStageIdx;if(r){this.showNewUserTaskCapsule||(wx.getStorage({key:"taskCapsulePopoverShow",success:function(e){var a=e.data;t.welfarePopover(a)},fail:function(e){t.welfarePopover(e)}}),this.showNewUserTaskCapsule=!0);var n=this.data.themeConfigName;if(this.setData({taskCapsuleBorderColor:A[n],processOpacity:V[n]}),s!==r.length){var o=r[i];if(o||!this.data.compVisible){var u=o.amount,c=o.stageTime,p=o.hasReadTime,l=this.computeProcessWidth(p,c);this.setData({compVisible:!0,capsuleText:"".concat(u,"金币"),background:this.getCapsuleBg(),taskCapsuleProcessWidth:l},(function(){t.reportCapsuleMv()}))}else this.setData({compVisible:!1})}else this.setData({compVisible:!0,capsuleText:"赚更多",background:this.getCapsuleBg(),taskCapsuleProcessWidth:0},(function(){t.reportCapsuleMv()}))}else this.setData({compVisible:!1})}},computeProcessWidth:function(e,t){var a=0;return e<=12&&(a+=e/12*54),e>12&&(a+=54,a+=(e-12)/(t-12)*108),a>162&&(a=162),Math.floor(a)},updateProcess:function(e){var t=this,a=e.propertyId,r=e.useReadTime,s=void 0!==r&&r,i=this[D[a]];if(i&&i.taskId){var n=i.taskId,o=i.process,u=i.readTime,p=s?u+o:o;p<=0||c({taskId:n,process:p}).then((function(e){if(e){var a=e.data,r=e.header,s=r&&(r.date||r.Date);if(s?t.setServerTime(s):t.setServerTime("".concat(new Date)),0===(a||{}).code)return i.backendProcess+=i.process,void(i.process=0)}h({content:{res:e,taskObj:i},secCategory:"免费小说福利专区任务进度更新失败"})}))}},setServerTime:function(e){var t=new Date(e.replace(/-/g,"/")).getTime(),a=(new Date).getTime();this.timeDiff=t-a},getServerTime:function(){return(new Date).getTime()+this.timeDiff},isSameDay:function(e,t){return e=new Date(e),t=new Date(t),e&&t&&e.toDateString()===t.toDateString()},onShowToast:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";wx.showToast({title:e,icon:"none",duration:1500})},reportCapsuleMv:function(){if(!this.hasReportMv){var e=this.data,t=e.bookId,a=e.capsuleText;this.reportMv(P,{button_name:a,item_id:t,type:2}),this.hasReportMv=!0}},reportMv:function(e,t){l(S,"MV",e,"mtnovel",t)},reportCapsulePopoverMv:function(e){if(!this.hasReportPopoverMv){var t=this.data.bookId;this.reportMv(q,{title:e,item_id:t}),this.hasReportPopoverMv=!0}},reportCapsuleMc:function(e,t){this.triggerEvent("triggerLxReport",{method:"MC",bid:e,valLab:t,tag:{key:"mtnovel",value:i({},S,a({bid:e},t))},cid:S})},saveFrontendProcess:function(){var e=this.normalTask||{},t=e.readTime,a=e.process,r=e.backendProcess,s=e.taskId;if(s&&"number"==typeof t&&"number"==typeof a&&"number"==typeof r){var i=t+a+r;C&&(C.frontendReadingProcess={process:i,taskId:s})}},onClickCapsule:m((function(){this.triggerEvent("recordUserAction");var e=this.data,t=e.bookId,a=e.capsuleText;this.reportCapsuleMc(x,{item_id:t,button_name:a,type:2}),"wx"===g?d({pageUrl:f}):this.triggerEvent("openBottomTaskModal")}),600),onClickCapsulePopover:m((function(){var e=this.data.bookId;this.reportCapsuleMc(R,{title:this.data.playTaskCapsuleAnimation?N:j,item_id:e}),d({pageUrl:f})}),600)},swiperCatchTouchMove:function(){return!1}}); 
 			}); 	require("components/task-capsule/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/task-of-coin/index.js';global.__wxRouteBegin = true; 	define("components/task-of-coin/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../@babel/runtime/helpers/objectSpread2");require("../../@babel/runtime/helpers/Arrayincludes");var e=require("../../utils/index.js"),a=require("../../utils/request.js");Component({properties:{marginTop:{type:Number,value:0},taskIdKey:{type:String,value:""},ttzqEnv:{type:String,value:""}},data:{staySeconds:20,hasComplete:!1,hasAward:!1,totalHeight:64,show:!1,awardCount:""},attached:function(){var t=e(),a=t.cyptJS,s=t.wx,o=t.fingerSDK,i=t.getTokenInWx,n=t.globalApp;i(),this.globalUtils={app:n,mtWx:s,cyptJS:a,fingerSDK:o},this.pureData={isShow:!0,taskIdKey:"",taskRuleIdKey:"",riskForm:"",awardCount:0,ruleConfig:{staySeconds:20}}},detached:function(){clearTimeout(this.pureData.timeoutIdCountDown)},pageLifetimes:{show:function(){this.pureData.isShow=!0},hide:function(){this.pureData.isShow=!1}},ready:function(){var t=this.data,e=t.taskIdKey,a=t.ttzqEnv;e&&(this.pureData.taskIdKey=e,this.baseUrl="test"===a?"https://mf.travel.test.meituan.com":"https://cube.meituan.com",this.init())},methods:{init:function(){this.getNavBarHeight(),this.getUserTask()},getNavBarHeight:function(){var t=this;wx.getSystemInfo({success:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=e.system||"",s=e.statusBarHeight;void 0===s&&(s=20);var o=a.includes("iOS"),i=o?44:48,n=Number(t.data.marginTop),r=s+i+n;t.setData({totalHeight:r})}})},getUserTask:function(){var e=this,s=this.globalUtils.app.globalData,o=s.uuid,i=s.token,n=s.userId,r={uuid:o,cityId:s.cityId,userId:n,inviter:"",inviterTaskIdKey:"",userType:"MEI_TUAN",sourceType:"MEI_TUAN",taskIdKeys:[this.pureData.taskIdKey],mini_program_token:i};a({url:"".concat(this.baseUrl).concat("/topcube/api/toc/task/getUserTasks"),data:r,method:"POST",header:{"content-type":"application/json"},success:function(a){if(a&&a.data&&200===a.statusCode){var s=a.data,o=s.code,i=s.data;if(0===o&&i&&i.length>0){var n=i[0].taskRuleVos;if(n&&n.length>0){for(var r=!1,u=0;u<n.length;u+=1){var c=n[u];if(["INIT","GOING"].includes(c.status)){c.ruleConfig&&(c.ruleConfig=JSON.parse(c.ruleConfig));var d=c.number,l=c.taskRuleIdKey,p=c.ruleConfig;if(l){r=!0,e.pureData=t(t({},e.pureData),{},{number:d,taskRuleIdKey:l,ruleConfig:p});break}}}r&&e.startUserTask()}}}},fail:function(){wx.showToast({title:"任务开始失败",icon:"none",duration:2e3}),e.close()}})},startUserTask:function(){var e=this,s=this.globalUtils,o=s.app;s.fingerSDK.g((function(s){var i=o.globalData,n=i.uuid,r=i.appid,u=i.token,c=i.userId,d=i.cityId,l=i.openId,p=i.openIdCipher,h=e.pureData,k=h.number,f=h.ruleConfig,g=h.taskIdKey,y=h.taskRuleIdKey,I=e.toBase64(JSON.stringify({uuid:n,ip:"",partner:0,platform:13,userid:c,openid:l,expoId:p,appletsFingerprint:s,wechatFingerprint:s,wxRiskLevel:JSON.stringify({appid:r,openid:l,mchid:"1399386702"})}));e.pureData.riskForm=I,a({url:"".concat(e.baseUrl).concat("/topcube/api/toc/task/startUserTask"),method:"POST",data:{userId:c,uuid:n,cityId:d,riskForm:I,taskIdKey:g,taskRuleIdKey:y,cubePageId:0,userType:"MEI_TUAN",sourceType:"MEI_TUAN",mini_program_token:u},success:function(a){if(a&&200===a.statusCode&&a.data){var s=a.data,o=s.code,i=s.taskNo,n=s.actionNo,r=s.taskRuleNo,u=s.msg;if(0===o){var c=20;f&&!isNaN(f.staySeconds)&&(c=Number(f.staySeconds)),e.pureData=t(t({},e.pureData),{},{taskNo:i,actionNo:n,taskRuleNo:r}),e.setData({show:!0,staySeconds:c,awardCount:"".concat(k,"金币")},(function(){e.countDown()}))}else wx.showToast({title:u||"任务开始失败",icon:"none",duration:2e3}),e.close()}else wx.showToast({title:"任务开始失败",icon:"none",duration:2e3}),e.close()},fail:function(){wx.showToast({title:"任务开始失败",icon:"none",duration:2e3}),e.close()}})}))},updateUserTask:function(){var t=this,e=this.globalUtils.app.globalData,s=e.uuid,o=e.token,i=e.userId,n=e.cityId;if(o){var r=this.pureData,u=r.taskNo,c=r.actionNo,d=r.riskForm,l=r.taskIdKey,p=r.taskRuleNo,h=r.taskRuleIdKey;a({url:"".concat(this.baseUrl).concat("/topcube/api/toc/task/updateUserTask"),method:"POST",data:{uuid:s,userId:i,cityId:n,taskNo:u,actionNo:c,riskForm:d,taskIdKey:l,taskRuleNo:p,taskRuleIdKey:h,cubePageId:0,userType:"MEI_TUAN",sourceType:"MEI_TUAN",mini_program_token:o},success:function(e){if(e&&200===e.statusCode&&e.data){var a=e.data,s=a.code,o=a.msg;0===s?t.setData({hasComplete:!0}):(wx.showToast({title:o||"任务完成失败",icon:"none",duration:2e3}),t.close())}else wx.showToast({title:"任务完成失败",icon:"none",duration:2e3}),t.close()},fail:function(){t.close(),wx.showToast({title:"任务完成失败",icon:"none",duration:2e3})}})}else wx.showToast({title:"请先登录",icon:"none",duration:2e3})},getAward:function(){var t=this,e=this.globalUtils.app.globalData,s=e.uuid,o=e.token,i=e.userId,n=e.cityId,r=this.pureData,u=r.taskNo,c=r.riskForm,d=r.taskIdKey,l=r.taskRuleNo,p=r.taskRuleIdKey;a({url:"".concat(this.baseUrl).concat("/topcube/api/toc/task/sendTaskPrize"),method:"POST",data:{uuid:s,userId:i,cityId:n,taskNo:u,riskForm:c,taskIdKey:d,taskRuleNo:l,taskRuleIdKey:p,cubePageId:0,userType:"MEI_TUAN",mini_program_token:o},success:function(e){if(e&&200===e.statusCode&&e.data){var a=e.data,s=a.code,o=a.msg;0===s?(t.setData({hasAward:!0}),wx.showToast({title:"领取成功",icon:"none",duration:2e3})):wx.showToast({title:o||"领取失败",icon:"none",duration:2e3})}else wx.showToast({title:"领取失败",icon:"none",duration:2e3})},fail:function(){wx.showToast({title:"领取失败",icon:"none",duration:2e3})}})},countDown:function(){var t=this;this.pureData.timeoutIdCountDown=setTimeout((function(){var e=t.data.staySeconds;0===e?t.updateUserTask():(t.pureData.isShow&&t.setData({staySeconds:e-1}),t.countDown())}),1e3)},toBase64:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=this.globalUtils.cyptJS,a=e.utf8.parse(t);return e.base64.stringify(a)},backToTaskCenter:function(){wx.switchTab({url:"/index/pages/daily-earn-coins/index",fail:function(){wx.navigateBack()}}),this.close()},close:function(){this.setData({show:!1})}}}); 
 			}); 	require("components/task-of-coin/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/taskWelfareLimit/index.js';global.__wxRouteBegin = true; 	define("components/taskWelfareLimit/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("components/taskWelfareLimit/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/updatePushModal/index.js';global.__wxRouteBegin = true; 	define("components/updatePushModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("components/updatePushModal/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/components/welfare-aside/index.js';global.__wxRouteBegin = true; 	define("components/welfare-aside/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault"),t=require("../../@babel/runtime/helpers/objectWithoutProperties"),i=require("../../@babel/runtime/helpers/objectSpread2"),s=e(require("../../@babel/runtime/regenerator")),o=require("../../@babel/runtime/helpers/asyncToGenerator"),r=["left","top"],a=require("../../utils/novelLogin.js").novelCheckLogin,n=require("../../utils/request.js"),c=require("../../utils/util.js"),u=c.sendLxReport,l=c.getSystemInfoSync,h=require("../../utils/aside-utils.js"),d=h.getClickedStatus,p=h.setClickedStatus,m=require("../../utils/constants.js"),g=m.WELFARE_AERA_LITE_PATH,f=m.USER_CATEGORY,v=require("./drag-util.js"),_=v.updateGlobalPosition,S=v.getAsidePosition,b=v.getUserDragStatus,C=v.setUserDragStatus,A=v.fixSafeBottom,k=require("../../utils/userCategory.js"),x=k.USER_CATEGORY_SCENE_MAP,w=k.requestUserCategory,D="novelIndex",I="userCenter",M="".concat("https://web.meituan.com/","novel/marketing/sidebar/sidebarInfo"),y="undefined"!=typeof mmp,T={novelIndex:"c_mtnovel_ht799rn0",bookShelf:"c_mtnovel_yj0x52a6",userCenter:"c_mtnovel_3sbn3v35"},E={novelIndexAsideMV:"b_mtnovel_jf3360ja_mv",novelIndexImageMC:"b_mtnovel_kg40o44b_mc",novelIndexCloseMC:"b_mtnovel_x90d80k0_mc",bookShelfAsideMV:"b_mtnovel_uorji8y9_mv",bookShelfImageMC:"b_mtnovel_hvez9b1a_mc",bookShelfCloseMC:"b_mtnovel_7mqthixy_mc",userCenterAsideMV:"b_mtnovel_mxnv8qjt_mv",userCenterImageMC:"b_mtnovel_ktmonmpo_mc",userCenterCloseMC:"b_mtnovel_3nxnn0cl_mc"},q=271,L=176,B={itemWidth:120,itemHeight:160,safeWidth:24,safeTop:64,safeBottom:176,refresh:!1};Component({data:{showAside:!1,userClickedCloseBtn:!1,iconUrl:"",left:"303px",top:"430px",safePosition:null,welfareVisible:!1},properties:{pageSource:{type:String,value:I},showReadingBanner:{type:Boolean,value:!1,observer:function(){this.fixAsideBottom(!0)}},navHeight:{type:Number,val:64}},attached:function(){var e=this;return o(s.default.mark((function t(){var i;return s.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getToken();case 2:e.checkAsideStorage(),i=d(),e.setData({userClickedCloseBtn:i}),e.cid=T[e.properties.pageSource],e.checkAsidePosition(B),w("".concat(x.WELFARE_SCENE)).then((function(t){(t.categories||[]).some((function(e){return e.type===f.WELFATE_USER}))&&e.setData({welfareVisible:!0})}));case 8:case"end":return t.stop()}}),t)})))()},pageLifetimes:{show:function(){var e=d();this.setData({userClickedCloseBtn:e}),this.fixAsideBottom()}},methods:{closeAside:function(){p(!0),this.setData({userClickedCloseBtn:!0,showAside:!1}),this.setAsideStorage("welfare_aside_close_click_times")},getFormatDate:function(){return(new Date).toDateString()},setAsideStorage:function(e){var t=this.getFormatDate(),i=1,s=wx.getStorageSync(e);s&&s.date===t&&(i=s.closeTimes+1);var o={date:t,closeTimes:i};wx.setStorage({key:e,data:o}),"welfare_aside_close_click_times"===e?this.reportCloseMC(i):this.reportImageMC()},checkAsideStorage:function(){var e=this.getFormatDate(),t=wx.getStorageSync("welfare_aside_close_click_times");t&&t.date===e&&2===t.closeTimes||this.getAsideData()},getAsideData:function(){var e=this;n({url:M,success:function(t){if(t&&t.data){var i=t.data,s=i.code,o=i.data;if(0===s&&o){var r=(o||{}).iconUrl;return void e.setData({iconUrl:r,showAside:!0},(function(){e.reportMV()}))}}e.setData({showAside:!1})},fail:function(){e.setData({showAside:!1})}},{needCommonParam:!0})},fixAsideBottom:function(e){if(e){var t=this.properties.showReadingBanner?q:L;B.safeBottom=t}else B.safeBottom=L;B.refresh=!0;var i=this.checkAsidePosition(B);i&&i.userDraged&&C(i.userDraged);var s=this.getSystemInfo(),o=s||{},r=o.screenWidth,a=o.screenHeight,n=o.windowWidth/750,c=r-144*n,u=this.properties.pageSource===D&&this.properties.showReadingBanner,l=a-(160+A(s,u?q:L,n))*n;!y&&u&&i&&this.roughScale(i.top)>l&&this.setData({top:"".concat(l,"px")}),i&&i.left&&b()||this.setData({left:"".concat(c,"px"),top:"".concat(l,"px")})},clickImage:function(){wx.navigateTo({url:g}),this.setAsideStorage("welfare_aside_image_click_times")},roughScale:function(e,t){var i=parseInt(e,t);return Number.isNaN(i)?0:i},touchInnerStart:function(e){var t=e||{},i=t.changedTouches,s=t.timeStamp;this.touchTimeStartStamp=s;var o=i&&i[0]?i[0]:{},r=o.clientX,a=o.clientY;this.touchPosition={x:r,y:a}},touchInnerEnd:function(e){var t=e||{},i=t.changedTouches,s=t.currentTarget,o=t.timeStamp;try{if(o-this.touchTimeStartStamp>1e3)return;var r=i&&i[0]?i[0]:{},a=r.clientX,n=r.clientY,c=this.touchPosition||{},u=c.x,l=c.y;if(Math.abs(a-u)>=10||Math.abs(n-l)>=10)return}catch(e){}var h=(s||{}).id;"asideImage"===h?this.clickImage():"asideClose"===h&&this.closeAside(),this.touchTimeStartStamp=null,this.touchPosition={}},getToken:function(){var e=this;return o(s.default.mark((function t(){var i,o;return s.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a();case 2:i=t.sent,o=i.isUserLogin,e.isUserLogin=o;case 5:case"end":return t.stop()}}),t)})))()},reportMV:function(){var e=E["".concat(this.properties.pageSource,"AsideMV")],t={};this.properties.pageSource!==D&&(t=i(i({},t),{},{log_status:this.isUserLogin})),u({method:"MV",bid:e,cid:this.cid,valLab:t})},reportCloseMC:function(){var e=E["".concat(this.properties.pageSource,"CloseMC")],t={};this.properties.pageSource!==D&&(t=i(i({},t),{},{log_status:this.isUserLogin})),u({method:"MC",bid:e,cid:this.cid,valLab:t})},reportImageMC:function(){var e={bid:E["".concat(this.properties.pageSource,"ImageMC")],cid:this.cid,isUserLogin:this.isUserLogin};this.triggerEvent("reportAsideMC",e)},updateGlobalAsidePosition:function(e){_(e)},getSystemInfo:function(){return getApp&&getApp()&&getApp().globalData?getApp().globalData.systemInfo:l()},checkAsidePosition:function(e){this.properties.navHeight&&(e.safeTop=this.properties.navHeight);var i=this.getSystemInfo(),s=S(e,i),o=s||{},a=o.left,n=o.top,c=t(o,r);return this.setData({left:a,top:n,safePosition:c}),s}}}); 
 			}); 	require("components/welfare-aside/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/custom-tab-bar/index.js';global.__wxRouteBegin = true; 	define("custom-tab-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("custom-tab-bar/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/pages/reader/components/audio-listen/index.js';global.__wxRouteBegin = true; 	define("pages/reader/components/audio-listen/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("pages/reader/components/audio-listen/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/pages/reader/components/audio-volume/index.js';global.__wxRouteBegin = true; 	define("pages/reader/components/audio-volume/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("pages/reader/components/audio-volume/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/pages/reader/components/bottom-task-modal/index.js';global.__wxRouteBegin = true; 	define("pages/reader/components/bottom-task-modal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("pages/reader/components/bottom-task-modal/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/pages/reader/components/cover-book-comment/index.js';global.__wxRouteBegin = true; 	define("pages/reader/components/cover-book-comment/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({}); 
 			}); 	require("pages/reader/components/cover-book-comment/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/pages/welfareArea/components/base/index.js';global.__wxRouteBegin = true; 	define("pages/welfareArea/components/base/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),r=e(require("../../../../@babel/runtime/regenerator")),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../utils/request.js"),i=require("../../../../utils/index.js"),o=require("../../index/utils/util.js"),s=o.ptReport,c=o.lxReport,u=require("../../../../utils/constants.js"),l=u.WELFARE_SHARE_INFO_PATH,h=u.WELFARE_AREA_METRICS,f=u.SHARE_SCENE,p=u.WELFARE_SHARE_LCH,d=u.channel,v=require("../../../../utils/novelData.js"),g=require("../../../../utils/tabManager.js"),m=g.novelSwitchTab,b=g.resetTabStatus,P=require("../../../../utils/navigator.js"),w=P.quickSetNavigator,T=P.getNavigatorHeight,y=require("../../../../utils/novelComponent.js"),M=(require("../../../../utils/audio-manager/instance.js").getAudioManagerIns,require("../../../../utils/scene-task.js")),S=M.showSceneTaskModal,x=M.closeSceneTaskModal,k=M.closeSceneTaskTimer,E=M.checkModalState,R=require("../../index/utils/constants.js").RULE_LIST,_={title:"你的好友邀请你一起阅读海量免费小说，全部免费",initalPath:l,path:l,imageUrl:"https://p0.meituan.net/travelcube/c97c6c0de381b5a08f18cc2541a1096180934.png"},A="undefined"!=typeof mmp,O="c_mtnovel_nztcclp6",q=T();y({properties:{isTabPage:{type:Boolean,value:!0}},data:{navHeight:q.navHeight,menuHeight:q.menuHeight,menuTop:q.menuTop,hasInited:q.hasInited,refreshKey:0,coinAmount:0,equalMoney:"约 0.00元",navStyleBg:"transparent",withdrawModalVisible:!1,ruleModalVisible:!1,ruleList:R,compVisible:!1,showErrorPage:!1},attached:function(){var e=this;return n(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.showSceneTaskModal=S.bind(e),e.closeSceneTaskModal=x.bind(e),e.overwritePageFunc(),e.createPerformanceObserver(),e.init(),wx.setStorage({key:"taskCapsulePopoverShow",data:4});case 6:case"end":return t.stop()}}),t)})))()},detached:function(){k(),this.reportPoint(),this.destroyPerformanceObserver(),s.pageHideReduce(),this.closeErrorPageObserver()},pageLifetimes:{show:function(){this.checkLoginStatusChange()},hide:function(){this.reportPoint(),s.pageHideReduce()}},methods:{onLoginStatusChange:function(){this.init()},overwritePageFunc:function(){var e=getCurrentPages()||[],r=e[e.length-1];if(r){var n=this,a=r.onPullDownRefresh;r.onPullDownRefresh=function(e){a.call(this,e),n.initErrorPageOberver(),n.refreshPageData(),wx.stopPullDownRefresh()};var i=r.onPageScroll;r.onPageScroll=function(e){i.call(this,e);var t=(e||{}).scrollTop;n.navOpacityChange(t)};var o=r.onShareAppMessage;r.onShareAppMessage=function(e){if(o){var r=o.call(this,e);if(r)return r}return c("c_group_ctwekdqv","MV","b_group_r5f6pnss_mv","group",{cid:O,trace:-999}),_.path="/free-novel/pages/jump?targetPath=".concat(encodeURIComponent(_.path),"&lch=").concat(p),A?t({type:1,appId:"gh_870576f3c6f9"},_):_}}},init:function(){this.setData({compVisible:!0}),this.opacity=0,this.adapterNavigationBar(),this.startMonitor(),this.initErrorPageOberver(),this.getUserCoinAmount()},adapterNavigationBar:function(){w(this)},navOpacityChange:function(e){var t=this.data.navHeight,r=(void 0===t?64:t)/2;e>r&&1===this.opacity||(e<10?this.opacity>0&&(this.opacity=0,this.setData({navStyleBg:"transparent"})):(this.opacity=e>r?1:e/r,this.setData({navStyleBg:"rgba( 255, 255, 255, ".concat(this.opacity,")")})))},getUserCoinAmount:function(){var e=this;a({url:"".concat("https://web.meituan.com/").concat("novel/marketing/coin/balance"),method:"GET",success:function(t){if(t&&t.data){var r=t.data,n=r.code,a=r.data;if(0===n&&a){var i=a.balance,o=a.balanceRmb;e.setData({coinAmount:i,equalMoney:"约 ".concat(o>0?(o/100).toFixed(2):"0.00","元")}),e.closeErrorPageObserver()}}},fail:function(){}})},refreshCoinAmount:function(){this.getUserCoinAmount()},refreshPageData:function(){this.getUserCoinAmount(),this.setData({refreshKey:Date.now()})},openWithdrawModal:function(){this.setData({withdrawModalVisible:!0})},closeWithdrawModal:function(){this.setData({withdrawModalVisible:!1})},openRuleModal:function(){var e=this;this.setData({ruleModalVisible:!0},(function(){e.lxReportFunc("MV","b_mtnovel_mlpfbh0m_mv",{type:"提现记录规则弹窗"})}))},closeRuleModal:function(){this.setData({ruleModalVisible:!1})},getUserId:function(){return"dp"===d?Promise.resolve():new Promise((function(e){if(A)wx.mtGetUserInfo({success:function(t){var r=((t||{}).userInfo||{}).userId;e(void 0===r?"":r)},fail:function(){e("")}});else{var t=((i()||{}).globalApp.globalData||{}).userId;e(t)}}))},updateShareInfo:function(e){var t=this;return n(r.default.mark((function n(){var a,i,o,s;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return a=e.detail||{},i=a.taskId,r.next=3,t.getUserId();case 3:o=r.sent,s=_.initalPath,_.path="".concat(s).concat(s.indexOf("?")>-1?"&":"?","taskId=").concat(i,"&inviteUserId=").concat(o,"&novelScene=").concat(f);case 6:case"end":return r.stop()}}),n)})))()},preventBubble:function(){},initErrorPageOberver:function(){var e=this;this.errorPageTimer&&clearTimeout(this.errorPageTimer),this.errorPageTimer=setTimeout((function(){e.setData({withdrawModalVisible:!1,ruleModalVisible:!1,showErrorPage:!0})}),1e4)},closeErrorPageObserver:function(){this.errorPageTimer&&clearTimeout(this.errorPageTimer)},refreshPage:function(){var e=this;this.setData({showErrorPage:!1},(function(){e.initErrorPageOberver(),e.refreshCoinAmount()}))},lxReportFunc:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n=arguments.length>3&&void 0!==arguments[3]&&arguments[3],a=this.data.isTabPage,i=a?"tab页":"独立页";r.org=i;var o=getCurrentPages()||[],s=o[o.length-1];c(O,e,t,"mtnovel",r,n,s)},lxReportWithCtx:function(e){var t=e.detail||{},r=t.type,n=t.bid,a=t.valLab;this.lxReportFunc(r,n,a,!0)},startMonitor:function(){s.recordActionMult([{key:"free_novel_sign_render",type:"render"},{key:"free_novel_task_render",type:"render"}])},createPerformanceObserver:function(){var e=this;if(wx.getPerformance){var t=wx.getPerformance();this.performanceObserver=t.createObserver((function(t){var r=(t.getEntries().find((function(e){return e&&"navigation"===e.entryType}))||{}).startTime;e.setPointInfo("FMP","startTime",r),e.destroyPerformanceObserver()})),this.performanceObserver.observe({entryTypes:["navigation"]})}},destroyPerformanceObserver:function(){this.performanceObserver&&this.performanceObserver.disconnect()},setPointInfo:function(e,t,r){this.point||(this.point={}),this.point[e]&&this.point[e][t]||(this.point[e]||(this.point[e]={}),this.point[e][t]=r)},setFMPEndTime:function(e){var t=(e.detail||{}).endTime;this.setPointInfo("FMP","endTime",t)},reportPoint:function(){var e=this;if(this.point){var t=(i().globalApp||{}).monitor;if(t&&t.report)(Object.keys(this.point)||[]).forEach((function(r){var n=e.point[r]||{},a=n.startTime,i=n.endTime,o=n.hasReport;if(a<i&&!o){var s=i-a;t.report("custom-pref",{page:h,key:r,value:s},!0),e.point[r].hasReport=!0}}))}},goBack:function(){var e=this;return n(r.default.mark((function t(){var n,a,i,o,s;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=getCurrentPages()||[],a=e.data.isTabPage,t.next=4,E();case 4:if(t.t0=t.sent,!t.t0){t.next=7;break}t.t0=a;case 7:if(!t.t0){t.next=10;break}return t.next=10,e.showSceneTaskModal(!0);case 10:n&&n.length>1?wx.navigateBack():a?A?wx.navigateBack():(b(),wx.switchTab({url:"/index/pages/mt/mt"})):(o=(i=v||{}).novelScene,s=i.from,m({url:A?"/pages/index/index?novelScene=".concat(o,"&from=").concat(s):"plugin://novel/index?novelScene=".concat(o,"&from=").concat(s)}));case 11:case"end":return t.stop()}}),t)})))()}}}); 
 			}); 	require("pages/welfareArea/components/base/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/pages/welfareArea/components/signArea/index.js';global.__wxRouteBegin = true; 	define("pages/welfareArea/components/signArea/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault"),e=require("../../../../@babel/runtime/helpers/objectWithoutProperties"),n=require("../../../../@babel/runtime/helpers/slicedToArray"),i=t(require("../../../../@babel/runtime/regenerator")),o=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../@babel/runtime/helpers/objectSpread2"),r=["fingerprint"],s=require("../../index/utils/util.js"),c=s.lxReport,u=s.throttle,l=s.msgReport,d=s.ptReport,_=s.getBaseRiskParams,b=require("../../../../utils/util.js"),h=b.getFullPagePath,m=b.redirectToLoginPage,f=b.getCurrentRouteInfo,g=require("../../../../utils/request.js"),p=require("../../../../utils/constants.js"),v=p.WELFARE_DETAIL_PATH,S=p.channel,M=p.WELFARE_SUBSCRIBE_FROM,T=p.SUBS_SCENE,A=require("../../../../utils/tabManager.js"),I=A.clearCornerData,C=A.TAB_ID_MAP,x=require("../../../../audio-manager/index.js").AudioManager,N=require("../../../../utils/novelComponent.js"),k=require("../../../../utils/novelLogin.js").novelLogin,R=require("../../../../utils/novelNavigation.js").jumpToReader,w=require("../../../../utils/novelData.js"),B=require("../../../../utils/subscribe.js").requestSubscription,E=require("../../../../utils/reportPagePoint.js").lxReportPageRenderEnd,O="https://web.meituan.com/",y="mt"===S?"novel/push/app/subscribe":"novel/push/grocery/subscribe",L="mt"===S?"novel/push/app/querySubscribe":"novel/push/grocery/querySubscribe",D="mt"===S?20:40,V="undefined"!=typeof mmp,F="mt"===S||"yx"===S,P=T.ACTIVITY,G=T.NOVEL_UPDATE,q=T.SIGN_REMIND,U="c_mtnovel_nztcclp6",W={SIGN_AREA_MC:"b_mtnovel_qz1vi0cb_mc",SIGN_AREA_MV:"b_mtnovel_qz1vi0cb_mv",SIGN_MODAL_MC:"b_mtnovel_ok5vmg4n_mc",SIGN_MODAL_MV:"b_mtnovel_ok5vmg4n_mv",ASIDE_BTN_MC:"b_mtnovel_xfwnryt3_mc",ASIDE_BTN_MV:"b_mtnovel_xfwnryt3_mv",WITHDRAW_BTN_MC:"b_mtnovel_nghl5a60_mc",WITHDRAW_BTN_MV:"b_mtnovel_nghl5a60_mv",LOGIN_BTN_MV:"b_mtnovel_r0yvvgku_mv",LOGIN_BTN_MC:"b_mtnovel_r0yvvgku_mc",SUBSCRIBE_BTN_MV:"b_mtnovel_d8c8w6o5_mv",SUBSCRIBE_BTN_MC:"b_mtnovel_d8c8w6o5_mc",NOTIFICATION_MODAL_MV:"b_mtnovel_e8mhipdl_mv",NOTIFICATION_CONFIRM_BTN_MC:"b_mtnovel_xu4ji3a9_mc",NOTIFICATION_MODAL_CLOSE_MC:"b_mtnovel_klij2d8x_mc",NOTIFICATION_RESULT_MV:"b_mtnovel_zv6dap0f_mv",RECOMMEND_BOOK_MV:"b_mtnovel_zd26dc70_mv",RECOMMEND_BOOK_MC:"b_mtnovel_zd26dc70_mc",RECOMMEND_BOOK_BTN_MC:"b_mtnovel_k4hybbm4_mc",SIGN_SUBSCRIBE_BTN_MV:"b_mtnovel_y2p8ldmf_mv",SIGN_SUBSCRIBE_BTN_MC:"b_mtnovel_y2p8ldmf_mc",SIGN_SUBSCRIBE_GIVE_UP_MC:"b_mtnovel_qkzwq92b_mc"};N({properties:{isTabPage:{type:Boolean},coinAmount:{type:Number,value:0,observer:function(t){this.initCoinAmount?this.pointAnimation(t):(this.initCoinAmount=!0,this.setData({amount:t}))}},equalMoney:{type:String,value:""},refreshKey:{type:Number,value:0,observer:function(){this.getSignTaskList()}}},data:a({isMMP:V,channel:S,amount:0,awardList:[],hasSignTimes:0,signInfoText:"",awardAnimation:!1,coinFlyAnimation:!1,signModalVisible:!1,showSkeleton:!0,showErrorSection:!1,subscribeButtonOn:!1,subscribeModalVisible:!1,allowSubscribe:F},{COIN_IMG:"https://p0.meituan.net/travelcube/f7124bd76ef1112408612d2f37cd901714179.png",WX_WITHDRAW_IMG:"https://p1.meituan.net/travelcube/8de5814289f8b6ac43c793505238292c1838.png",ARROW_IMG:"https://p1.meituan.net/travelcube/40d75a06a0126a888a368b091bafc9d6757.png",COIN_BAG:"https://p0.meituan.net/travelcube/5ce0133e19ed2ca3e9c459be168dfa81119073.png"}),attached:function(){var t=this;return o(i.default.mark((function e(){return i.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t.audioManager=new x,t.getDeviceType(),e.next=4,t.initNovelUserInfo();case 4:t.init();case 5:case"end":return e.stop()}}),e)})))()},detached:function(){this.audioManager&&this.audioManager.destoryTaskCapsuleAudio(),this.clearCoinAnimationTimer()},ready:function(){},pageLifetimes:{show:function(){var t=this;return o(i.default.mark((function e(){return i.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.checkLoginStatusChange();case 2:t.getSignTaskList(),t.checkNotificationAuthStatus(),t.getSubscribeStatus(!0),t.token&&t.initNoticeBanner();case 6:case"end":return e.stop()}}),e)})))()}},methods:{onLoginStatusChange:function(){this.initUserLoginStatus()},initUserLoginStatus:function(){var t=this;this.setData({userLogin:!!this.token},(function(){t.data.userLogin||t.lxReportFunc("MV",W.LOGIN_BTN_MV,{})}))},init:function(){var t=this;return o(i.default.mark((function e(){return i.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.initNovelUserInfo();case 2:t.initUserLoginStatus(),t.needReportSignMv=!0,t.hasAutoSign=!1,t.getSignTaskList(),t.checkNotificationAuthStatus(),t.getSubscribeStatus(),t.reportSideBtnMv(),t.token&&t.initNoticeBanner();case 10:case"end":return e.stop()}}),e)})))()},initNoticeBanner:function(){var t=this;g({url:"".concat(O).concat("novel/marketing/getNotice"),success:function(e){var n=(e||{}).data||{},i=n.code,o=(n.data||{}).notice,a=void 0===o?"":o;if(0===i){var r=Math.floor(a.length/3);t.setData({noticeBannerText:a,showNoticeBanner:!!a,noticeScrollTime:r},(function(){t.data.showNoticeBanner&&t.lxReportFunc("MV",W.NOTICE_BANNER_MV,{title:a})}))}}})},onClickCloseNoticeBanner:function(){this.setData({showNoticeBanner:!1}),this.lxReportFunc("MC",W.CLOSE_NOTICE_BANNER_MC,{title:this.data.noticeBannerText})},onClickJumpButton:function(t){var e=this;return o(i.default.mark((function n(){var o,a,r,s,c,u;return i.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return o=(t||{}).currentTarget,a=(o||{}).dataset,s=(r=a||{}).bookId,c=r.type,u=r.bookIndex,n.next=5,e.wxSubscribe();case 5:s?(R({bookId:s,globalId:e.signRecommendGlobalId}),e.setData({signModalVisible:!1})):wx.showToast({title:"换本书看看吧～",icon:"none"}),e.lxReportFunc("MC","book"===c?W.RECOMMEND_BOOK_MC:W.RECOMMEND_BOOK_BTN_MC,{book_id:s,global_id:e.signRecommendGlobalId||-999,item_index:u});case 7:case"end":return n.stop()}}),n)})))()},getSignTaskList:function(){var t=this;return o(i.default.mark((function e(){return i.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:g({url:"".concat(O).concat("novel/marketing/sign/listV2"),method:"GET",data:{},success:function(e){if(e&&e.data){var n=e.data,i=n.code,o=n.data;if(0===i&&o){t.triggerEvent("closeErrorPageObserver");var r=o.times,s=o.taskId,c=o.signList,u=o.signedToday;t.taskId=s,t.hasSignToday=u;var l=t.getSignInfoText(),_=c.map((function(e,n){var i=n+1,o="";return o=e.signed?"已签到":i%7!=(r+1)%7||t.hasSignToday?"第".concat(i,"天"):"去签到",a(a({},e),{},{curDay:i,awardText:o,isLast:7===i})}));if(t.currentSignAward=0,t.nextSignAward=0,"number"==typeof r){var b=c[r%7],h=c[(r+1)%7],m=(b||{}).awardAmount,f=(h||{}).awardAmount;t.currentSignAward=m,t.nextSignAward=f}t.setData({awardList:_,signInfoText:l,showSkeleton:!1,hasSignTimes:r},(function(){t.hasReportPageOpenPoint||(t.hasReportPageOpenPoint=!0,E()),t.triggerEvent("setFMPEndTime",{endTime:+new Date}),d.reduceAction("free_novel_sign_render",{type:"render",val:1}),t.needReportSignMv&&(t.needReportSignMv=!1,t.lxReportFunc("MV",W.SIGN_AREA_MV,{cat_num:r,type:t.hasSignToday?"已签到":"未签到"})),t.hasSignToday||t.hasAutoSign||!t.token||(t.hasAutoSign=!0,t.isAutoSign=!0,t.handleSignAction()),t.hasSignToday&&I(C.WELFARE)}))}else t.checkErrorSection()}},fail:function(){t.checkErrorSection()}},{needCommonParam:!0});case 1:case"end":return e.stop()}}),e)})))()},getSignInfoText:function(){return this.hasSignToday?"今日签到奖励已领取":"点击去签到，领取奖励"},onClickSignBtn:u(function(){var t=o(i.default.mark((function t(){var e,n,o,a,r=this;return i.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!this.hasSignToday){t.next=6;break}return t.next=3,this.getSignRecommend();case 3:return this.setData({modalTitle:"今日已签到",signModalVisible:!0,cardType:"recommend",modalSubscribeButtonVisible:!1,coinFlyAnimation:!1}),Array.isArray(this.data.bookList)&&this.data.bookList.forEach((function(t,e){var n=(t||{}).bookId;r.lxReportFunc("MV",W.RECOMMEND_BOOK_MV,{book_id:n,global_id:r.signRecommendGlobalId||-999,item_index:e})})),t.abrupt("return");case 6:if(e=this.data,n=e.hasSignTimes,(o=e.awardList)&&o.length>0){t.next=9;break}return t.abrupt("return");case 9:if(this.lxReportFunc("MC",W.SIGN_AREA_MC,{cat_num:n,type:"手动去签到"}),this.token){t.next=14;break}return a={event_id:W.SIGN_AREA_MC,event_info:{cat_num:0,type:"手动去签到"}},this.welfareAreaLogin(a),t.abrupt("return");case 14:this.isAutoSign=!1,this.handleSignAction();case 16:case"end":return t.stop()}}),t,this)})));return function(){return t.apply(this,arguments)}}(),1e3),handleSignAction:function(){var t=this;return o(i.default.mark((function e(){var o,a,r,s,c,u,l,d,_,b,h;return i.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Promise.all([t.sign(),t.getSignRecommend(),t.getSubscribeStatus()]);case 2:if(o=e.sent,a=n(o||[],3),r=a[0],s=a[1],c=a[2],l=(u=s||{}).success,d=u.popSignWindow,r){e.next=7;break}return e.abrupt("return");case 7:if(t.hasSignToday=!0,t.needReportSignMv=!0,_=t.currentSignAward?"签到成功，恭喜获得".concat(t.currentSignAward,"金币"):"签到成功！",b=t.nextSignAward?"提醒我明天领".concat(t.nextSignAward,"金币"):"提醒我明天领金币",h=function(){t.audioManager.playTaskAwardAudio({audioSrc:"https://s3plus.meituan.net/novel-prod/audio_resource/%E6%96%B0%E4%BC%A0%E4%BA%92%E5%8A%A82.mp3"});var e=t.data.hasSignTimes;t.lxReportFunc("MV",W.SIGN_MODAL_MV,{cat_num:e+1,type:t.isAutoSign?"自动签到":"手动签到"}),t.startSignAnimation()},!F||c||!d){e.next=17;break}return t.setData({cardType:"subscribe",modalTitle:_,clipCoin:!0,modalSubscribeButtonVisible:!0,subscribeButtonTitle:b,signModalVisible:!0},h),t.nextModal="recommend",t.lxReportFunc("MV",W.SIGN_SUBSCRIBE_BTN_MV),e.abrupt("return");case 17:if(l){e.next=20;break}return t.setData({cardType:"subscribe",modalTitle:_,clipCoin:!0,modalSubscribeButtonVisible:!1,signModalVisible:!0},h),e.abrupt("return");case 20:t.setData({cardType:"recommend",modalTitle:_,modalSubscribeButtonVisible:!1,clipCoin:!0,signModalVisible:!0},h),Array.isArray(t.data.bookList)&&t.data.bookList.forEach((function(e,n){var i=(e||{}).bookId;t.lxReportFunc("MV",W.RECOMMEND_BOOK_MV,{book_id:i,global_id:t.signRecommendGlobalId||-999,item_index:n})}));case 22:case"end":return e.stop()}}),e)})))()},sign:function(){var t=this;return new Promise(function(){var n=o(i.default.mark((function n(o){var s,c,u,b;return i.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return s={signMethod:t.isAutoSign?"自动签到":"手动签到"},n.next=3,_();case 3:c=n.sent,u=c.fingerprint,b=e(c,r),g({url:"".concat(O).concat("novel/marketing/sign/signV2"),data:{taskId:t.taskId,fingerprint:u},header:a({},b),method:"POST",useSign:!0,mtSecuritySign:!0,success:function(e){var n="签到失败，请稍后再试";if(e&&e.data){var i=e.data,a=i.code,r=i.msg,c=i.data;if(0===a&&c)return d.reportAction("free_novel_sign",1,s),o(!0),void I(C.WELFARE);n=r&&6===a?r:n}t.isAutoSign||t.onShowToast(n),l({content:{res:e,riskParams:b},secCategory:"免费小说福利专区签到失败"}),d.reportAction("free_novel_sign",0,s),o(!1)},fail:function(){t.isAutoSign||t.onShowToast("签到失败，请稍后再试"),l({content:{riskParams:b},secCategory:"免费小说福利专区签到失败"}),d.reportAction("free_novel_sign",0,s),o(!1)}},{needCommonParam:!0});case 7:case"end":return n.stop()}}),n)})));return function(t){return n.apply(this,arguments)}}())},getSignRecommend:function(){var t=this;return new Promise((function(e){var n="".concat(O).concat("novel/marketing/sign/showPopWindow","?pageSize=4");t.signRecommendGlobalId&&(n="".concat(n,"&globalId=").concat(t.signRecommendGlobalId)),g({url:n,success:function(n){var i=(n||{}).data,o=i||{},a=o.code,r=o.data||{},s=r.popSignWindow,c=r.globalId,u=r.bookList;if(0===a&&i){c&&(t.signRecommendGlobalId=c);var l=t.handleRecommendBookList(u);t.setData({bookList:l}),e({success:!0,popSignWindow:s,bookList:l})}else e({})},fail:function(){e({})}})}))},handleRecommendBookList:function(t){return Array.isArray(t)?t.filter((function(t){return t.bookId&&t.bookName&&t.coverImageUrl})):[]},checkNextModal:function(){var t=this;this.nextModal&&Array.isArray(this.data.bookList)&&this.data.bookList.length>0&&(this.nextModal=void 0,this.setData({signModalVisible:!0,coinFlyAnimation:!1,clipCoin:!1,modalTitle:void 0,cardType:"recommend",modalSubscribeButtonVisible:!1}),Array.isArray(this.data.bookList)&&this.data.bookList.forEach((function(e,n){var i=(e||{}).bookId;t.lxReportFunc("MV",W.RECOMMEND_BOOK_MV,{book_id:i,global_id:t.signRecommendGlobalId||-999,item_index:n})})))},startSignAnimation:function(){var t=this,e=this.data.hasSignTimes;this.setData({hasSignTimes:e+1},(function(){t.setData({coinFlyAnimation:!0},(function(){setTimeout((function(){t.triggerEvent("refreshCoinAmount")}),1e3)}))}))},onClickCloseBtn:function(t){var e=this;return o(i.default.mark((function n(){var o,a,r,s;return i.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(o=(t||{}).currentTarget,a=(o||{}).dataset,r=(a||{}).type,e.setData({signModalVisible:!1},(function(){e.getSignTaskList()})),s=e.data.hasSignTimes,"subscribe"!==r){n.next=10;break}e.openSubscribe(),e.lxReportFunc("MC",W.SIGN_SUBSCRIBE_BTN_MC),n.next=19;break;case 10:if("give-up"!==r){n.next=15;break}e.lxReportFunc("MC",W.SIGN_SUBSCRIBE_GIVE_UP_MC),e.checkNextModal(),n.next=19;break;case 15:return e.checkNextModal(),n.next=18,e.wxSubscribe(r);case 18:e.lxReportFunc("MC",W.SIGN_MODAL_MC,{cat_num:s,type:e.isAutoSign?"自动签到":"手动签到"});case 19:case"end":return n.stop()}}),n)})))()},onClickSubscribeBtn:u((function(){var t={button_name:"签到订阅"};if(this.lxReportFunc("MC",W.SUBSCRIBE_BTN_MC,t),this.token){!this.data.subscribeButtonOn?this.openSubscribe():this.closeSubscribe()}else{var e={event_id:W.SUBSCRIBE_BTN_MC,event_info:t};this.welfareAreaLogin(e)}})),closeSubscribe:function(){this.setSubscribeStatus(!1)},openSubscribe:function(){var t=this;this.notificationAuthorized?this.setSubscribeStatus(!0):this.setData({subscribeModalVisible:!0},(function(){t.lxReportFunc("MV",W.NOTIFICATION_MODAL_MV)}))},setSubscribeStatus:function(t){var e=this;t&&(this.setData({subscribeModalVisible:!1}),this.checkNextModal()),g({url:"".concat(O).concat(y),method:"POST",data:{pushScene:D,subscribeAction:t},success:function(n){0===((n||{}).data||{}).code?(t?wx.showToast({title:"订阅成功",icon:"none"}):wx.showToast({title:"关闭提醒可能会错过签到哦～",icon:"none"}),e.setData({subscribeButtonOn:t})):wx.showToast({title:"网络异常，请稍后再试～",icon:"none"})},fail:function(){wx.showToast({title:"网络异常，请稍后再试～",icon:"none"})}},{needCommonParam:!0})},getSubscribeStatus:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return F?!e&&this.subscribeRequestFinished?Promise.resolve(this.data.subscribeButtonOn):new Promise((function(e){g({url:"".concat(O).concat(L),method:"POST",data:{pushScene:D},success:function(n){var i=(n||{}).data||{},o=i.code,a=i.data;if(0===o&&a){var r=a.subscribed;t.setData({subscribeButtonOn:r}),e(r)}else e(!1);t.subscribeRequestFinished=!0},fail:function(){e(!1)}},{needCommonParam:!0})})):Promise.resolve(!1)},checkNotificationAuthStatus:function(){var t=this;if(F){var e=function(e){t.data.subscribeModalVisible&&(e?t.setSubscribeStatus(!0):wx.showToast({title:"开启通知权限，才能订阅哦",icon:"none"}),t.lxReportFunc("MV",W.NOTIFICATION_RESULT_MV,{type:e?"开启成功":"开启失败"}))};wx.getSystemInfo({success:function(n){var i=(n||{}).notificationAuthorized;t.notificationAuthorized=i,e(i)},fail:function(){t.notificationAuthorized=!0,e(!0)}})}},getDeviceType:function(){var t=this;wx.getSystemInfo({success:function(e){var n=(e||{}).platform;t.setData({platform:n})}})},onClickNotificationButton:function(){var t=this;this.lxReportFunc("MC",W.NOTIFICATION_CONFIRM_BTN_MC);var e=function(){t.setData({subscribeModalVisible:!1}),t.checkNextModal(),wx.showToast({title:"请手动修改系统设置打开通知～",icon:"none"})};"function"==typeof wx.openAppAuthorizeSetting?wx.openAppAuthorizeSetting({_mt:{type:"notification"},fail:function(){e()}}):e()},onClickSubscribeModalClose:function(){this.setData({subscribeModalVisible:!1}),this.checkNextModal(),this.lxReportFunc("MC",W.NOTIFICATION_MODAL_CLOSE_MC)},wxSubscribe:function(t){var e=this;return o(i.default.mark((function n(){var o,a,r,s;return i.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(V){n.next=7;break}return o=(w||{}).novelScene,a="close"===t?M.SIGN_POP_CLOSE:M.SIGN_POP_READ,r=e.data.isTabPage,s=r?"tab页":"独立页",n.next=7,B([q,P,G],a,o,s);case 7:case"end":return n.stop()}}),n)})))()},pointAnimation:function(t){var e=this,n=t,i=this.data.amount,o=i<n?1:-1,a=Math.ceil(Math.abs(n-i)/5);this.clearCoinAnimationTimer(),this.coinAnimationTimer=setInterval((function(){var t=Math.ceil(Math.random()*a);o*(i+=t*o)<o*n?e.setData({amount:i}):(e.setData({amount:n}),e.clearCoinAnimationTimer())}),50)},clearCoinAnimationTimer:function(){this.coinAnimationTimer&&(clearInterval(this.coinAnimationTimer),this.coinAnimationTimer=null)},onClickDetailBtn:u((function(){if(this.lxReportFunc("MC",W.ASIDE_BTN_MC,{button_name:"明细"},!0),this.token)wx.navigateTo({url:v});else{var t={event_id:W.ASIDE_BTN_MC,event_info:{button_name:"明细"}};this.welfareAreaLogin(t)}}),600),openWithdrawModal:function(){this.lxReportFunc("MC",W.WITHDRAW_BTN_MC),this.triggerEvent("openWithdrawModal")},openRuleModal:function(){this.lxReportFunc("MC",W.ASIDE_BTN_MC,{button_name:"规则"}),this.triggerEvent("openRuleModal")},preventBubble:function(){},onShowToast:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1500;t&&(wx.hideLoading(),wx.hideToast(),wx.showToast({title:t,icon:"none",duration:e}))},lxReportFunc:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},i=arguments.length>3&&void 0!==arguments[3]&&arguments[3];if(i)this.triggerEvent("lxReportWithCtx",{type:t,bid:e,valLab:n});else{var o=this.data.isTabPage,a=o?"tab页":"独立页";n.org=a,c(U,t,e,"mtnovel",n)}},checkErrorSection:function(){this.data.awardList&&this.data.awardList.length>0||this.setData({showErrorSection:!0})},refreshSection:function(){var t=this;this.setData({showSkeleton:!0,showErrorSection:!1},(function(){t.getSignTaskList()}))},reportSideBtnMv:function(){this.lxReportFunc("MV",W.WITHDRAW_BTN_MV),this.lxReportFunc("MV",W.ASIDE_BTN_MV,{button_name:"规则"}),this.lxReportFunc("MV",W.ASIDE_BTN_MV,{button_name:"明细"}),this.lxReportFunc("MV",W.SUBSCRIBE_BTN_MV,{button_name:"签到订阅"})},onClickLoginButton:function(){var t={event_id:W.LOGIN_BTN_MC,event_info:{}};this.welfareAreaLogin(t),this.lxReportFunc("MC",W.LOGIN_BTN_MC,{},!0)},welfareAreaLogin:function(t){return o(i.default.mark((function e(){var n,o,a;return i.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,k({userLoginReport:!0,loginValLab:t});case 2:if(e.sent){e.next=10;break}if(V){e.next=9;break}return n=f(),o=n.options,(a=void 0===o?{}:o).fromLoginPage="true",m({pagePath:h("plugin://novel/welfareArea/index",a)}),e.abrupt("return");case 9:wx.showToast({title:"该功能需要登录后才能使用",icon:"none"});case 10:case"end":return e.stop()}}),e)})))()}}}); 
 			}); 	require("pages/welfareArea/components/signArea/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/pages/welfareArea/components/taskArea/index.js';global.__wxRouteBegin = true; 	define("pages/welfareArea/components/taskArea/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault"),t=require("../../../../@babel/runtime/helpers/objectWithoutProperties"),a=e(require("../../../../@babel/runtime/regenerator")),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../@babel/runtime/helpers/objectSpread2"),s=["jobId","award","subTitle","button","process","property"],i=["text","action"],o=["fingerprint"],c=require("../../index/utils/util.js"),u=c.lxReport,d=c.pageJump,h=c.startUserTask,l=c.getBaseRiskParams,f=c.msgReport,p=c.ptReport,k=c.throttle,v=c.updateUserTask,T=require("../../../../utils/util.js"),g=T.getFullPagePath,m=T.redirectToLoginPage,b=T.getCurrentRouteInfo,w=T.getSystemInfoSync,S=T.eventStore,x=T.EVENT_CONSTANTS,I=require("../../../../utils/constants.js").GET_USER_TASK_API_VERSION,_=require("../../../../utils/request.js"),L=require("../../../../audio-manager/index.js").AudioManager,A=require("../../../../utils/novelComponent.js"),C=require("../../../../utils/novelLogin.js").novelLogin,y=require("../../../../utils/scene-task.js"),P=y.showSceneTaskModal,R=y.closeSceneTaskModal,j=require("../../../../utils/tabManager.js").changeSceneTaskPopState,E=require("../../../../utils/novelNavigation.js").novelOpenLink,B=require("../../../../utils/novelData.js"),M="https://web.meituan.com/",O="undefined"!=typeof mmp,q="c_mtnovel_nztcclp6",U="b_mtnovel_p1ihsu7d_mc",D="b_mtnovel_p1ihsu7d_mv",N="b_mtnovel_22e2occ8_mc",V="b_mtnovel_22e2occ8_mv",F="b_mtnovel_dp7jz6l7_mv",z="b_mtnovel_zpmkc5aa_mc",G="b_mtnovel_3j7nd34o_mc",W=1,K=1,J=2,Q=3,H=4,X=5,Y=6,Z=7,$=8,ee=9,te=[X,Y,Z],ae=0,re=1,ne=2,se=3,ie=9,oe=10;A({properties:{isTabPage:{type:Boolean,value:!0},refreshKey:{type:Number,value:0,observer:function(){this.hasInit&&this.getUserTaskList()}}},data:n({showSkeleton:!0,showErrorSection:!1,newUserTaskList:[],normalTaskList:[],settingModalVisible:!1},{DEFAULT_TASK_ICON:"https://p0.meituan.net/travelcube/169be4ec987adeb68cd032cfaa48e6d212758.png",COIN_ICON:"https://p0.meituan.net/travelcube/f203ec821a18aa0271bc88a099878e1d3073.png",RECEIVED_ICON:"https://p0.meituan.net/travelcube/61df8e06811e581707e6838145a2997b2731.png"}),pageLifetimes:{show:function(){var e=this;return r(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.hasInit){t.next=7;break}return t.next=3,e.checkLoginStatusChange();case 3:e.getFrontendReadingProcess(),e.getUserTaskList(),e.checkBrowseTaskStatus(),e.needCheckCalendarAccess&&(e.needCheckCalendarAccess=!1,e.checkCalendarAccess().then(function(){var t=r(a.default.mark((function t(r){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:r&&e.addRepeatSchedule(e.calendarTaskId);case 1:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}()));case 7:case"end":return t.stop()}}),t)})))()}},attached:function(){var e=this;return r(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.showSceneTaskModal=P.bind(e),e.closeSceneTaskModal=R.bind(e),e.getFrontendReadingProcess(),e.init(),e.audioManager=new L;case 5:case"end":return t.stop()}}),t)})))()},detached:function(){this.audioManager&&this.audioManager.destoryTaskCapsuleAudio(),this.timer&&(clearInterval(this.timer),this.timer=null),this.taskObserver&&this.taskObserver.disconnect()},ready:function(){},methods:{onLoginStatusChange:function(){this.setData({userLogin:!!this.token})},init:function(){var e=this;return r(a.default.mark((function t(){var r,n,s;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.initNovelUserInfo();case 2:r=w(),n=r.system,s=n&&n.startsWith("iOS"),e.setData({userLogin:!!e.token,iOS:s}),e.hasInit=!0,e.getUserTaskList();case 7:case"end":return t.stop()}}),t)})))()},getFrontendReadingProcess:function(){var e=(B||{}).frontendReadingProcess||{},t=e.process,a=e.taskId;this.normalReadingTaskId=a,this.normalReadingTaskProcess=t},getUserTaskList:function(){var e,t=this;_({url:"".concat(M).concat("novel/marketing/task/listV2"),data:{clientAppVersion:I},method:"GET",success:(e=r(a.default.mark((function e(r){var n,s,i,o,c,u,d,h;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!r||!r.data){e.next=22;break}if(n=r.data,s=n.code,i=n.data,0!==s||!i){e.next=21;break}t.triggerEvent("closeErrorPageObserver"),o=[],c=[],u=0;case 7:if(!(u<i.length)){e.next=18;break}if(!(d=i[u])){e.next=15;break}return e.next=12,t.formatTask(d);case 12:(h=e.sent).type===W?o.push(h):c.push(h);case 15:u+=1,e.next=7;break;case 18:t.setData({showSkeleton:!1,showErrorSection:!1,newUserTaskList:o,normalTaskList:c},(function(){p.reduceAction("free_novel_task_render",{type:"render",val:1}),t.initTaskObserver()})),e.next=22;break;case 21:t.checkErrorSection();case 22:case"end":return e.stop()}}),e)}))),function(t){return e.apply(this,arguments)}),fail:function(){t.checkErrorSection()}},{needCommonParam:!0})},getCurrentStage:function(e,t){if(!Array.isArray(e))return{};for(var a=0;a<=e.length;a+=1){if((e[a]||{}).condition>t)return e[a]}return{}},adjustTaskProcess:function(e){var t=e||{},a=t.taskId,r=t.status,n=t.process,s=t.award;if(this.normalReadingTaskId&&this.normalReadingTaskProcess&&a===this.normalReadingTaskId&&!(0!==r&&1!==r||n>=this.normalReadingTaskProcess)){var i=(s||{}).steps;if(Array.isArray(i)){var o=this.getCurrentStage(i,n),c=o.condition,u=o.amount;if(c){var d=c-n;if(!(d>60)){var h=this.normalReadingTaskProcess-n;h>=d&&(h=d-1),d-=h,e.process+=h,e.subTitle="再阅读".concat(d,"秒即可领取").concat(u,"金币")}}}}},formatTask:function(e){var o=this;return r(a.default.mark((function r(){var c,u,d,h,l,f,p,k,v,T,g,m,b,w,S,x,I,_,L,A,C;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(o.adjustTaskProcess(e),c=e.jobId,u=e.award,d=e.subTitle,h=e.button,l=e.process,f=e.property,p=t(e,s),k=(u||{}).steps,v=p.taskId,T=0,g=!1,m=0,b=642,w=0,k&&(k[0]&&(T=k[0].amount||0),k.length>1&&(g=!0,k.forEach((function(e){var t=e.condition,a=e.received;e.canReceive=t<=l&&!a})),S=o.calProcessLine(k,l),x=S.totalLength,I=S.processLength,b=x,m=I,w=642*Math.floor(m/642))),_=h.text,L=h.action,A=t(h,i),(C=L===Q)&&o.updateShareInfo(e),!(f===oe)){a.next=18;break}return a.next=17,o.updateCalenderTask(e);case 17:v=a.sent;case 18:return L===ee&&o.updateSceneTaskAmount(e),a.abrupt("return",n(n(n({},p),A),{},{jobId:c,taskId:v,steps:k,amount:T,action:L,btnText:_,property:f,subTitle:d,inStages:g,isShareTask:C,processLength:m,totalLength:b,scrollLeft:w,hasReport:!1}));case 21:case"end":return a.stop()}}),r)})))()},onClickTaskBtn:k((function(e){var t=(e&&e.currentTarget||{}).dataset||{},a=t.jobId,r=t.type,n=(1===r?this.data.newUserTaskList:this.data.normalTaskList).find((function(e){return e&&e.jobId===a}));if(n){var s=n.action,i=n.toast,o=n.link,c=n.btnText,u=n.status,d=n.title,h=r===W?U:N,l=te.indexOf(s)>=0,f={title:d,status:u,item_id:a,button_name:c};if(this.lxReportFunc("MC",h,f,l),this.token)switch(s){case K:this.sendTaskAward(n);break;case J:this.triggerEvent("openWithdrawModal");break;case H:this.onShowToast(i);break;case X:this.completeTask(o,n);break;case Y:case Z:this.startBrowseTask(n);break;case $:this.completeScheduleTask(n);break;case ee:this.showSceneTaskModal(!1,{sceneTaskAmount:this.data.sceneTaskAmount})}else{var p={event_id:h,event_info:f};this.welfareAreaLogin(p)}}else this.onShowToast("任务不存在")}),600),startBrowseTask:function(e){var t=this,a=e||{},r=a.steps,n=a.link,s=a.jobId,i=a.property,o=0,c=0;if(Array.isArray(r))for(var u=0;u<r.length;u+=1){var d=r[u]||{},l=d.condition;if(!d.received){c=l;break}o=l}var f=c-o;E({url:n,success:function(){h({jobId:s,property:i}).then((function(e){var a=(e||{}).data||{},r=a.code,n=a.data;if(0===r&&n){var s=n.taskId;t.currentBrowserTaskId=s,t.browseTaskStatus=ne}else t.currentBrowserTaskId=void 0,t.browseTaskStatus=ae})),t.startBrowseCount(f)},fail:function(){wx.showToast({title:"跳转失败，请稍后再试～",icon:"none"})}})},startBrowseCount:function(e){var t=this;e>0?(this.browseTimeCount=0,this.browseTimeLimit=e,this.browseTimer=setInterval((function(){t.browseTimeCount+=1,t.browseTimeCount>t.browseTimeLimit&&t.finishBrowseTask()}),1e3)):this.finishBrowseTask()},clearBrowseTimer:function(){this.browseTimer&&(clearInterval(this.browseTimer),this.browseTimer=void 0)},finishBrowseTask:function(){var e=this;this.clearBrowseTimer(),this.currentBrowserTaskId&&this.browseTaskStatus===ne&&(v({taskId:this.currentBrowserTaskId,process:this.browseTimeLimit}).then((function(t){var a=((t||{}).data||{}).code;e.browseTaskStatus=0===a?re:se})),this.currentBrowserTaskId=void 0,this.browseTimeLimit=0)},checkBrowseTaskStatus:function(){switch(this.clearBrowseTimer(),this.browseTaskStatus){case ne:this.browseTimeLimit&&wx.showToast({title:"浏览时长不够哦～",icon:"none"});break;case se:wx.showToast({title:"网络异常，任务未完成，请稍后重试～",icon:"none"})}this.currentBrowserTaskId=void 0,this.browseTimeLimit=0,this.browseTaskStatus=ae},completeTask:function(e,t){var a=t||{},r=a.jobId,n=a.property;p.recordAction("free_novel_task_navigate",{type:"navigate",tags:{jobId:r}}),this.canNavigateBack(e,n)?wx.navigateBack({fail:function(e){f({content:{task:t,err:e},secCategory:"免费小说福利专区任务跳转失败"})}}):d({pageUrl:e}).catch((function(e){f({content:{task:t,err:e},secCategory:"免费小说福利专区任务跳转失败"})}))},isReaderPagePath:function(e){return!!e&&(e.indexOf("pages/reader/index")>-1||e.indexOf("plugin://novel/reader")>-1)},canNavigateBack:function(e,t){if(this.data.isTabPage)return!1;if(4===t)return!1;var a=getCurrentPages()||[],r=a.length;if(r>1){var n=a[r-2]||{};return this.isReaderPagePath(n.route)&&this.isReaderPagePath(e)}return!1},calProcessLine:function(e,t){var a=642,r=e.length;r>5&&(a=149*(r-1)+88);for(var n=(a-44-44)/(r-1),s=0,i=0,o=0;o<r;o+=1){var c=e[o].condition;if(!(c<=t)){s+=(t-i)/(c-i)*(0===o?44:n);break}i=c,s=o+1===r?a:44+o*n}return{processLength:s,totalLength:a}},updateShareInfo:function(e){var t=this;return r(a.default.mark((function r(){var n,s,i,o;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(n=e.taskId){a.next=10;break}return a.next=4,h(e);case 4:if(a.t0=a.sent,a.t0){a.next=7;break}a.t0={};case 7:s=a.t0,i=s.data||{},o=i.data,n=o&&o.taskId||"";case 10:t.triggerEvent("updateShareInfo",{taskId:n});case 11:case"end":return a.stop()}}),r)})))()},updateCalenderTask:function(e){return r(a.default.mark((function t(){var r,n,s,i;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.taskId){t.next=10;break}return t.next=4,h(e);case 4:if(t.t0=t.sent,t.t0){t.next=7;break}t.t0={};case 7:n=t.t0,s=n.data||{},i=s.data,r=i&&i.taskId||"";case 10:return t.abrupt("return",r);case 11:case"end":return t.stop()}}),t)})))()},sendTaskAward:function(e){var s=this;return r(a.default.mark((function r(){var i,c,u,d,h,k,v;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=e.jobId,c=e.taskId,u=e.property,a.next=3,l();case 3:d=a.sent,h=d.fingerprint,k=t(d,o),v={taskId:c,fingerprint:h},_({url:"".concat(M).concat("novel/marketing/task/coin"),header:n({},k),data:v,useSign:!0,mtSecuritySign:!0,method:"POST",success:function(e){var t="领取失败，请稍后重试";if(e&&e.data){var a=e.data,r=a.code,n=a.msg;if(0===r)return s.audioManager.playTaskAwardAudio({audioSrc:"https://s3plus.meituan.net/novel-prod/audio_resource/%E6%96%B0%E4%BC%A0%E4%BA%92%E5%8A%A82.mp3"}),s.onShowToast("金币领取成功"),s.triggerEvent("refreshCoinAmount"),u===ie&&(j(!1),S.emit(x.eventShowSceneTaskPop,{state:!1})),s.getUserTaskList(),void p.reportAction("free_novel_task_coin_receive",1,{jobId:i});t=n&&6===r?n:t}f({content:{res:e,params:v,riskParams:k},secCategory:"免费小说福利专区任务奖励领取失败"}),p.reportAction("free_novel_task_coin_receive",0,{jobId:i}),s.onShowToast(t)},fail:function(e){p.reportAction("free_novel_task_coin_receive",0,{jobId:i}),f({content:{err:e,params:v,riskParams:k},secCategory:"免费小说福利专区任务奖励领取失败"}),s.onShowToast("领取失败，请稍后重试")}},{needCommonParam:!0});case 8:case"end":return a.stop()}}),r)})))()},checkErrorSection:function(){var e=this.data,t=e.newUserTaskList,a=e.normalTaskList;t.length>0||a.length>0||this.setData({showSkeleton:!1,showErrorSection:!0})},refreshSection:function(){var e=this;this.setData({showSkeleton:!0,showErrorSection:!1},(function(){e.getUserTaskList()}))},initTaskObserver:function(){var e=this;this.taskObserver&&this.taskObserver.disconnect(),this.taskObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport(),this.taskObserver.observe(".task-observer",(function(t){if(t&&t.intersectionRatio>0&&t.dataset){var a=t.dataset,r=a.index,n=a.type,s=(1===n?e.data.newUserTaskList:e.data.normalTaskList)[r];if(s&&!s.hasReport){var i=s.jobId,o=s.btnText,c=s.status,u=s.title,d=1===n?D:V;e.lxReportFunc("MV",d,{title:u,status:c,item_id:i,button_name:o}),s.hasReport=!0}}}))},onShowToast:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1500;e&&(wx.hideLoading(),wx.hideToast(),wx.showToast({title:e,icon:"none",duration:t}))},lxReportFunc:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},r=arguments.length>3&&void 0!==arguments[3]&&arguments[3];if(r)this.triggerEvent("lxReportWithCtx",{type:e,bid:t,valLab:a});else{var n=this.data.isTabPage,s=n?"tab页":"独立页";a.org=s,u(q,e,t,"mtnovel",a)}},welfareAreaLogin:function(e){return r(a.default.mark((function t(){var r,n,s;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,C({userLoginReport:!0,loginValLab:e});case 2:if(t.sent){t.next=10;break}if(O){t.next=9;break}return r=b(),n=r.options,(s=void 0===n?{}:n).fromLoginPage="true",m({pagePath:g("plugin://novel/welfareArea/index",s)}),t.abrupt("return");case 9:wx.showToast({title:"该功能需要登录后才能使用",icon:"none"});case 10:case"end":return t.stop()}}),t)})))()},checkCalendarAccess:function(){return new Promise((function(e){wx.authorize({scope:"scope.calendar",_mt:{sceneToken:"pt-93bc42fc992b328a"},success:function(t){if(t&&200===t.errCode)return void e(!0);e(!1)},fail:function(){e(!1)}})}))},addRepeatSchedule:function(e){var t=this;return r(a.default.mark((function r(){return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,new Promise((function(e){var t="".concat((new Date).toLocaleDateString()," 07:30:00"),a=new Date(t).getTime()/1e3,r=a,n=a+7776e3;wx.addPhoneRepeatCalendar({_mt:{sceneToken:"pt-93bc42fc992b328a"},title:"[美团]小说签到提醒!签到即可获得金币奖励赚现金!",startTime:a,endTime:r,repeatEndTime:n,repeatInterval:"day",description:"选中链接打开美团App进行签到:".concat("https://i.meituan.com/c/MGVkMTQ4NzEt"),switchToCalendar:!1,alarmOffset:0,success:function(t){if(t&&200===t.errCode)return void e(!0);e(!1)},fail:function(){e(!1)}})}));case 2:a.sent?(t.onShowToast("已设置成功"),v({taskId:e,process:1}).then((function(e){0===((e||{}).data||{}).code&&t.getUserTaskList()}))):t.onShowToast("日程添加失败，请稍后再试");case 4:case"end":return a.stop()}}),r)})))()},completeScheduleTask:function(e){var t=this,n=e.taskId;this.calendarTaskId=n,this.checkCalendarAccess().then(function(){var e=r(a.default.mark((function e(r){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r?t.addRepeatSchedule(n):t.showSettingGuideModal();case 1:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}())},showSettingGuideModal:function(){var e=this;this.setData({settingModalVisible:!0},(function(){e.lxReportFunc("MV",F)}))},closeSettingGuideModal:function(e){var t=this,a=(((e||{}).currentTarget||{}).dataset||{}).btnType;"setting"===a?(this.lxReportFunc("MC",z),this.setData({settingModalVisible:!1},(function(){"function"==typeof wx.openAppAuthorizeSetting?wx.openAppAuthorizeSetting({success:function(){t.needCheckCalendarAccess=!0},fail:function(){}}):wx.showToast({title:"请手动修改系统设置开启日历权限～",icon:"none"})}))):(this.lxReportFunc("MC",G),this.setData({settingModalVisible:!1}))},updateSceneTaskAmount:function(e){var t=((e.award||{}).steps||[]).find((function(e){return!!e&&!e.received}));if(t){var a=t.amount;this.setData({sceneTaskAmount:a})}}}}); 
 			}); 	require("pages/welfareArea/components/taskArea/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/pages/welfareArea/components/withdrawArea/index.js';global.__wxRouteBegin = true; 	define("pages/welfareArea/components/withdrawArea/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault"),t=require("../../../../@babel/runtime/helpers/objectWithoutProperties"),n=require("../../../../@babel/runtime/helpers/objectSpread2"),a=e(require("../../../../@babel/runtime/regenerator")),r=require("../../../../@babel/runtime/helpers/asyncToGenerator");require("../../../../@babel/runtime/helpers/Arrayincludes");var i=["fingerprint"],o=require("../../index/utils/util.js"),s=o.lxReport,c=o.ptReport,u=o.msgReport,l=o.getBaseRiskParams,h=require("../../../../utils/constants.js").channel,d=require("../../../../utils/request.js"),m=require("../../../../utils/novelComponent.js"),f=require("../../../../utils/novelNavigation.js").novelOpenLink,p=require("../../../../utils/novelLogin.js"),v=p.novelRelogin,b=p.novelLogin,g=require("../../index/utils/constants.js").PHONE_NUMBER,x="https://web.meituan.com/",w=x.includes("test"),_="c_mtnovel_nztcclp6";m({properties:{isTabPage:{type:Boolean},coinAmount:{type:Number},equalMoney:{type:String,value:""},withdrawModalVisible:{type:Boolean,value:!1,observer:function(e){var t=this;return r(a.default.mark((function n(){return a.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(!e){n.next=6;break}return n.next=3,t.initNovelUserInfo();case 3:t.setData({hasLogin:!!t.token}),t.lxReportFunc("MV","b_mtnovel_fxr94jv8_mv"),t.getCashList();case 6:case"end":return n.stop()}}),n)})))()}}},data:{loading:!0,cashList:[],hasLogin:!0,modalVisible:!1,endOfExchange:!1,modalType:"",modalData:{cashAmount:0,exchangeCount:0},phoneNumber:g,channel:h},attached:function(){this.init()},detached:function(){this.disconnectObserver("cashObserver")},methods:{init:function(){var e=this;return r(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.initNovelUserInfo();case 2:e.setData({hasLogin:!!e.token}),e.lxCachList=[],e.getCashList();case 5:case"end":return t.stop()}}),t)})))()},getCashList:function(){var e=this;return r(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:d({url:"".concat(x).concat("novel/marketing/withdraw/config"),method:"GET",useSign:!0,mtSecuritySign:!0,success:function(t){if(t&&t.data){var a=t.data,r=a.code,i=a.data;if(0===r&&i){var o=i.thresholdList;if(o&&o.length){var s=[],c=[];o.forEach((function(t){c.push(n(n({},t),{},{amount:t.amount/100})),s.push({valLab:{pageinfo:e.properties.novelScene,task_amount:t.amount/100,type:t.disabled?0:1},hasReport:!1})})),e.setData({cashList:c,loading:!1},(function(){e.lxCachList=s,e.initCashObserver()}))}}else e.setData({loading:!1})}},fail:function(){e.setData({loading:!1})}},{needCommonParam:!0});case 1:case"end":return t.stop()}}),t)})))()},onCloseModal:function(){this.triggerEvent("closeWithdrawModal")},onOpenModal:function(e){var t=this;if(this.data.hasLogin){var n=(e&&e.currentTarget||{}).dataset||{},a=n.disabled,r=n.index,i=n.action,o=n.toastMsg,s=this.data.cashList,c=(void 0===s?[]:s)[r]||{},u=c.amount,l=c.coinCount;if(this.lxReportFunc("MC","b_mtnovel_1j7cfx0r_mc",{task_amount:u,toast_title:1===i?"-999":o,type:a?0:1}),2===i&&o)this.onShowToast(o);else{var h={cashAmount:u,exchangeCount:l};this.setData({modalData:h,modalVisible:!0},(function(){t.lxReportFunc("MV","b_mtnovel_s80xh5w7_mv")}))}}else this.onClickLogin()},prevent:function(){},onExchange:function(){var e=this;return r(a.default.mark((function r(){var o,s,c,m;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(!e.exChangeLoading){a.next=2;break}return a.abrupt("return");case 2:if(e.data.hasLogin){a.next=5;break}return e.onShowToast("您需要登录后才能完成提现哦~"),a.abrupt("return");case 5:return e.exChangeLoading=!0,o=100*+e.data.modalData.cashAmount,a.next=9,l();case 9:s=a.sent,c=s.fingerprint,m=t(s,i),e.lxReportFunc("MC","b_mtnovel_s80xh5w7_mc"),d({url:"".concat(x).concat("novel/marketing/withdraw/withdrawCash"),data:{amountInPenny:o,fingerprint:c},useSign:!0,mtSecuritySign:!0,header:n({},m),method:"POST",success:function(t){var n=0,a=-10,r="error";if(t&&t.data){var i=t.data.code;a=i,0===i?(n=1,r="success"):1285===i&&("mt"!==h&&"dp"!==h||(r="bindWxMt"),"yx"===h&&(r="bindWxYx"))}e.setData({modalType:r,endOfExchange:!0},(function(){var t="b_mtnovel_mlpfbh0m_mv",n={};switch(r){case"success":e.triggerEvent("refreshPageData"),e.getCashList(),t="b_mtnovel_mlpfbh0m_mv",n={type:"提现成功弹窗"};break;case"bindWxMt":t="b_mtnovel_la8qfddp_mv";break;case"bindWxYx":t="b_mtnovel_hfs42k5p_mv";break;case"error":default:t="b_mtnovel_mlpfbh0m_mv",n={type:"提现接口失败弹窗"}}e.lxReportFunc("MV",t,n)})),1!==n&&u({content:{res:t},secCategory:"免费小说福利专区提现失败"}),e.withdrawStateReport(n,a)},fail:function(t){e.setData({endOfExchange:!0,modalType:"error"},(function(){e.lxReportFunc("MV","b_mtnovel_mlpfbh0m_mv",{type:"提现接口失败弹窗"})})),u({content:{err:t},secCategory:"免费小说福利专区提现失败"}),e.withdrawStateReport(0,-10)},complete:function(){e.exChangeLoading=!1}},{needCommonParam:!0});case 14:case"end":return a.stop()}}),r)})))()},clickBindWxButton:function(){if(this.lxReportFunc("MC","b_mtnovel_la8qfddp_mc"),"mt"===h||"dp"===h){var e="";"mt"===h&&(e=w?"imeituan://www.meituan.com/web?url=http%3A%2F%2Fmtaccount.fe.test.sankuai.com%2Fuser%2Fsocialbind":"imeituan://www.meituan.com/web?url=https%3A%2F%2Fmtaccount.meituan.com%2Fuser%2Fsocialbind"),"dp"===h&&(e="dianping://web?url=https%3A%2F%2Fm.dianping.com%2Fmlogin%2Fchangebind%3Ftoken%3D*"),f({url:e}),this.clickCloseButton()}},onClickRelogin:function(){var e=this;return r(a.default.mark((function t(){var n,r;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.clickCloseButton(),e.lxReportFunc("MC","b_mtnovel_ky3i2kdy_mc"),t.next=4,v();case 4:(n=t.sent)||(r="yx"===h?"您需要微信登录优选App后才能完成提现哦~":"您需要登录后才能完成提现哦~",e.onShowToast(r)),e.setData({hasLogin:!!n});case 7:case"end":return t.stop()}}),t)})))()},onClickLogin:function(){var e=this;return r(a.default.mark((function t(){var n;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,b();case 2:n=t.sent,e.setData({hasLogin:!!n});case 4:case"end":return t.stop()}}),t)})))()},onClickCloseBindYx:function(){this.lxReportFunc("MC","b_mtnovel_b0yc11do_mc"),this.clickCloseButton()},clickCloseButton:function(){this.setData({modalVisible:!1,endOfExchange:!1,modalType:""})},onShowToast:function(e){e&&(wx.hideLoading(),wx.hideToast(),wx.showToast({title:e,icon:"none",duration:1e3}))},initCashObserver:function(){var e=this;this.disconnectObserver("cashObserver"),this.cashObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({bottom:-10}),this.cashObserver.observe(".cash-mv",(function(t){if(t&&t.intersectionRatio>0){var n=t.dataset.index,a=e.lxCachList[n]||{},r=a.valLab,i=a.hasReport;void 0===i||i||(e.lxReportFunc("MV","b_mtnovel_1j7cfx0r_mv",r),a.hasReport=!0),e.lxCachList.every((function(e){return e.hasReport}))&&e.disconnectObserver("cashObserver")}}))},disconnectObserver:function(e){this[e]&&(this[e].disconnect(),this[e]=null)},withdrawStateReport:function(e,t){c.reportAction("free_novel_welfare_area_withdraw",e,{statusCode:t})},lxReportFunc:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},a=arguments.length>3&&void 0!==arguments[3]&&arguments[3];if(a)this.triggerEvent("lxReportWithCtx",{type:e,bid:t,valLab:n});else{var r=this.data.isTabPage,i=r?"tab页":"独立页";n.org=i,s(_,e,t,"mtnovel",n)}}}}); 
 			}); 	require("pages/welfareArea/components/withdrawArea/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/search/components/before-search/index.js';global.__wxRouteBegin = true; 	define("search/components/before-search/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("../../utils/searchConstant.js"),r=require("../../utils/searchUtils.js"),a=require("../../../utils/util.js"),o=a.sendLxReport,s=a.getFullPagePath,i=a.errorReport,d="undefined"!=typeof mmp,c="".concat("https://web.meituan.com/","novel/recommendSearchBook"),h=require("../../../utils/request.js");Component({properties:{placeholder:{type:String,value:""},inputValue:{type:String,observer:function(t){t||this.getHistoryData()}},searchId:{type:String}},data:{hotwordList:[],searchHistoryList:[],showDeleteModal:!1,labelFoldStatus:e.FOLD_STATUS.hide,showLoading:!1,showNetworkError:!1},attached:function(){this.getRequestData(),this.getHistoryData(),this.firstLoaded=!0},pageLifetimes:{show:function(){this.firstLoaded?this.firstLoaded=!1:this.getHistoryData()}},methods:{getRequestData:function(){var t=this;this.setData({showLoading:!0}),h({url:c,success:function(r){if(r&&r.data&&r.data.data&&r.data.data.bookList){var a=r.data.data.bookList,o=r.data.data||{},s=o.globalId,i=o.queryId;a=a.map((function(t,r){var a=e.SEARCH_EDU_REPORT_TYPE.hotwordList;return{query:t.bookName,index:r,id:t.bookViewId,from:a,globalId:s,queryId:i}})),t.setData({hotwordList:a,showLoading:!1,showNetworkError:!1},(function(){t.reportSearchLabelMV(t.data.hotwordList,e.SEARCH_EDU_REPORT_TYPE.hotwordList)}))}else t.setData({showLoading:!1,showNetworkError:!1})},fail:function(r){t.setData({showLoading:!1,showNetworkError:!0}),i({sec_category:"免费小说-搜索教育页面-获取推荐搜索词接口请求异常",content:r,pageUrl:e.PAGE_PATH.edu})}},{needCommonParam:!0})},getHistoryData:function(){var r,a=this;try{r=wx.getStorageSync(e.STORAGE_KEY)||[]}catch(t){r=[]}var s;s=r.map((function(r,a){var o=e.SEARCH_EDU_REPORT_TYPE.historyList;return t(t({},r),{},{index:a,from:o})})),this.setData({searchHistoryList:s},(function(){a.showMoreHistory(),a.reportSearchLabelMV(a.data.searchHistoryList,e.SEARCH_EDU_REPORT_TYPE.historyList),o({method:"MV",bid:e.LX_SEARCH_CID.searchHistoryDeleteIconMV,cid:e.LX_SEARCH_CID.searchEduPV}),a.searchHistoryList=s}))},onDelHistoryTap:function(){o({method:"MC",bid:e.LX_SEARCH_CID.searchHistoryDeleteIconMC,cid:e.LX_SEARCH_CID.searchEduPV}),this.setData({showDeleteModal:!0},(function(){o({method:"MV",bid:e.LX_SEARCH_CID.searchHistoryDeletePopMV,cid:e.LX_SEARCH_CID.searchEduPV})}))},hideModal:function(){this.setData({showDeleteModal:!1})},clickConfirm:function(){o({method:"MC",bid:e.LX_SEARCH_CID.searchHistoryDeletePopMC,cid:e.LX_SEARCH_CID.searchEduPV}),this.setData({showDeleteModal:!1,searchHistoryList:[],labelFoldStatus:e.FOLD_STATUS.hide}),wx.removeStorage({key:e.STORAGE_KEY}),this.searchHistoryList=[],this.lessHistoryList=[]},onLabelTap:(0,r.throttle)((function(e){var r="";e&&e.currentTarget&&e.currentTarget.dataset&&e.currentTarget.dataset.item&&(r=e.currentTarget.dataset.item.from),this.reportLabelTapMcAndGoTo(t(t({},e.currentTarget.dataset.item),{},{from:r}))}),600),reportSearchLabelMV:function(r,a){var s=this;r.forEach((function(r,i){var d={keyword:r.query,index:i,search_id:s.properties.searchId},c=e.LX_SEARCH_CID.searchHistoryMV;a===e.SEARCH_EDU_REPORT_TYPE.hotwordList&&(c=e.LX_SEARCH_CID.searchHistoryRecMV,d=t(t({},d),{},{global_id:r.globalId||-999,item_id:r.id,query_id:r.queryId})),o({method:"MV",bid:c,valLab:d,cid:e.LX_SEARCH_CID.searchEduPV})}))},reportLabelTapMcAndGoTo:function(a){var o=e.LX_SEARCH_CID.searchHistoryMC;if(a&&a.query){var i=a.query,c=encodeURIComponent(this.properties.placeholder),h={keyword:encodeURIComponent(i),searchId:this.properties.searchId,placeholder:c},n={index:a.index,keyword:i,search_id:this.properties.searchId};a&&a.from===e.SEARCH_EDU_REPORT_TYPE.hotwordList&&(o=e.LX_SEARCH_CID.searchHistoryRecMC,n=t(t({},n),{},{global_id:a.globalId||-999,item_id:a.id,query_id:a.queryId}),a.globalId&&(h=t(t({},h),{},{globalId:a.globalId})),a.queryId&&(h=t(t({},h),{},{queryId:a.queryId}))),this.triggerEvent("clickLabelItem",{bid:o,reportParams:n}),(0,r.setHistorySearchList)({query:i});var l=d?e.PAGE_PATH.result:e.PAGE_PATH.wxSearchResult,u=s(l,h);wx.navigateTo({url:u})}},showMoreHistory:function(){var t=this,r=0,a=0,o=this.createSelectorQuery();o.selectAll(".history-label").boundingClientRect(),o.exec((function(o){if(o&&o[0]&&Array.isArray(o[0])&&(o[0].forEach((function(t,e){t.left<=40&&t.left>0&&3===(a+=1)&&(r=e)})),r>0)){var s=o[0]&&o[0][r-1]&&o[0][r-1].right,i=350-s;"number"==typeof i&&i<=90&&s>0&&(r-=1);var d=t.searchHistoryList.slice(0,r);t.lessHistoryList=d,t.setData({searchHistoryList:d,labelFoldStatus:e.FOLD_STATUS.more})}}))},clickMoreLabel:function(){this.setData({searchHistoryList:this.searchHistoryList,labelFoldStatus:e.FOLD_STATUS.less})},clickLessLabel:function(){this.setData({searchHistoryList:this.lessHistoryList,labelFoldStatus:e.FOLD_STATUS.more})}}}); 
 			}); 	require("search/components/before-search/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/search/components/search-bar/index.js';global.__wxRouteBegin = true; 	define("search/components/search-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../utils/searchConstant.js"),a=require("../../../utils/util.js").sendLxReport,r=require("../../../utils/tabManager.js").novelSwitchTab,i=require("../../utils/searchUtils.js"),s=i.getNavHeight,n=i.setSearchNavStatus,o="undefined"!=typeof mmp;Component({properties:{placeholder:{type:String},inputValue:{type:String},focus:{type:Boolean},pageType:{type:String,value:t.SEARCH_BAR_PAGE_TYPE.searchEdu},searchId:{type:String},globalId:{type:String}},data:{showDelInput:!1,navHeight:64,menuHeight:20,menuTop:44,searchWidth:626,showSearchButtton:!1,isMMP:!1},lifetimes:{attached:function(){this.adapterNavigationBar()},ready:function(){this.properties.pageType===t.SEARCH_BAR_PAGE_TYPE.searchEdu&&(a({method:"MV",bid:t.LX_SEARCH_CID.searchEduSearchBarMV,cid:t.LX_SEARCH_CID.searchEduPV,valLab:{keyword:this.properties.placeholder,search_id:this.properties.searchId}}),this.reportSearchButtonMV(t.SEARCH_CLICK_POS.searchButton)),this.reportSearchButtonMV(t.SEARCH_CLICK_POS.searchIcon)}},pageLifetimes:{show:function(){this.setData({showDelInput:this.data.focus&&!!this.data.inputValue})}},methods:{adapterNavigationBar:function(){var e=this,a=626,r=!1,i=this.properties.pageType===t.SEARCH_BAR_PAGE_TYPE.searchEdu;o?i&&(r=!0,a=554):a=448,s().then((function(t){var i=t||{},s=i.navHeight,n=i.menuHeight,o=i.menuTop;e.setData({navHeight:s,menuHeight:n,menuTop:o,searchWidth:a,showSearchButtton:r})}))},onSearhBarFocus:function(){this.setData({showDelInput:!!this.data.inputValue}),this.triggerEvent("onSearchBarFocused")},onSearhBarInput:function(e){var t=this.data.focus&&!!e.detail.value;this.setData({showDelInput:t}),this.triggerEvent("onKeyInput",{value:e.detail.value})},onSearchBarConfirm:function(e){this.triggerEvent("onSearchBarConfirm",e)},onSearchBarDelete:function(){this.setData({showDelInput:!1}),this.triggerEvent("onDelInputTap")},onNavBackIconTap:function(){var e=getCurrentPages(),a=this.properties.pageType!==t.SEARCH_BAR_PAGE_TYPE.searchEdu,i=o?t.PAGE_PATH.bookStore:t.PAGE_PATH.wxBookStore;e&&1===e.length?r({url:i}):(a&&this.properties.focus&&n(!0),wx.navigateBack()),this.triggerEvent("onNavBackIconTap")},reportSearchButtonMV:function(r){var i,s,n={button_name:r,search_id:this.properties.searchId,keyword:this.properties.placeholder};this.properties.pageType===t.SEARCH_BAR_PAGE_TYPE.searchEdu?(i=t.LX_SEARCH_CID.searchEduSearchIconMV,n=e(e({},n),{},{global_id:this.properties.globalId}),s=t.LX_SEARCH_CID.searchEduPV):(i=t.LX_SEARCH_CID.SEARCH_RESULT_SEARCH_ICON_MV,s=t.LX_SEARCH_CID.searchResultPV),a({method:"MV",bid:i,cid:s,valLab:n})}}}); 
 			}); 	require("search/components/search-bar/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/search/components/searchHistoryDeleteModal/index.js';global.__wxRouteBegin = true; 	define("search/components/searchHistoryDeleteModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({methods:{hideModal:function(){this.triggerEvent("hideModal")},clickConfirm:function(){this.triggerEvent("clickConfirm")}}}); 
 			}); 	require("search/components/searchHistoryDeleteModal/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/search/components/sug-list/index.js';global.__wxRouteBegin = true; 	define("search/components/sug-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../utils/searchConstant.js"),t=require("../../utils/searchUtils.js").setHistorySearchList,r=require("../../../utils/request.js"),s=require("../../../utils/string.js").introContentHandle,a=require("../../../utils/util.js"),o=a.getFullPagePath,i=a.sendLxReport,u="undefined"!=typeof mmp,_=3;Component({properties:{inputValue:{type:String,observer:function(e){this.requestSuggest(e)}},pageType:{type:String,value:e.SEARCH_BAR_PAGE_TYPE.searchEdu},searchId:{type:String},placeholder:{type:String,value:""}},data:{sugWordList:[],showNoData:!1},methods:{requestSuggest:function(e){var t=this;r({url:"".concat("https://web.meituan.com/").concat("novel/search/searchSug"),data:{queryWord:e},method:"GET",success:function(r){if(r&&r.data){var a=r.data,o=a.code,i=a.data;if(0===o&&i){var u=i.queryRst,p=i.resultList;(p&&p.length)>0?(p.forEach((function(t){t.inputValue=e;var r=2===t.resultType;t.richStr='<p class="sug-result-rich-text '.concat(r?"sug-book-author":"sug-book-name",'">').concat(s(t.resultStr),"</p>")})),t.setData({sugWordList:p,showNoData:!1},(function(){t.reportSugMV(e,p)}))):u===_?t.setData({showNoData:!1,sugWordList:[]}):t.showNodataAndReport(e)}else t.showNodataAndReport(e)}else t.showNodataAndReport(e)},fail:function(){t.showNodataAndReport(e)}})},showNodataAndReport:function(e){var t=this;this.setData({showNoData:!0,sugWordList:[]},(function(){t.reportSugNodata(e,"MV")}))},onSugItemTap:function(r){var s,a=r.currentTarget.dataset,i=void 0===a?{}:a,_=i.pos;if(_===e.SUG_ITEM_POS.sug){var p=i.index,h=i.item;s=h.originalStr,this.reportSugMC(h,p)}else _===e.SUG_ITEM_POS.init&&(s=i&&i.keyword,this.reportSugNodata(s,"MC"));var n=u?e.PAGE_PATH.result:e.PAGE_PATH.wxSearchResult,d=encodeURIComponent(this.properties.placeholder),E=o(n,{keyword:encodeURIComponent(s),searchId:this.properties.searchId,placeholder:d});t({query:s}),this.properties.pageType!==e.SEARCH_BAR_PAGE_TYPE.searchEdu?this.triggerEvent("refreshSearchResult",s):wx.navigateTo({url:E})},reportSugMV:function(t,r){var s=this,a=this.properties.pageType===e.SEARCH_BAR_PAGE_TYPE.searchEdu?e.LX_SEARCH_CID.SEARCH_EDU_SUG_MV:e.LX_SEARCH_CID.SEARCH_RESULT_SUG_MV,o=this.properties.pageType===e.SEARCH_BAR_PAGE_TYPE.searchEdu?e.LX_SEARCH_CID.searchEduPV:e.LX_SEARCH_CID.searchResultPV;r.forEach((function(e,r){var u=e.originalStr,_=e.resultType,p={index:r,keyword:t,search_id:s.properties.searchId,title:u,type:_};i({method:"MV",bid:a,cid:o,valLab:p})}))},reportSugMC:function(t,r){var s=this.properties.pageType===e.SEARCH_BAR_PAGE_TYPE.searchEdu?e.LX_SEARCH_CID.SEARCH_EDU_SUG_MC:e.LX_SEARCH_CID.SEARCH_RESULT_SUG_MC,a=this.properties.pageType===e.SEARCH_BAR_PAGE_TYPE.searchEdu?e.LX_SEARCH_CID.searchEduPV:e.LX_SEARCH_CID.searchResultPV,o=t.originalStr,u=t.resultType,_={index:r,keyword:t.inputValue,search_id:this.properties.searchId,title:o,type:u};i({method:"MC",bid:s,cid:a,valLab:_})},reportSugNodata:function(t,r){var s,a=this.properties.pageType===e.SEARCH_BAR_PAGE_TYPE.searchEdu?e.LX_SEARCH_CID.searchEduPV:e.LX_SEARCH_CID.searchResultPV;s=this.properties.pageType===e.SEARCH_BAR_PAGE_TYPE.searchEdu?"MV"===r?e.LX_SEARCH_CID.SEARCH_EDU_SUG_NODATA_MV:e.LX_SEARCH_CID.SEARCH_EDU_SUG_NODATA_MC:"MV"===r?e.LX_SEARCH_CID.SEARCH_RESULT_SUG_NODATA_MV:e.LX_SEARCH_CID.SEARCH_RESULT_SUG_NODATA_MC;var o={keyword:t,search_id:this.properties.searchId};i({method:r,bid:s,cid:a,valLab:o})}}}); 
 			}); 	require("search/components/sug-list/index.js");
 		global.__wxRoute = '__plugin__/wx4550a456696a513a/pages/bookHighScore/index';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/pages/bookHighScore/index.js';	define("pages/bookHighScore/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../@babel/runtime/helpers/interopRequireDefault"),e=require("../../@babel/runtime/helpers/defineProperty"),a=require("../../@babel/runtime/helpers/toConsumableArray"),o=t(require("../../@babel/runtime/regenerator")),i=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../utils/index.js"),s=require("../../utils/util.js"),r=s.imageUrlFormat,l=s.getFullPagePath,c=s.formatHeat,h=s.formatScore,u=require("../../utils/novelPage.js"),d=require("../../utils/tabManager.js").novelSwitchTab,g=require("../../utils/request.js"),b=require("../../utils/navigator.js"),m=b.quickSetNavigator,v=b.getNavigatorHeight,p=require("../../utils/string.js").introContentHandle,f=require("../../utils/audio-manager/instance.js").getAudioManagerIns,D=require("../../utils/audio-manager/constants.js").LISTEN_PAGE_MAP,k=require("../../utils/constants.js").channel,x="https://p0.meituan.net/travelcube/e9e58dd26b6f19aa701d6142479a22ba34899.png",I="https://p0.meituan.net/travelcube/a6a94d8a4671e770555122e797f93a8240773.png",S="c_mtnovel_qxn6h1d1",q=v(),w="undefined"!=typeof mmp;u({data:{isMMP:w,bookList:[],navHeight:w?q.navHeight:0,menuHeight:w?q.menuHeight:0,menuTop:w?q.menuTop:0,hasInited:q.hasInited,topbarOpacity:0,showNoData:!1,noDataTips:{},listenPageInfo:D.store},onLoad:function(t){this.onloadOptions=t;var e=t.novelScene,a=void 0===e?"":e,o=t.interest,i=void 0===o?"":o;this.novelScene=a,this.interest=i;var s=n().lxSDK;this.lxSDK=s,this.adapterNavigationBar(),this.bookItemObserver=null,this.getHighScoreList("reload")},onShow:function(){var t=this;return i(o.default.mark((function e(){var a,i;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a=n(),i=a.lxSDK,t.lxSDK=i,t.lxReport("pv",S),t.initListenAlbum();case 4:case"end":return e.stop()}}),e)})))()},initListenAlbum:function(){if("wx"===k);else{var t=this.data.listenAlbumVisible,e=(f()||{}).isInListenMode;!t&&e&&(this.setData({listenAlbumVisible:!0}),this.enableBeforeUnload&&this.enableBeforeUnload())}},onUnload:function(){this.bookItemObserver&&this.bookItemObserver.disconnect()},mmpNavBack:function(){(getCurrentPages()||[]).length<=1?d({url:"/pages/index/index"}):wx.navigateBack()},retry:function(){this.getHighScoreList("reload")},lxReport:function(t,e){var a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:null,i=arguments.length>4&&void 0!==arguments[4]?arguments[4]:S;if(this.lxSDK){o&&this.lxSDK.setTagWithCtx(this,"mtnovel",o);var n={pageinfo:this.novelScene};switch(t){case"pd":this.lxSDK.pageDisappear();break;case"pv":this.lxSDK.pageView(e,{custom:Object.assign(a,n)},{category:"mtnovel"});break;case"mv":this.lxSDK.moduleView(e,Object.assign(a,n),{category:"mtnovel",cid:i});break;case"mc":this.lxSDK.moduleClick(e,Object.assign(a,n),{category:"mtnovel",cid:i})}}},onReachBottom:function(){this.getHighScoreList()},onPageScroll:function(t){var e=t.scrollTop/50;e<=1?this.setData({topbarOpacity:e}):e>1&&this.data.topbarOpacity<1&&this.setData({topbarOpacity:1})},adapterNavigationBar:function(){m(this)},resetRequest:function(){this.pageIndex=1,this.gettingData=!1,this.noMoreData=!1,this.tempData=[]},getHighScoreList:function(t){var o=this;if("reload"===t&&(this.setData({bookList:this.data.bookList&&this.data.bookList.length?[this.data.bookList[0]]:[]}),this.resetRequest()),!this.gettingData&&!this.noMoreData){this.gettingData=!0;var i={pageSize:20,interest:Number(this.interest),globalId:this.globalId||""};g({url:"".concat("https://web.meituan.com/").concat("/novel/homepage/highScoreRecommend"),data:i},{needCommonParam:!0}).then((function(i){if(i.data&&i.data.data){var n=i.data.data,s=n.bookList,l=n.globalId;if(o.globalId=l||"",Array.isArray(s)&&s.length>0){var u,d=o.tempData.length;s.forEach((function(t,e){t.index=o.totalRecommendBook,o.totalRecommendBook+=1,t.heat=c(t.heat),t.score=h(t.score),t.coverImageUrl=r(t.coverImageUrl,123,176),t.introduction=p(t.introduction),t.status=t.bookStatus,t.index=d+e,t.info="".concat(t.cate3Name?"".concat(t.cate3Name,"·"):"").concat(1===t.status?"连载":"").concat(2===t.status?"暂停中":"").concat(3===t.status?"完结":"")}));var g=s.filter((function(t){return t.bookName&&t.coverImageUrl}));(u=o.tempData).push.apply(u,a(g)),o.setData(e({},"bookList[".concat("reload"===t?0:o.data.bookList.length,"]"),g),(function(){o.pageIndex+=1,o.bookItemMvReport()}))}else o.setNoData("noData")}else o.setNoData("requestError")})).catch((function(){o.setNoData("requestError"),wx.showToast({title:"获取数据异常，请稍后重试",icon:"none"})})).finally((function(){o.tempData.length&&o.data.showNoData&&o.setData({showNoData:!1}),o.gettingData=!1}))}},onBookClick:function(t){var e=t.currentTarget.dataset,a=e.idx,o=e.index;if(this.data.bookList[a]&&this.data.bookList[a][o]){var i=this.data.bookList[a][o],n=this.getBookItemReportParams(i);if(this.lxReport("mc","b_mtnovel_8301bvcy_mc",n),w&&!i.collected){var s=l("/pages/community/bookIntroduction/index",{bookId:i.bookId,novelScene:this.novelScene,globalId:this.globalId});wx.navigateTo({url:s})}else{var r=l(this.data.isMMP?"/pages/reader/index":"plugin://novel/reader",{bookId:i.bookId,novelScene:this.novelScene,globalId:this.globalId});wx.navigateTo({url:r})}}},getBookItemReportParams:function(t){return{global_id:this.globalId,item_id:t.bookId,item_index:t.index,pageinfo:this.novelScene}},bookItemMvReport:function(){var t=this;this.bookItemObserver&&this.bookItemObserver.disconnect(),this.bookItemObserver=this.createIntersectionObserver({observeAll:!0}),this.bookItemObserver.relativeToViewport().observe(".high-score-booklist-item-container",(function(e){var a=e.dataset,o=a.idx,i=a.index,n=t.data.bookList[o][i];if(t.tempData[n.index]&&!t.tempData[n.index].reported){var s=t.getBookItemReportParams(n);t.lxReport("mv","b_mtnovel_8301bvcy_mv",s),t.tempData[n.index].reported=!0}}))},setNoData:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"noData";if(this.tempData.length)"noData"===t&&(this.noMoreData=!0);else switch(t){case"noData":this.setData({showNoData:!0,noDataTips:{title:"暂无高分书籍",subTitle:"",image:x,type:t}});break;case"requestError":this.setData({showNoData:!0,noDataTips:{title:"加载失败",subTitle:"请检查网络设置或稍后重试",image:I,type:t}})}}}); 
 			}); 
	require("pages/bookHighScore/index.js");
 		global.__wxRoute = '__plugin__/wx4550a456696a513a/pages/bookHistory/index';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/pages/bookHistory/index.js';	define("pages/bookHistory/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault");require("../../@babel/runtime/helpers/Arrayincludes");var t=require("../../@babel/runtime/helpers/objectSpread2"),o=require("../../@babel/runtime/helpers/objectWithoutProperties"),a=require("../../@babel/runtime/helpers/defineProperty"),r=require("../../@babel/runtime/helpers/toConsumableArray"),i=e(require("../../@babel/runtime/regenerator")),n=require("../../@babel/runtime/helpers/asyncToGenerator"),s=["fingerprint"],c=require("../../utils/index.js"),l=require("../../utils/util.js"),h=l.imageUrlFormat,d=l.timestampFormat,u=l.errorReport,m=l.getCurrentPageUrl,p=require("../../utils/util.js"),f=p.eventStore,v=p.EVENT_CONSTANTS,b=require("../../utils/constants.js"),g=b.BOOK_HISTORY_METRICS,k=b.channel,x=b.ONLINE_STATUS,D=require("../../utils/novelPage.js"),w=require("../../utils/tabManager.js").novelSwitchTab,y=require("../../utils/request.js"),I=require("../welfareArea/index/utils/util.js").getBaseRiskParams,S=require("../../utils/navigator.js"),_=S.quickSetNavigator,T=S.getNavigatorHeight,R=require("../../utils/audio-manager/instance.js").getAudioManagerIns,O=require("../../utils/audio-manager/constants.js").LISTEN_PAGE_MAP,B=require("../../utils/novelLogin.js").novelLogin,q=require("../../utils/readingRecord.js").clearReadingBook,P="https://web.meituan.com/",E="https://p0.meituan.net/travelcube/e9e58dd26b6f19aa701d6142479a22ba34899.png",L="https://p0.meituan.net/travelcube/a6a94d8a4671e770555122e797f93a8240773.png",N="c_mtnovel_p5uly9lq",M=T(),j="undefined"!=typeof mmp;D({data:{isMMP:j,isEdit:!1,bookList:[],navHeight:j?M.navHeight:0,menuHeight:j?M.menuHeight:0,menuTop:j?M.menuTop:0,hasInited:M.hasInited,selectedBooks:[],topbarOpacity:0,showNoData:!1,noDataTips:{},showOffShelfModal:!1,listenPageInfo:O.history},onLoad:function(e){var t=this;this.onloadOptions=e;var o=e.novelScene,a=void 0===o?"":o;this.novelScene=a,this.bookItemObserver=null,this.deleteBtnReported=!1,this.points=["FMP","book-history-request-data","book-history-set-data"],this.points.forEach((function(e){t[e]={startTime:0,endTime:0,duration:0,hasReport:!1}})),this.performanceObserver=null,this.createPerformanceObserver();var r=c(),i=r.wx,n=r.lxSDK,s=r.globalApp;this.wx=i,this.lxSDK=n,this.globalApp=s,this.adapterNavigationBar(),this.onEventRefreshShelf=this.onEventRefreshShelf.bind(this),f.on(v.eventRefreshShelf,this.onEventRefreshShelf)},mmpNavBack:function(){(getCurrentPages()||[]).length<=1?w({url:"/pages/index/index"}):wx.navigateBack()},resetRequest:function(){this.pageIndex=1,this.gettingData=!1,this.noMoreData=!1,this.tempData=[]},onUnload:function(){f.off(v.eventRefreshShelf,this.onEventRefreshShelf),this.reportMetrics(this.points),this.lxReport("pd"),this.destroyObserver()},lxReport:function(e,t){var o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},a=arguments.length>3&&void 0!==arguments[3]?arguments[3]:null,r=arguments.length>4&&void 0!==arguments[4]?arguments[4]:N;if(this.lxSDK){a&&this.lxSDK.setTagWithCtx(this,"mtnovel",a);var i={pageinfo:this.novelScene};switch(e){case"pd":this.lxSDK.pageDisappear();break;case"pv":this.lxSDK.pageView(t,{custom:Object.assign(o,i)},{category:"mtnovel"});break;case"mv":this.lxSDK.moduleView(t,Object.assign(o,i),{category:"mtnovel",cid:r});break;case"mc":this.lxSDK.moduleClick(t,Object.assign(o,i),{category:"mtnovel",cid:r})}}},onShow:function(){var e=this;return n(i.default.mark((function t(){var o,a,r;return i.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(o=c(),a=o.lxSDK,e.lxSDK=a,e.pageReport(),wx.pageScrollTo({scrollTop:0,duration:0}),e.token){t.next=19;break}if(!k||"yx"!==k){t.next=17;break}return t.next=8,B();case 8:if(!(r=t.sent)){t.next=13;break}e.token=r,t.next=15;break;case 13:return e.mmpNavBack(),t.abrupt("return");case 15:t.next=19;break;case 17:return t.next=19,e.initNovelUserInfo();case 19:e.getHistoryList("reload"),e.hasLoaded=!0;case 22:case"end":return t.stop()}}),t)})))()},onHide:function(){this.reportMetrics(this.points),this.lxReport("pd")},onReachBottom:function(){this.getHistoryList()},pageReport:function(){this.lxReport("pv",N),this.lxReport("mv","b_mtnovel_a4xai26s_mv",{button_name:"编辑"})},goBack:function(){wx.navigateBack()},onPageScroll:function(e){var t=e.scrollTop/50;t<=1?this.setData({topbarOpacity:t}):t>1&&this.data.topbarOpacity<1&&this.setData({topbarOpacity:1})},changeMode:function(e){var t=e.target.dataset.edit;this.lxReport("mc","b_mtnovel_a4xai26s_mc",{button_name:t?"编辑":"删除"}),t?(this.deleteBtnReported||(this.lxReport("mv","b_mtnovel_7mrt1qwp_mv"),this.deleteBtnReported=!0),this.setData({isEdit:t})):this.setData({selectedBooks:[],isEdit:t})},adapterNavigationBar:function(){_(this)},retry:function(){this.getHistoryList("reload")},setNoData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"noData";if(this.tempData.length)"noData"===e&&(this.noMoreData=!0);else switch(e){case"noData":this.setData({showNoData:!0,noDataTips:{title:"暂无浏览历史",subTitle:"",image:E,type:e}});break;case"requestError":this.setData({showNoData:!0,noDataTips:{title:"加载失败",subTitle:"请检查网络设置或稍后重试",image:L,type:e}})}},getHistoryList:function(e){var t=this;if("reload"===e&&(this.setData({bookList:this.data.bookList&&this.data.bookList.length?[this.data.bookList[0]]:[]}),this.resetRequest()),!this.gettingData&&!this.noMoreData){this.gettingData=!0;var o="pageNum=".concat(this.pageIndex,"&pageSize=",20);this.setPointInfo("book-history-request-data","startTime",Date.now()),y({url:"".concat(P).concat("novel/history/list","?").concat(o),header:{token:this.token}}).then((function(o){var i,n=o.data,s=o.statusCode;if(t.setPointInfo("book-history-request-data","endTime",Date.now()),200!==s||!n||0!==n.code)throw u({sec_category:"免费小说-浏览历史页面-浏览历史获取接口请求异常",content:n,pageUrl:m()}),new Error("get history list error");var c=n.data;if(c&&c.length){var l=t.tempData.length;c.forEach((function(e,t){e.readTime=d(e.readTime),e.idx=l+t,e.coverImageUrl=h(e.coverImageUrl,60,80)})),c=t.refreshOneBook(c),(i=t.tempData).push.apply(i,r(c)),t.setPointInfo("book-history-set-data","startTime",Date.now()),t.setData(a({},"bookList[".concat("reload"===e?0:t.data.bookList.length,"]"),c),(function(){t.setPointInfo("book-history-set-data","endTime",Date.now()),t.pageIndex+=1,t.bookItemMvReport(),t.setPointInfo("FMP","endTime",Date.now())}))}else t.setNoData("noData")})).catch((function(){t.setNoData("requestError"),wx.showToast({title:"获取数据异常，请稍后重试",icon:"none"})})).finally((function(){t.tempData.length&&t.data.showNoData&&t.setData({showNoData:!1}),t.gettingData=!1}))}},onEventRefreshShelf:function(e){this.latestReadBookData=e},refreshOneBook:function(e){var t=this.latestReadBookData;if(t&&t.bookId&&e.length)for(var o=0;o<e.length;o+=1)t.bookId===e[o].bookId&&(e[o].readTime=d(t.readTime),e[o].chapterName=t.chapterName);return this.latestReadBookData=void 0,e},selectBook:function(e){var t=e.currentTarget.dataset,o=t.bookid,i=t.idx,n=t.index,s=r(this.data.selectedBooks),c=null,l=s.findIndex((function(e){return e===o}));-1!==l?(s.splice(l,1),c=!1):(s.push(o),c=!0),this.setData(a({selectedBooks:s},"bookList[".concat(i,"][").concat(n,"].checked"),c))},remove:function(){var e=this;this.data.selectedBooks.length&&(this.lxReport("mc","b_mtnovel_7mrt1qwp_mc",{item_ids:this.data.selectedBooks}),this.setData({showModal:!0},(function(){e.lxReport("mv","b_mtnovel_e703yxmw_mv")})))},offShelfModalCancel:function(){this.setData({selectedBooks:[]})},modalCancel:function(){},modalConfirm:function(){var e=this,t=this.data.selectedBooks;this.lxReport("mc","b_mtnovel_e703yxmw_mc",{item_ids:t}),y({url:"".concat(P).concat("novel/history/delete"),method:"POST",header:{token:this.token},data:t}).then((function(o){var a=o.statusCode,r=o.data;if(200!==a||!r||0!==r.code)throw u({sec_category:"免费小说-浏览历史页面-浏览历史删除接口请求异常",content:r,pageUrl:m()}),new Error("delete history error");wx.showToast({title:"删除成功"}),e.setData({bookList:[],isEdit:!1,selectedBooks:[]}),e.resetRequest(),e.getHistoryList(),q(t)})).catch((function(){wx.showToast({title:"删除失败，请稍后再试",icon:"none"})}))},joinBookShelf:function(e){var r=this;return n(i.default.mark((function n(){var c,l,h,d,p,f,v,b,g;return i.default.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(c=e.target.dataset,l=c.id,h=c.index,d=c.idx,l){i.next=3;break}return i.abrupt("return");case 3:return p=r.data.bookList[d][h],f=r.getBookItemReportParams(p),i.next=7,I();case 7:if(i.t0=i.sent,i.t0){i.next=10;break}i.t0={};case 10:v=i.t0,b=v.fingerprint,g=o(v,s),r.lxReport("mc","b_mtnovel_7twnwsrg_mc",f),y({url:"".concat(P).concat("novel/bookshelf"),method:"POST",useSign:!0,mtSecuritySign:!0,header:t({token:r.token},g),data:{bookViewIds:[l],fingerprint:b},success:function(e){var t=e.data;if(200!==e.statusCode||!t||0!==t.code)return u({sec_category:"免费小说-浏览历史页面-加入书架接口请求异常",content:t,pageUrl:m()}),void wx.showToast({title:"加入失败，请稍后再试",icon:"none"});wx.showToast({title:"加入书架成功"}),r.setData(a({},"bookList[".concat(d,"][").concat(h,"].collected"),!0))},fail:function(){wx.showToast({title:"加入失败，请稍后再试",icon:"none"})}},{needCommonParam:!0});case 15:case"end":return i.stop()}}),n)})))()},updateAudioBookStatus:function(e){var t=R()||{},o=t.isInListenMode,a=(t.bookInfo||{}).bookId;o&&Array.isArray(e)&&e.includes(a)&&R().updateShelfStatus({bookId:a,collected:!0})},goBookDetail:function(e){var o=e.currentTarget.dataset,r=o.idx,i=o.index,n=this.data.bookList[r][i],s=this.getBookItemReportParams(n),c=a({},N,t(t({},s),{},{bid:"b_mtnovel_ldf7x1hi_mc"}));this.lxReport("mc","b_mtnovel_ldf7x1hi_mc",s,c),wx.hideToast(),n.status!==x.OFFLINE?wx.navigateTo({url:this.data.isMMP?"/pages/reader/index?bookId=".concat(n.bookId,"&novelScene=").concat(this.novelScene):"plugin://novel/reader?bookId=".concat(n.bookId,"&novelScene=").concat(this.novelScene)}):this.setData({selectedBooks:[n.bookId],showOffShelfModal:!0})},getBookItemReportParams:function(e){return{book_status:e.status!==x.OFFLINE?"未下架":"下架",item_id:e.bookId,item_index:e.idx,status:e.collected?"已加入书架":"未加入书架"}},bookItemMvReport:function(){var e=this;this.bookItemObserver&&this.bookItemObserver.disconnect(),this.bookItemObserver=this.createIntersectionObserver({observeAll:!0}),this.bookItemObserver.relativeToViewport().observe(".history-booklist-item-container",(function(t){var o=t.dataset,a=o.idx,r=o.index,i=o.collected,n=e.data.bookList[a][r];if(e.tempData[n.idx]&&!e.tempData[n.idx].reported){var s=e.getBookItemReportParams(n);e.lxReport("mv","b_mtnovel_ldf7x1hi_mv",s),i||e.data.isEdit||e.lxReport("mv","b_mtnovel_7twnwsrg_mv",s),e.tempData[n.idx].reported=!0}}))},createPerformanceObserver:function(){var e=this;if(wx.getPerformance){var t=wx.getPerformance();this.performanceObserver=t.createObserver((function(t){var o=t.getEntries()[0].startTime;e.setPointInfo("FMP","startTime",o),e.destroyObserver(["performanceObserver"])})),this.performanceObserver.observe({entryTypes:["navigation"]})}},reportMetrics:function(e){var t=this,o=function(e){var o=t[e]||{},a=o.startTime,r=o.endTime,i=o.hasReport;if(a&&r&&!i&&g){t[e].duration=r-a;var n=(t.globalApp||{}).monitor;n&&n.report&&(n.report("custom-pref",{page:g,key:e,value:t[e].duration},!0),t[e].hasReport=!0)}};Array.isArray(e)?e.forEach((function(e){return o(e)})):o(e)},setPointInfo:function(e,t,o){this[e]&&(this[e][t]||(this[e][t]=o))},destroyObserver:function(e){var t=this,o=["performanceObserver","bookItemObserver"];e&&e.length&&(o=e),o.forEach((function(e){t[e]&&t[e].disconnect()}))}}); 
 			}); 
	require("pages/bookHistory/index.js");
 		global.__wxRoute = '__plugin__/wx4550a456696a513a/pages/bookShelf/index';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/pages/bookShelf/index.js';	define("pages/bookShelf/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault"),t=require("../../@babel/runtime/helpers/objectSpread2");require("../../@babel/runtime/helpers/Arrayincludes");var o,a=require("../../@babel/runtime/helpers/toConsumableArray"),n=e(require("../../@babel/runtime/regenerator")),s=require("../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../@babel/runtime/helpers/defineProperty"),r=require("../../utils/index.js"),c=require("../../utils/novelPage.js"),d=require("../../utils/tabManager.js"),u=d.novelSwitchTab,h=d.resetTabStatus,l=require("../../utils/util.js"),b=l.imageUrlFormat,v=l.redirectToLoginPage,f=l.getFullPagePath,p=l.sendLxReport,m=l.errorReport,k=l.getCurrentPageUrl,g=l.eventStore,_=l.EVENT_CONSTANTS,w=l.getCurrentRouteInfo,M=require("../../utils/storage.js"),x=M.getStorage,S=M.setStorage,B=require("../../utils/aside-utils.js").reportComponentClick,D=require("../../utils/novelData.js"),L=require("../../utils/constants.js"),P=L.channel,T=L.BOOK_SHELF_METRICS,I=L.AD_NOVEL_SCENE,R=L.PUSH_SCENE,y=L.ONLINE_STATUS,N=require("../../utils/navigator.js"),O=N.quickSetNavigator,C=N.getNavigatorHeight,q=require("../../utils/request.js"),E=require("../../utils/audio-manager/instance.js").getAudioManagerIns,U=require("../../utils/audio-manager/constants.js").LISTEN_PAGE_MAP,A=require("../../utils/novelLogin.js").novelLogin,V=require("../../utils/scene-task.js"),j=V.checkModalState,z=V.closeSceneTaskTimer,F="https://web.meituan.com/",H=P&&"yx"===P?"/novel/push/grocery/querySubscribe":"/novel/push/app/querySubscribe",G="https://p0.meituan.net/travelcube/be846829e6016f1ef192d879b4e21b9039067.png",K="https://p0.meituan.net/travelcube/a6a94d8a4671e770555122e797f93a8240773.png",J="c_mtnovel_yj0x52a6",Q=1,W=2,X=3,Y=4,Z=(i(o={},0,{text:"推荐",icon:"https://p0.meituan.net/travelcube/4104ac1b329551c0d870c6eb1ad285de3062.png"}),i(o,Q,{text:"连载",icon:"https://p1.meituan.net/travelcube/9af9758b542a42423bc67326486809f53237.png"}),i(o,W,{text:"暂停",icon:"https://p0.meituan.net/travelcube/3a5071b6adbb0b38e93cd8a4ed58f1f21508.png"}),i(o,X,{text:"完结",icon:"https://p0.meituan.net/travelcube/b0516cd46eabcef8259d2be2276005431730.png"}),i(o,Y,{text:"更新",icon:"https://p0.meituan.net/travelcube/2b6243c0d49d82def4a42c5b4466db593737.png"}),o),$=["FMP","book-shelf-request","book-shelf-set-data"],ee="undefined"!=typeof mmp,te=C();c({data:{isMMP:!1,isEdit:!1,navHeight:te.navHeight,menuHeight:te.menuHeight,menuTop:te.menuTop,hasInited:te.hasInited,bookList:[],selectedBooks:[],showNoData:!1,showModal:!1,showOffShelfModal:!1,showTabBar:!0,noDataTips:{},topbarOpacity:0,showNavMenu:!1,listenPageInfo:U.shelf,userLogin:!0,token:"",showUpdatePushModal:!1,showUpdatePushGuide:!1,showUpdatePushReddot:!1,showNavMenuReddot:!1,updatePushOnShowCount:0,channel:P},onLoad:function(){this.pageInit(),this.initLeaveModal()},onShow:function(){var e=this;return s(n.default.mark((function t(){return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.pageInited){t.next=4;break}return t.next=3,e.checkLoginStatusChange();case 3:e.refresh();case 4:e.pageReport();case 6:case"end":return t.stop()}}),t)})))()},onHide:function(){this.reportMetrics($),p({method:"PD"}),this.destroyAllObserver()},onUnload:function(){z()},onPullDownRefresh:function(){wx.stopPullDownRefresh()},onReachBottom:function(){this.data.isEdit||this.getBookList()},onLoginStatusChange:function(){this.setData({userLogin:!!this.token,token:this.token})},pageInit:function(){var e=this;return s(n.default.mark((function t(){var o,a,s,i,c;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if($.forEach((function(t){e[t]={startTime:0,endTime:0,duration:0,hasReport:!1}})),e.createPerformanceObserver(),o=r(),a=o.wx,s=o.lxSDK,i=o.globalApp,e.wx=a,e.lxSDK=s,e.globalApp=i,!P||"yx"!==P){t.next=18;break}return t.next=9,A();case 9:if(!(c=t.sent)){t.next=14;break}e.token=c,t.next=16;break;case 14:return wx.navigateBack(),t.abrupt("return");case 16:t.next=20;break;case 18:return t.next=20,e.initNovelUserInfo();case 20:e.setData({isMMP:ee,userLogin:!!e.token,token:e.token},(function(){e.data.userLogin||p({method:"MV",bid:"b_mtnovel_z6hus2qx_mv",valLab:{},cid:J})})),e.token?e.checkUpdatePush().then((function(t){(t||{}).subscribed?(S("novel-update-push-guide","1"),S("novel-update-push-reddot","1"),S("novel-nav-menu-reddot","1")):e.initPushGuide()})):e.initPushGuide(),e.pageInited=!0,e.resetRequest(),e.adapterNavigationBar(),e.getBookList(),e.onEventRefreshShelf=e.onEventRefreshShelf.bind(e),g.on(_.eventRefreshShelf,e.onEventRefreshShelf);case 28:case"end":return t.stop()}}),t)})))()},initPushGuide:function(){var e=this;x("novel-update-push-guide").then((function(t){e.setData({showUpdatePushGuide:!t}),t||p({method:"MV",bid:"b_mtnovel_9hap1090_mv",valLab:{log_status:!!e.token},cid:J})})).catch(),x("novel-update-push-reddot").then((function(t){e.setData({showUpdatePushReddot:!t})})).catch(),this.setNavMenuReddotVisible()},initLeaveModal:function(){var e=D.from,t=D.novelScene;if(!("jingang"===e||"mine"===e)&&("wx"===P||"dp"===P||"mt"===P&&I.includes(t))){var o=wx.getStorageSync("nav-back-count");o=o?parseInt(o,10):0,this.navBackCount=o,o<3&&(this.shouldShowModal=!0,this.data.isMMP&&this.enableBeforeUnload())}},resetRequest:function(){this.noMoreData=!1,this.gettingData=!1,this.pageIndex=1,this.tempData=[],this.bookItemObserver=null,this.selectBookObserver=null,this.selectBookReported=!1,this.deleteBtnReported=!1},pageReport:function(){p({method:"PV",cid:J}),p({method:"MV",bid:"b_mtnovel_lgiiiobo_mv"}),p({method:"MV",bid:"b_mtnovel_isagb649_mv"}),p({method:"MV",bid:"b_mtnovel_sptt6mj7_mv",valLab:{log_status:!!this.token,type:this.data.showNavMenuReddot?1:0}})},onPageScroll:function(e){var t=(e||{}).scrollTop/50;t<=1?this.setData({topbarOpacity:t}):t>1&&this.data.topbarOpacity<1&&this.setData({topbarOpacity:1})},goBookHistory:function(){p({method:"MC",bid:"b_mtnovel_lgiiiobo_mc",valLab:{},tag:{ctx:this,key:"mtnovel",value:i({},J,{bid:"b_mtnovel_lgiiiobo_mc"})},cid:J}),wx.navigateTo({url:this.data.isMMP?"/pages/bookHistory/index?novelScene=".concat(this.novelScene):"plugin://novel/bookHistory?novelScene=".concat(this.novelScene)})},retry:function(){this.getBookList("reload")},refresh:function(){this.destroyAllObserver(),this.getBookList("reload"),wx.pageScrollTo({scrollTop:0,duration:0})},adapterNavigationBar:function(){O(this)},setNoData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"noData";if(this.tempData.length)"noData"===e&&(this.noMoreData=!0);else switch(e){case"noData":this.noMoreData=!0,this.setData({showNoData:!0,noDataTips:{title:"书架空空的，快把它填满吧",subTitle:"",image:G,type:e}});break;case"requestError":this.setData({showNoData:!0,noDataTips:{title:"加载失败",subTitle:"请检查网络设置或稍后重试",image:K,type:e}})}},getBookList:function(e){var t=this;if("reload"===e&&(this.setData({bookList:this.data.bookList&&this.data.bookList.length?[this.data.bookList[0]]:[]}),this.resetRequest()),!this.gettingData&&!this.noMoreData){this.gettingData=!0;var o="pageNum=".concat(this.pageIndex,"&pageSize=",20);this.setPointInfo("book-shelf-request","startTime",Date.now()),q({method:"GET",url:"".concat(F).concat("/novel/bookshelf/list","?").concat(o)}).then((function(o){var n,s=o.data,r=o.statusCode;if(t.setPointInfo("book-shelf-request","endTime",Date.now()),200!==r||0!==s.code)throw m({sec_category:"免费小说-书架页-书架列表接口请求异常",content:s,pageUrl:k()}),new Error("get bookshelf list error");var c=s.data.bookList;if(c&&c.length){var d=t.tempData.length;c.forEach((function(e,o){e.iconUrl=t.getBookIcon(e.bookStatus),e.subText=t.getBookSubTitle(e),e.coverImageUrl=b(e.coverImageUrl,96,128),e.idx=d+o})),c=t.refreshOneBook(c),(n=t.tempData).push.apply(n,a(c)),t.setPointInfo("book-shelf-set-data","startTime",Date.now()),t.setData(i({},"bookList[".concat("reload"===e?0:t.data.bookList.length,"]"),c),(function(){t.pageIndex+=1,t.bookItemMvReport(),t.setPointInfo("FMP","endTime",Date.now()),t.setPointInfo("book-shelf-set-data","endTime",Date.now())}))}else t.setNoData("noData")})).catch((function(){t.setNoData("requestError"),wx.showToast({title:"获取数据异常，请稍后重试",icon:"none"})})).finally((function(){t.selectBookReported||t.setSelectBookObserver(),t.tempData.length&&t.data.showNoData&&t.setData({showNoData:!1}),t.gettingData=!1}))}},checkUpdatePush:function(){var e=this;return new Promise((function(t,o){q({url:"".concat(F).concat(H),method:"POST",data:{pushScene:R},header:{token:e.token}}).then((function(e){var o=e.data;if(200!==e.statusCode||0!==o.code)throw new Error("post checkUpdatePush error");t(o.data)})).catch((function(){o()}))}))},getBookIcon:function(e){var t=(Z[e]||{}).icon;return void 0===t?"":t},getBookSerialStatus:function(e){var t=(Z[e]||{}).text;return void 0===t?"":t},getBookSubTitle:function(e){var t=e||{},o=t.status,a=t.readStatus,n=t.unRead,s=t.bookStatus,i=t.readChapter,r=t.totalChapter,c=t.readCompleted;return o===y.OFFLINE?"已下架":a?c?s===X?"已读完":"已读至最新章节":n<10&&n>=0?"".concat(n||1,"章未读"):"".concat(i,"章/").concat(r,"章"):"未读过"},changeShowTabBar:function(){this.setData({showTabBar:!this.data.showTabBar})},onUpdatePushBtnClick:function(){var e=this;return s(n.default.mark((function t(){return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:p({method:"MC",bid:"b_mtnovel_7zy4c5zp_mc",valLab:{button_name:"连载更新提醒",log_status:!!e.token,type:e.data.showUpdatePushReddot},cid:J}),e.setData({showNavMenu:!1,showNavMenuReddot:!1,showUpdatePushReddot:!1}),e.data.userLogin?e.setData({showUpdatePushModal:!0}):A({userLoginReport:!0,loginValLab:{event_id:"b_mtnovel_7zy4c5zp_mc",event_info:{}}}).then((function(t){t?e.setData({showUpdatePushModal:!0}):(wx.showToast({title:"登录后才能开启提醒哦~",icon:"none"}),e.setData({showNavMenu:!1},(function(){e.setNavMenuReddotVisible()})))})).catch((function(){wx.showToast({title:"登录后才能开启提醒哦~",icon:"none"}),e.setData({showNavMenu:!1},(function(){e.setNavMenuReddotVisible()}))}));case 3:case"end":return t.stop()}}),t)})))()},setNavMenuReddotVisible:function(){var e=this;x("novel-nav-menu-reddot").then((function(t){e.setData({showNavMenuReddot:!t})})).catch((function(){e.setData({showNavMenuReddot:!1})}))},closeUpdatePushModal:function(){this.setData({showUpdatePushModal:!1})},onPushGuideCloseBtnClick:function(){this.setData({showUpdatePushGuide:!1}),p({method:"MC",bid:"b_mtnovel_qs1b38px_mc",valLab:{log_status:!!this.token},cid:J})},onEditBtnClick:function(e){e&&e.target&&e.target.dataset&&(e.target.dataset.edit=!0),e&&e.currentTarget&&e.currentTarget.dataset&&(e.currentTarget.dataset.edit=!0),this.changeMode(e),p({method:"MC",bid:"b_mtnovel_7zy4c5zp_mc",valLab:{button_name:"编辑书架",log_status:!!this.token,type:0},cid:J})},changeMode:function(e){var t=this;p({method:"MC",bid:"b_mtnovel_isagb649_mc"});var o=(((e||{}).target||{}).dataset||{}).edit;this.changeShowTabBar(),o?this.setData({isEdit:o,showNavMenu:!1},(function(){t.setNavMenuReddotVisible()})):this.setData({selectedBooks:[],isEdit:o})},onNavMoreBtnClick:function(){var e=this;this.setData({showNavMenu:!this.data.showNavMenu,showUpdatePushGuide:!1,showNavMenuReddot:!1},(function(){e.data.showNavMenu||e.setNavMenuReddotVisible(),p({method:"MV",bid:"b_mtnovel_7zy4c5zp_mv",valLab:{button_name:"编辑书架",log_status:!!e.token,type:0}}),p({method:"MV",bid:"b_mtnovel_7zy4c5zp_mv",valLab:{button_name:"连载更新提醒",log_status:!!e.token,type:e.data.showUpdatePushReddot?1:0}})})),p({method:"MC",bid:"b_mtnovel_sptt6mj7_mc",valLab:{log_status:!!this.token,type:this.data.showNavMenuReddot?1:0},cid:J})},selectBook:function(e){var t=((e||{}).currentTarget||{}).dataset||{},o=t.bookid,n=t.idx,s=t.index,r=a(this.data.selectedBooks),c=null,d=r.findIndex((function(e){return e===o}));-1!==d?(r.splice(d,1),c=!1):(r.push(o),c=!0),this.setData(i({selectedBooks:r},"bookList[".concat(n,"][").concat(s,"].checked"),c))},remove:function(){this.data.selectedBooks.length&&this.setData({showModal:!0},(function(){p({method:"MV",bid:"b_mtnovel_frtzxd67_mv"})}))},navBack:function(){var e=this;return s(n.default.mark((function t(){return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,j();case 2:if(!t.sent){t.next=8;break}return t.next=5,e.showSceneTaskModal(!0);case 5:e.directNavBack(),t.next=9;break;case 8:e.shouldShowModal?e.setData({showLeaveModal:!0}):e.directNavBack();case 9:case"end":return t.stop()}}),t)})))()},directNavBack:function(){(this.data.isMMP||h(),(getCurrentPages()||[]).length<=1)?this.data.isMMP?wx.navigateBack():wx.switchTab({url:"/index/pages/mt/mt"}):wx.navigateBack()},offShelfModalCancel:function(){this.setData({selectedBooks:[]})},modalCancel:function(){},modalConfirm:function(){var e=this,t=this.data.selectedBooks;p({method:"MC",bid:"b_mtnovel_frtzxd67_mc",valLab:{item_ids:t}}),q({url:"".concat(F).concat("/novel/bookshelf/delete"),method:"POST",data:t}).then((function(t){var o=t.statusCode,a=t.data;if(200!==o||0!==a.code)throw new Error("delete history error");wx.showToast({title:"删除成功"}),e.setData({bookList:[],isEdit:!1,selectedBooks:[]}),e.changeShowTabBar(),e.resetRequest(),e.getBookList()})).catch((function(){wx.showToast({title:"删除失败，请稍后再试",icon:"none"})}))},updateAudioBookStatus:function(e){var t=E()||{},o=t.isInListenMode,a=(t.bookInfo||{}).bookId;o&&Array.isArray(e)&&e.includes(a)&&E().updateShelfStatus({bookId:a,collected:!1})},goBookDetail:function(e){var o=((e||{}).currentTarget||{}).dataset||{},a=o.idx,n=o.index,s=this.data.bookList[a][n],r={book_serial_status:this.getBookSerialStatus(s.bookStatus),book_status:s.status!==y.OFFLINE?"未下架":"已下架",item_id:s.bookId,item_index:s.idx,read_status:s.subText},c=i({},J,t(t({},r),{},{bid:"b_mtnovel_ztu897hr_mc",pageinfo:this.novelScene}));if(p({method:"MC",bid:"b_mtnovel_ztu897hr_mc",valLab:r,tag:{ctx:this,key:"mtnovel",value:c}}),wx.hideToast(),s.status!==y.OFFLINE){var d=this.data.isMMP?"/pages/reader/index?bookId=".concat(s.bookId,"&novelScene=").concat(this.novelScene):"plugin://novel/reader?bookId=".concat(s.bookId,"&novelScene=").concat(this.novelScene);wx.navigateTo({url:d})}else this.setData({selectedBooks:[s.bookId],showOffShelfModal:!0})},goChooseBooks:function(){var e={type:this.tempData.length?"书架不为空":"书架为空"};p({method:"MC",bid:"b_mtnovel_xuqjh55r_mc",valLab:e}),u({url:ee?"/pages/index/index?novelScene=".concat(this.novelScene,"&from=").concat(this.from):"plugin://novel/index?novelScene=".concat(this.novelScene,"&from=").concat(this.from)})},destroyAllObserver:function(){this.bookItemObserver&&this.bookItemObserver.disconnect(),this.selectBookObserver&&this.selectBookObserver.disconnect(),this.performanceObserver&&this.performanceObserver.disconnect()},setSelectBookObserver:function(){var e=this;this.selectBookObserver&&this.selectBookObserver.disconnect(),this.selectBookObserver=this.createIntersectionObserver({observeAll:!0}),this.selectBookObserver.relativeToViewport().observe(".bookshelf-choose-book-container",(function(){if(!e.selectBookReported){var t={type:e.tempData.length?"书架不为空":"书架为空"};p({method:"MV",bid:"b_mtnovel_xuqjh55r_mv",valLab:t}),e.selectBookReported=!0,e.selectBookObserver&&e.selectBookObserver.disconnect()}}))},bookItemMvReport:function(){var e=this;this.bookItemObserver&&this.bookItemObserver.disconnect(),this.bookItemObserver=this.createIntersectionObserver({observeAll:!0}),this.bookItemObserver.relativeToViewport().observe(".bookshelf-item-container",(function(t){var o=(t||{}).dataset||{},a=o.idx,n=o.index,s=e.data.bookList&&e.data.bookList[a]&&e.data.bookList[a][n];if(e.tempData[s.idx]&&!e.tempData[s.idx].reported){var i={book_serial_status:e.getBookSerialStatus(s.bookStatus),book_status:s.status!==y.OFFLINE?"未下架":"下架",item_id:s.bookId,item_index:s.idx,read_status:s.subText};p({method:"MV",bid:"b_mtnovel_ztu897hr_mv",valLab:i}),e.tempData[s.idx].reported=!0}}))},onEventRefreshShelf:function(e){this.latestReadBookData=e},refreshOneBook:function(e){var t=this.latestReadBookData;if(!t)return e;if(t&&t.bookId&&e.length)for(var o=0;o<e.length;o+=1)if(t.bookId===e[o].bookId){e[o].readChapter=t.chapterIndex+1;var a=e[o].totalChapter,n=e[o].readChapter;e[o].unRead=a-n,e[o].readStatus=!0,t.readChapterEnd&&n===a?e[o].readCompleted=!0:e[o].readCompleted=!1,e[o].subText=this.getBookSubTitle(e[o])}return this.latestReadBookData=void 0,e},onBeforeUnload:function(e){(g.off(_.eventRefreshShelf,this.onEventRefreshShelf),this.data.isMMP)&&(this.closeAudioPlayer()||(this.slideBack=!0,this.slideBackParams=e,this.navBack()))},onHideLeaveModal:function(){this.slideBack=!1,this.setData({showLeaveModal:!1})},onClickModalBackBtn:function(){(wx.setStorage({key:"nav-back-count",data:this.navBackCount+1}),this.slideBack)?this.slideBackParams.continue():this.directNavBack()},createPerformanceObserver:function(){var e=this;if(wx.getPerformance){var t=wx.getPerformance();this.performanceObserver=t.createObserver((function(t){var o=t.getEntries()[0].startTime;e.setPointInfo("FMP","startTime",o),e.performanceObserver&&e.performanceObserver.disconnect()})),this.performanceObserver.observe({entryTypes:["render","script","navigation"]})}},reportMetrics:function(e){var t=this;Array.isArray(e)&&e.forEach((function(e){return function(e){var o=t[e]||{},a=o.startTime,n=o.endTime,s=o.hasReport;if(a&&n&&!s&&T){t[e].duration=n-a;var i=(t.globalApp||{}).monitor;i&&i.report&&(i.report("custom-pref",{page:T,key:e,value:t[e].duration},!0),t[e].hasReport=!0)}}(e)}))},setPointInfo:function(e,t,o){this[e]&&(this[e][t]||(this[e][t]=o))},onclickLoginButton:function(){p({method:"MC",bid:"b_mtnovel_z6hus2qx_mc",valLab:{},tag:{ctx:this,key:"mtnovel",value:i({},J,{bid:"b_mtnovel_z6hus2qx_mc"})},cid:J}),this.bookshelfLogin({event_id:"b_mtnovel_z6hus2qx_mc",event_info:{}})},bookshelfLogin:function(e){return s(n.default.mark((function t(){var o,a,s;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,A({userLoginReport:!0,loginValLab:e});case 2:t.sent||ee||(o=w(),a=o.options,(s=void 0===a?{}:a).fromLoginPage="true",v({pagePath:f("plugin://novel/bookShelf",s)}));case 4:case"end":return t.stop()}}),t)})))()},reportAsideMC:function(e){B.call(this,e)}}); 
 			}); 
	require("pages/bookShelf/index.js");
 		global.__wxRoute = '__plugin__/wx4550a456696a513a/pages/changeTaste/index';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/pages/changeTaste/index.js';	define("pages/changeTaste/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault"),t=require("../../@babel/runtime/helpers/objectWithoutProperties"),a=require("../../@babel/runtime/helpers/objectSpread2"),r=require("../../@babel/runtime/helpers/defineProperty"),n=e(require("../../@babel/runtime/regenerator")),i=require("../../@babel/runtime/helpers/asyncToGenerator"),o=["fingerprint"],s=require("../../utils/index.js"),c=require("../../utils/util.js"),u=c.getFullPagePath,l=c.eventStore,h=c.EVENT_CONSTANTS,d=require("../../utils/constants.js"),v=d.CHANGE_TASTE_METRICS,f=d.channel,g=require("../../utils/novelPage.js"),m=require("../../utils/request.js"),p=require("../welfareArea/index/utils/util.js").getBaseRiskParams,b=(require("../../utils/audio-manager/instance.js").getAudioManagerIns,require("../../utils/audio-manager/constants.js").LISTEN_PAGE_MAP),T=require("../../utils/novelLogin.js").novelLogin,w="https://web.meituan.com/",S="".concat(w,"novel/cate/get"),x="".concat(w,"novel/cate"),P="c_mtnovel_yetbqmwg";g({data:{tasteData:[],chooseItemNum:0,gap40:20,isError:!1,headBgColor:"transparent",listenPageInfo:b.changeTaste},onLoad:function(e){var t=this;return i(n.default.mark((function a(){var r,i;return n.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(r=e.novelScene,wx.hideShareMenu(),t.adapterNavigationBar(),r&&(t.novelScene=r),t.points=["FMP"],t.points.forEach((function(e){t[e]={startTime:0,endTime:0,duration:0,hasReport:!1}})),t.performanceObserver=null,t.createPerformanceObserver(),!f||"yx"!==f){a.next=20;break}return a.next=11,T();case 11:if(!(i=a.sent)){a.next=16;break}t.token=i,a.next=18;break;case 16:return wx.navigateBack(),a.abrupt("return");case 18:a.next=22;break;case 20:return a.next=22,t.initNovelUserInfo();case 22:return t.sendReport("PV"),a.next=25,t.init();case 25:case"end":return a.stop()}}),a)})))()},onShow:function(){},init:function(){var e=this;return i(n.default.mark((function t(){var a;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getTasteData().catch((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=t.code,r=t.msg;e.setData({isError:!0}),e.errorReport({sec_category:"免费小说-精细口味页-get接口异常",content:"code:".concat(a,", msg:").concat(r)})}));case 2:a=t.sent,e.setPointInfo("FMP","endTime",Date.now()),a&&(e.didShownIdSet=new Set,e.initPageObserver(),e.sendReport("MV","b_mtnovel_jwid6uan_mv"),e.sendReport("MV","b_mtnovel_eb4uqdba_mv"));case 5:case"end":return t.stop()}}),t)})))()},getCurrentPageUrl:function(){var e=getCurrentPages(),t=(e[e.length-1]||{}).options,a=void 0===t?{}:t,r=this.isMMP?"pages/changeTaste/index":"plugin://novel/changeTaste";return u(r,a)},getTasteData:function(){var e=this;return new Promise((function(t,a){m({url:S,success:function(r){var n=r&&r.data||{},i=n.code,o=n.data;if(0===i){var s=o||{},c=s.maleChannel,u=void 0===c?[]:c,l=s.femaleChannel,h=void 0===l?[]:l,d=s.publication,v=[{cateTitle:"男生书籍",cateEnTitle:"maleChannel",subCate:u},{cateTitle:"女生书籍",cateEnTitle:"femaleChannel",subCate:h},{cateTitle:"出版物",cateEnTitle:"publication",subCate:void 0===d?[]:d}];e.setData({tasteData:v,isError:!1}),e.initTasteMap(v),t(v)}else a({msg:"code 不等于0",code:i})},fail:function(){a({msg:"request fail",code:-999})}},{needCommonParam:!0})}))},initTasteMap:function(e){var t=this;this.chooseTasteSet=new Set,e.forEach((function(e){var a=(e||{}).subCate;(void 0===a?[]:a).forEach((function(e){var a=e||{},r=a.id;1===a.tag&&t.chooseTasteSet.add(r)}))})),this.setData({chooseItemNum:this.chooseTasteSet.size})},initPageObserver:function(){var e=this;this.pageObserver&&this.pageObserver.disconnect(),this.pageObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({bottom:"undefined"!==this.data.gap150?-this.data.gap150:-70}),this.pageObserver.observe(".taste-subCate-item",(function(t){var a=t||{},r=a.intersectionRatio,n=a.dataset||{},i=n.id,o=n.itemName,s=n.cateTitle,c=n.status;r>0&&!e.didShownIdSet.has(i)&&(e.didShownIdSet.add(i),e.sendReport("MV","b_mtnovel_bcxvlcw5_mv",{button_name:o,status:{0:"未选中",1:"选中"}["".concat(c)],title:s}))}))},adapterNavigationBar:function(){var e=this,t=s().globalApp;t.getSysInfo((function(a){var r=t&&t.getMenuRect(a),n=a.statusBarHeight,i=void 0===n?0:n,o=a.windowWidth,s=a.windowHeight;e.setData({navHeight:2*(r.top-i)+r.height+i,menuHeight:r.height,menuTop:r.top,windowWidth:o,windowHeight:s,gap40:parseInt(40*o/750,10),gap150:parseInt(150*o/750,10)})}))},tapSubItem:function(e){var t,a,n=(e.currentTarget||{}).dataset,i=n.id,o=n.subIndex,s=n.itemName,c=this.data.tasteData[o]||{},u=c.cateTitle,l=void 0===u?"":u,h=c.cateEnTitle,d=c.subCate,v=(void 0===d?[]:d).map((function(e){var t=e.id,r=e.tag,n=e.name;return i===t?{id:t,tag:a=1===r?0:1,name:n}:{id:t,tag:r,name:n}}));1===a&&this.chooseTasteSet.size>=10?wx.showToast({title:"最多选择10个喜欢的分类哟",icon:"none"}):(1===a?this.chooseTasteSet.add(i):this.chooseTasteSet.delete(i),this.setData((r(t={},"tasteData[".concat(o,"]"),{cateTitle:l,cateEnTitle:h,subCate:v}),r(t,"chooseItemNum",this.chooseTasteSet.size),t)),this.sendReport("MC","b_mtnovel_bcxvlcw5_mc",{button_name:s,title:l}))},clearAllChoose:function(){var e=this.data.tasteData.map((function(e){var t=e.subCate,r=(void 0===t?[]:t).map((function(e){return a(a({},e),{},{tag:0})}));return a(a({},e),{},{subCate:r})}));this.chooseTasteSet.clear(),this.setData({tasteData:e,chooseItemNum:0}),this.sendReport("MC","b_mtnovel_jwid6uan_mc")},confirmChoose:function(){var e=this;return i(n.default.mark((function r(){var i,s,c,u;return n.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(!e.confirmLock){r.next=2;break}return r.abrupt("return");case 2:return e.confirmLock=!0,r.next=5,p();case 5:if(r.t0=r.sent,r.t0){r.next=8;break}r.t0={};case 8:i=r.t0,s=i.fingerprint,c=t(i,o),u={cate:e.getParamData(e.data.tasteData),fingerprint:s},m({url:x,data:u,method:"POST",useSign:!0,mtSecuritySign:!0,header:a({},c),success:function(t){e.confirmLock=!1;var a=(t&&t.data||{}).code;0===a?(wx.showToast({title:"保存成功",icon:"none"}),setTimeout((function(){l.emit(h.eventRefreshStore),e.navBack()}),1e3)):(wx.showToast({title:"保存失败，请稍后再试",icon:"none"}),e.errorReport({sec_category:"免费小说-精细口味页-update接口异常",content:"code:".concat(a,", msg: code 不等于0")}))},fail:function(){e.confirmLock=!1,wx.showToast({title:"保存失败，请稍后再试",icon:"none"}),e.errorReport({sec_category:"免费小说-精细口味页-update接口异常",content:"code:-999, msg: request fail"})}},{needCommonParam:!0}),e.sendReport("MC","b_mtnovel_eb4uqdba_mc");case 14:case"end":return r.stop()}}),r)})))()},getParamData:function(e){var t={};return Array.isArray(e)&&e.forEach((function(e){var a=e||{},r=a.cateEnTitle,n=a.subCate.filter((function(e){var t=e||{},a=t.id,r=t.tag;return a&&1===r})).map((function(e){return e.id}));t[r]=n})),t},navBack:function(){wx.navigateBack()},sendReport:function(e,t){var a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};if(!this.lxSDK){var r=s(),n=r.lxSDK;this.lxSDK=n}if(this.lxSDK){var i={pageinfo:this.novelScene};switch(e){case"PV":var o={custom:{pageinfo:this.novelScene||""}};this.lxSDK.pageView(P,o,{category:"mtnovel"});break;case"MC":this.lxSDK.moduleClick(t,Object.assign(a,i),{cid:P,category:"mtnovel"});break;case"MV":this.lxSDK.moduleView(t,Object.assign(a,i),{cid:P,category:"mtnovel"});break;case"PD":this.lxSDK.pageDisappear()}}},onUnload:function(){this.sendReport("PD"),this.reportMetrics(this.points),this.destroyObserver(["pageObserver"])},onPageScroll:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.scrollTop,a=this.data.headBgColor;t>=20&&"transparent"===a?this.setData({headBgColor:"white"}):t<=10&&"white"===a&&this.setData({headBgColor:"transparent"})},errorReport:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.sec_category,a=e.content,r=s(),n=r.owl;n&&n.error&&n.error.pushError&&n.error.pushError({sec_category:t,content:a,category:"jsError",level:"info",pageUrl:this.getCurrentPageUrl()},!0)},createPerformanceObserver:function(){var e=this;if(wx.getPerformance){var t=wx.getPerformance();this.performanceObserver=t.createObserver((function(t){var a=t.getEntries()[0].startTime;e.setPointInfo("FMP","startTime",a),e.destroyObserver(["performanceObserver"])})),this.performanceObserver.observe({entryTypes:["navigation"]})}},reportMetrics:function(e){var t=this,a=s().globalApp,r=function(e){var r=t[e]||{},n=r.startTime,i=r.endTime,o=r.hasReport;if(n&&i&&!o&&v){t[e].duration=i-n;var s=(a||{}).monitor;s&&s.report&&(s.report("custom-pref",{page:v,key:e,value:t[e].duration},!0),t[e].hasReport=!0)}};Array.isArray(e)?e.forEach((function(e){return r(e)})):r(e)},setPointInfo:function(e,t,a){this[e]&&(this[e][t]||(this[e][t]=a))},destroyObserver:function(e){var t=this,a=["performanceObserver","pageObserver"];e&&e.length&&(a=e),a.forEach((function(e){t[e]&&t[e].disconnect()}))}}); 
 			}); 
	require("pages/changeTaste/index.js");
 		global.__wxRoute = '__plugin__/wx4550a456696a513a/pages/index/index';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/pages/index/index.js';	define("pages/index/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault");require("../../@babel/runtime/helpers/Arrayincludes");var t=require("../../@babel/runtime/helpers/defineProperty"),o=require("../../@babel/runtime/helpers/objectSpread2"),a=e(require("../../@babel/runtime/regenerator")),n=require("../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../utils/index.js"),r=require("../../utils/novelPage.js"),s=require("../../utils/request.js"),c=require("../../utils/util.js"),d=c.imageUrlFormat,l=c.formatHeat,u=c.formatScore,h=c.getFullPagePath,m=c.eventStore,g=c.EVENT_CONSTANTS,v=c.reportCustomPoint,f=c.sendLxReport,p=c.errorReport,b=c.getCurrentPageUrl,k=require("../../utils/aside-utils.js").reportComponentClick,B=require("../../utils/constants.js"),T=B.BOOK_STORE_METRICS,S=B.SHARE_LCH,P=B.channel,R=B.RAPTOR_CUSTOM_POINT,x=B.USER_CATEGORY,w=require("../../utils/navigator.js").quickSetNavigator,I=require("../../utils/tabManager.js").resetTabStatus,D=require("../../utils/string.js").introContentHandle,M="https://p0.meituan.net/travelcube/c97c6c0de381b5a08f18cc2541a1096180934.png",L="c_mtnovel_ht799rn0",U="https://web.meituan.com/",C="".concat(U,"novel/user/userCategory"),_=["0108","0207","0303"];r({data:{recommendRequestError:!0,isMMP:!1,currentPage:"",showTabBar:!0,navHeight:0,menuHeight:0,menuTop:0,windowHeight:750,changeTasteBtnUrl:"https://p0.meituan.net/travelcube/33d64fa3da24972b1caae7e44d498761194.png",nodataImageUrl:"https://p0.meituan.net/travelcube/a6a94d8a4671e770555122e797f93a8240773.png",listHeight:2060,userInfo:{interest:0,ageInterval:0},recommendBookList:[],currentRecommendPage:0,selectTasteAttach:!1,fmpStartTimeForTaste:null,showLeaveModal:!1,recommendBookRequestFail:!1,showWelfareAside:!1,tabRefreshTag:0,rankBookRefreshTag:0,showReadingBanner:!1,bannerInfo:{},highScoreBookList:[],highScoreBookRequestFail:!1,isHighScoreCardShow:!1,isAboveMustAudio:!1},allRecommendBookList:[],totalRecommendBook:0,listHeightUpdated:!1,onLoad:function(){var e=this;return n(a.default.mark((function t(){var o,n,r,s,c,d,l,u,h;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=e.novelScene,e.setData({novelScene:o}),"undefined"!=typeof mmp&&e.setData({isMMP:!0}),e.points=["FMP","init-info-request","rank-book-request","rank-book-set-data","before-onload","get-token"],e.points.forEach((function(t){e[t]={startTime:0,endTime:0,duration:0,hasReport:!1}})),n=i(),r=n.NovelPerf,s=n.PERF_MAP,e.perfController=new r({pointNameArr:[s.routeEnvInit,s.routePageFmp,s.launchAdPageFmp,s.launchCrossPageFmp]}),e.initPage="bookstore",e.currentSelectedTab=0,e.currentTabTitle="推荐",e.createPerformanceObserver(),e.setPointInfo("before-onload","endTime",Date.now()),v(R.INDEX_LOAD,{novelScene:o}),c=i(),d=c.wx,l=c.lxSDK,u=c.globalApp,e.wx=d,e.globalApp=u,e.lxSDK=l,e.setPointInfo("get-token","startTime",Date.now()),t.next=20,e.initNovelUserInfo();case 20:e.setPointInfo("get-token","endTime",Date.now()),e.adapterNavigationBar(),m.on(g.eventRefreshStore,e.updateBookListener),e.getNovelUserInfo(),e.requestUserCategory().then((function(t){(t.categories||[]).some((function(e){return e.type===x.WELFATE_USER}))&&e.setData({showWelfareAside:!0})})).catch((function(){})),e.initBookStorePage(!0),"jingang"===e.from||"mine"===e.from||"yx"===P||(h=(h=wx.getStorageSync("nav-back-count"))?parseInt(h,10):0,e.navBackCount=h,h<3&&(e.shouldShowModal=!0,e.data.isMMP&&e.enableBeforeUnload()));case 28:case"end":return t.stop()}}),t)})))()},updateBookListener:function(){this.updateBookList(this.currentSelectedTab)},onShow:function(){var e=this;return n(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return"bookstore"===e.data.currentPage&&e.lxUploadBookStore(),"booktaste"===e.data.currentPage&&e.lxUploadBookTaste(),t.next=4,e.checkLoginStatusChange();case 4:e.initRecommendBookObserver(),e.initPageObserver();case 6:case"end":return t.stop()}}),t)})))()},onHide:function(){this.reportMetrics(this.points),this.clearBanner(),this.clearBookStoreObserver(),this.lxUpload({method:"PD"})},onUnload:function(){this.reportMetrics(this.points),this.clearBanner(),this.lxUpload({method:"PD"}),m.off(g.eventRefreshStore,this.updateBookListener)},onBeforeUnload:function(e){this.data.isMMP&&(this.slideBack=!0,this.slideBackParams=e,this.trigerNavBack())},onShareAppMessage:function(){return this.lxSDK.moduleView("b_group_r5f6pnss_mv",{cid:this.getCid(),trace:-999,pageinfo:this.novelScene},{cid:"c_group_ctwekdqv",category:"group"}),this.data.isMMP?{type:1,appId:"gh_870576f3c6f9",title:"你的好友邀请你一起阅读海量免费小说，全部免费",path:"plugin://novel/index?lch=".concat(S,"&novelScene=0208"),imageUrl:M}:{title:"你的好友邀请你一起阅读海量免费小说，全部免费",path:"plugin://novel/index?lch=".concat(S,"&novelScene=0208"),imageUrl:M}},onReachBottom:function(){this.data.recommendBookList.length>0&&this.getRecommendBook({interest:this.currentSelectedTab,isLoadMore:!0})},onPullDownRefresh:function(){"bookstore"===this.data.currentPage&&this.updateBookList(this.currentSelectedTab),wx.stopPullDownRefresh()},onLoginStatusChange:function(){"bookstore"===this.data.currentPage&&(wx.pageScrollTo({scrollTop:0,duration:0}),this.updateBookList(this.currentSelectedTab))},getCid:function(){switch(this.data.currentPage){case"bookstore":return L;case"booktaste":return"c_mtnovel_m7z2qzv1";default:return""}},lxUploadBookStore:function(){this.lxUpload({method:"PV"}),this.lxUpload({method:"MV",bid:"b_mtnovel_y10hzmge_mv",valLab:{type:this.currentTabTitle}})},lxUploadBookTaste:function(){this.lxUpload({method:"PV"})},triggerLxUpload:function(e){var t=(e||{}).detail;this.lxUpload(t)},lxUpload:function(e){if(this.lxSDK){var t=e.method,o=e.bid,a=e.valLab,n=e.tag,i=e.cid,r={pageinfo:this.novelScene||""};switch(t){case"PV":var s=i||this.getCid(),c={};s===L&&(c={custom:{title:this.currentTabTitle,pageinfo:r.pageinfo}}),this.lxSDK.pageView(s,c,{category:"mtnovel"});break;case"MC":n&&this.lxSDK.setTagWithCtx(n.ctx,n.key,n.value),this.lxSDK.moduleClick(o,Object.assign(a,r),{cid:i||this.getCid(),category:"mtnovel"});break;case"MV":this.lxSDK.moduleView(o,Object.assign(a,r),{cid:i||this.getCid(),category:"mtnovel"});break;case"PD":this.lxSDK.pageDisappear(a)}}},onHideLeaveModal:function(){this.slideBack=!1,this.setData({showLeaveModal:!1})},trigerNavBack:function(){this.shouldShowModal?this.setData({showLeaveModal:!0}):this.directNavBack()},directNavBack:function(){this.data.isMMP||I(),(getCurrentPages()||[]).length<=1?this.data.isMMP?wx.navigateBack():wx.switchTab({url:"/index/pages/mt/mt"}):wx.navigateBack()},onClickModalBackBtn:function(){wx.setStorage({key:"nav-back-count",data:this.navBackCount+1}),this.slideBack?this.slideBackParams.continue():this.directNavBack()},jumpToReader:function(e){var t=e.bookId,o=h(this.data.isMMP?"/pages/reader/index":"plugin://novel/reader",{bookId:t,novelScene:this.novelScene,globalId:this.globalId});wx.navigateTo({url:o})},jumpToReaderInComp:function(e){var t=((e||{}).detail||{}).bookId;this.jumpToReader({bookId:t})},goBookHighScore:function(){var e=h(this.data.isMMP?"/pages/bookHighScore/index":"plugin://novel/bookHighScore",{novelScene:this.novelScene,interest:this.currentSelectedTab});wx.navigateTo({url:e})},onClickRecommendBook:function(e){this.jumpToReader({bookId:e.currentTarget.dataset.bookId});var a="b_mtnovel_j8w82e4u_mc",n={item_id:e.currentTarget.dataset.bookId,item_index:e.currentTarget.dataset.index,type:this.currentTabTitle,global_id:this.globalId||-999};f({method:"MC",bid:a,valLab:n,tag:{ctx:this,key:"mtnovel",value:t({},L,o({bid:a},n))},cid:L})},onHideTaste:function(e){var t=this;return n(a.default.mark((function o(){return a.default.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:t.lxUpload({method:"PD"}),e.detail.shouldUpdate?(t.refreshTab(),t.initBookStorePage()):(0===t.data.recommendBookList.length&&(t.refreshTab(),t.initBookStorePage()),t.setData({currentPage:"bookstore"},(function(){t.lxUploadBookStore()})));case 2:case"end":return o.stop()}}),o)})))()},onClickChangeTasteBtn:function(){this.lxUpload({method:"MC",bid:"b_mtnovel_y10hzmge_mc",valLab:{type:this.currentTabTitle}}),this.lxUpload({method:"PD"});var e=this.data.isMMP?"/pages/changeTaste/index?novelScene=".concat(this.novelScene):"plugin://novel/changeTaste?novelScene=".concat(this.novelScene);wx.navigateTo({url:e})},triggerTabChange:function(e){var t=(e||{}).detail||{},o=t.tabKey,a=t.tabTitle;this.currentSelectedTab=o,this.currentTabTitle=a,this.refreshHighScoreBook(o),this.refreshRecommendBookList(o)},onTapRecommendBookRetry:function(){this.getRecommendBook({interest:this.currentSelectedTab})},getNovelUserInfo:function(){var e=this;return this.setPointInfo("init-info-request","startTime",Date.now()),new Promise((function(t){s({url:"".concat(U,"novel/portrait/get"),data:{},header:{"content-type":"application/json",token:e.token},success:function(o){var a,n;e.setPointInfo("init-info-request","endTime",Date.now()),null!=o&&null!==(a=o.data)&&void 0!==a&&a.data?e.novelUserInfo=o.data.data:3===(null==o||null===(n=o.data)||void 0===n?void 0:n.code)||p({sec_category:"免费小说-书城页面-用户画像接口请求异常",content:null==o?void 0:o.data,pageUrl:b()}),t()},fail:function(){e.setPointInfo("init-info-request","endTime",Date.now()),t()}})}))},getInitalPage:function(){var e=this,t=this.novelUserInfo||{},o=t.interest,a=t.ageInterval;if(o&&a)this.initBookStorePage(!0);else{var n=_.findIndex((function(t){return e.novelScene===t}))>=0;"wx"===P||n?this.initBookStorePage(!0):this.initBookTastePage()}},initBookTastePage:function(){var e,t=this;this.initPage="booktaste",this.setData({fmpStartTimeForTaste:null===(e=this.FMP)||void 0===e?void 0:e.startTime}),this.data.selectTasteAttach||this.setData({selectTasteAttach:!0}),this.setData({currentPage:"booktaste"},(function(){t.lxUploadBookTaste()}))},initBookStorePage:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0];this.setData({currentPage:"bookstore"},(function(){t&&e.getReadingBannerData(),e.lxUploadBookStore()}))},getRecommendBook:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=t.interest,a=t.isLoadMore,n=void 0!==a&&a,i={pageSize:20,interest:o,recommendScene:3};n&&(i.globalId=this.globalId),s({url:"".concat(U,"novel/homepage/guesslike"),data:i,success:function(t){t.data&&t.data.data&&t.data.data.globalId&&(e.globalId=t.data.data.globalId);var o=[];if(!(t.data&&t.data.data&&Array.isArray(t.data.data.bookList)&&t.data.data.bookList.length>0))return p({sec_category:"免费小说-书城页面-猜喜列表接口请求异常",content:t,pageUrl:b()}),void e.setData({recommendBookRequestFail:!0});(o=t.data.data.bookList).forEach((function(t){t.index=e.totalRecommendBook,e.totalRecommendBook+=1,t.heat=l(t.heat),t.score=u(t.score),t.coverImageUrl=d(t.coverImageUrl,66,88),t.introduction=D(t.introduction)}));var a=e.data.recommendBookList;a.push(o),e.allRecommendBookList.push(o);var n=e.data.currentRecommendPage+1;e.setData({currentRecommendPage:n,recommendBookList:a,recommendBookRequestFail:!1}),e.initPageObserver(),e.initRecommendBookObserver()},fail:function(){e.setData({recommendBookRequestFail:!0})}},{needCommonParam:!0})},requestUserCategory:function(){var e=this;return new Promise((function(t,o){s({url:C,data:{},header:{token:e.token,uuid:e.uuid},success:function(e){var a=e&&e.data||{},n=a.code,i=a.data;0===n&&i?t(i):o({})},fail:function(){o({})}},{needCommonParam:!0})}))},getHighScoreBook:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=t.interest,a={interest:o};s({url:"".concat(U,"novel/homepage/highScoreBooks"),data:a,success:function(t){if(200!==t.statusCode)return e.setData({highScoreBookRequestFail:!0}),void p({sec_category:"免费小说-书城页面-高分好书列表接口请求异常",content:t,pageUrl:b()});if(t.data&&t.data.data){var o=t.data.data,a=o.globalId,n=o.bookList,i=o.show,r=o.aboveMustAudio;if(e.highScoreGlobalId=a||"",Array.isArray(n)&&n.length>0){n.forEach((function(e){e.heat=l(e.heat),e.score=u(e.score),e.coverImageUrl=d(e.coverImageUrl,123,176),e.introduction=D(e.introduction)}));var s=n.filter((function(e){return e.bookName&&e.coverImageUrl}));e.setData({currentTabTitle:e.currentTabTitle,highScoreGlobalId:a||"",highScoreBookList:s,isHighScoreCardShow:i,isAboveMustAudio:r,highScoreBookRequestFail:!1})}else e.setData({highScoreBookRequestFail:!0})}},fail:function(){e.setData({highScoreBookRequestFail:!0})}},{needCommonParam:!0})},refreshTab:function(){this.setData({tabRefreshTag:Date.now()})},refreshRankBookList:function(){this.setData({rankBookRefreshTag:Date.now()})},refreshRecommendBookList:function(e){var t=e||0;this.setData({recommendBookList:[],currentRecommendPage:0,recommendBookRequestFail:!1}),this.allRecommendBookList=[],this.uploadedBookIndex=[],this.totalRecommendBook=0,this.getRecommendBook({interest:t})},refreshHighScoreBook:function(e){var t=e||0;this.getHighScoreBook({interest:t})},updateBookList:function(e){this.refreshRankBookList(),this.refreshHighScoreBook(e),this.refreshRecommendBookList(e)},adapterNavigationBar:function(){w(this)},getNavBarHeight:function(){var e=this;wx.getSystemInfo({success:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=t.windowHeight,a=t.system||"",n=t.statusBarHeight;void 0===n&&(n=20);var i=a.includes("iOS"),r=i?44:48,s=n+r;e.setData({statusBarHeight:n,navBarHeight:r,totalHeight:s,windowHeight:o})}})},initPageObserver:function(){var e=this;this.pageObserver&&this.pageObserver.disconnect(),this.pageObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({top:3*this.data.windowHeight,bottom:3*this.data.windowHeight}),this.pageObserver.observe(".recommend-book-list",(function(o){e.listHeightUpdated||e.setData({listHeight:o.boundingClientRect.height},(function(){e.listHeightUpdated=!0}));var a=Number(o.id),n=e.allRecommendBookList[a];o.intersectionRatio<=0?e.setData(t({},"recommendBookList[".concat(a,"]"),[])):e.data.recommendBookList[a]&&e.data.recommendBookList[a].length||e.setData(t({},"recommendBookList[".concat(a,"]"),n))}))},initRecommendBookObserver:function(){var e=this;this.recommendBookObserver&&this.recommendBookObserver.disconnect(),this.recommendBookObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport(),this.recommendBookObserver.observe(".recommend-book-view",(function(t){if(t.intersectionRatio>0&&e.uploadedBookIndex.indexOf(t.dataset.index)<0){e.uploadedBookIndex.push(t.dataset.index);var o={item_id:t.dataset.bookId,item_index:t.dataset.index,type:e.currentTabTitle,global_id:e.globalId||-999};e.lxUpload({method:"MV",bid:"b_mtnovel_j8w82e4u_mv",valLab:o})}}))},clearBookStoreObserver:function(){this.pageObserver&&this.pageObserver.disconnect(),this.destroyPerformanceObserver()},clearBanner:function(){this.data.showReadingBanner&&this.setData({showReadingBanner:!1}),this.bannerTimer&&(clearTimeout(this.bannerTimer),this.bannerTimer=null)},createPerformanceObserver:function(){var e=this;if(wx.getPerformance){var t=wx.getPerformance();this.performanceObserver=t.createObserver((function(t){var a=t.getEntries()[0]||{},n=a.startTime,r=a.name,s=a.navigationStart;e.setPointInfo("FMP","startTime",n),e.setPointInfo("before-onload","startTime",n);var c=i(),d=c.PERF_MAP,l=c.getFmpPointName;if("route"===r){var u=l(e.novelScene),h=u.fmpPointName,m=u.pageLength,g={startTime:n,pageName:"free-novel-index",novelScene:e.novelScene};1===m?e.perfController.setPointAndReport(h,g):(e.perfController.setPointAndReport(d.routeEnvInit,o(o({},g),{},{endTime:s}),!0),e.perfController.setPointAndReport(h,o(o({},g),{},{startTime:s})))}e.destroyPerformanceObserver()})),this.performanceObserver.observe({entryTypes:["navigation"]})}},destroyPerformanceObserver:function(){this.performanceObserver&&this.performanceObserver.disconnect()},setPointInfo:function(e,t,o){this[e]&&(this[e][t]||(this[e][t]=o))},reportFMP:function(e){var t=(0,i().getFmpPointName)(this.novelScene).fmpPointName;this.perfController.setPointAndReport(t,{endTime:e},!0)},triggerPerformanceReport:function(e){var t=e.detail||{},o=t.requestStartTime,a=t.requestEndTime,n=t.setDataStartTime,i=t.setDataEndTime;o&&this.setPointInfo("rank-book-request","startTime",o),a&&this.setPointInfo("rank-book-request","endTime",a),n&&this.setPointInfo("rank-book-set-data","startTime",n),i&&(this.setPointInfo("rank-book-set-data","endTime",i),"bookstore"===this.initPage&&(this.setPointInfo("FMP","endTime",i),this.reportFMP(i)))},reportMetrics:function(e){var t=this,o=function(e){var o=t[e]||{},a=o.startTime,n=o.endTime,i=o.hasReport;if(a&&n&&!i&&T){t[e].duration=n-a;var r=(t.globalApp||{}).monitor;r&&r.report&&(r.report("custom-pref",{page:T,key:e,value:t[e].duration},!0),t[e].hasReport=!0)}};Array.isArray(e)?e.forEach((function(e){return o(e)})):"string"==typeof e&&o(e)},getReadingBannerData:function(){var e=this;s({url:"".concat(U,"novel/history/list?pageNum=1&pageSize=1"),header:{token:this.token},success:function(t){var o=t||{},a=o.data;if(200===o.statusCode&&a&&0===a.code){var n=a.data;if(n&&n.length){var i=n[0]||{},r=i.coverImageUrl,s=i.bookId,c=i.chapterName,d=i.bookName;r&&s&&c&&d&&e.setData({showReadingBanner:!0,bannerInfo:{coverImageUrl:r,bookId:s,chapterName:c,bookName:d}},(function(){e.lxUpload({method:"MV",bid:"b_mtnovel_p6eiuozx_mv",valLab:{item_id:s}}),e.bannerTimer=setTimeout((function(){e.setData({showReadingBanner:!1}),clearTimeout(e.bannerTimer),e.bannerTimer=null}),3e4)}))}}},fail:function(){}})},bannerMcUpload:function(e){var a=((e||{}).detail||{}).bookId;if(a){this.lxSDK.clearTag(this);var n={item_id:a},i="b_mtnovel_p6eiuozx_mc";f({method:"MC",bid:i,valLab:n,tag:{ctx:this,key:"mtnovel",value:t({},L,o({bid:i},n))},cid:L})}},triggerSendReport:function(e){var a=e.detail||{},n=a.bid,i=a.globalId,r=a.keyword,s={pageinfo:this.novelScene,global_id:i,keyword:r},c={ctx:this,key:"mtnovel",value:t({},L,o({bid:n},s))};n&&f({method:"MC",bid:n,valLab:s,tag:c})},reportAsideMC:function(e){k.call(this,e)}}); 
 			}); 
	require("pages/index/index.js");
 		global.__wxRoute = '__plugin__/wx4550a456696a513a/pages/inform/index';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/pages/inform/index.js';	define("pages/inform/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";require("../../utils/novelPage.js")({data:{contents:require("./constants/contents.js")},onLoad:function(){}}); 
 			}); 
	require("pages/inform/index.js");
 		global.__wxRoute = '__plugin__/wx4550a456696a513a/pages/reader/index';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/pages/reader/index.js';	define("pages/reader/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault");require("../../@babel/runtime/helpers/Arrayincludes");var t=require("../../@babel/runtime/helpers/typeof"),r=require("../../@babel/runtime/helpers/objectWithoutProperties"),n=require("../../@babel/runtime/helpers/slicedToArray"),a=e(require("../../@babel/runtime/regenerator")),o=require("../../@babel/runtime/helpers/objectSpread2"),i=require("../../@babel/runtime/helpers/asyncToGenerator"),s=["audioUrl"],d=["audioUrl"],c=["fingerprint"],u=require("./theme.js"),h=u.getTheme,l=u.isValidTheme,p=u.getCoverConfig,f=u.getArrRGBA,v=require("./common.js"),g=v.commonConfig,C=v.READING_MODE,m=require("../../utils/index.js"),x=require("../../utils/request.js"),I=require("../../utils/string.js").introContentHandle,k=require("../../utils/subscribe.js").requestSubscription,w=require("../../utils/inviteUserTask.js").reportInviteTask,b=require("../../utils/constants.js"),T=b.BOOK_READER_METRICS,P=b.SHARE_LCH,S=b.channel,M=b.SUBS_SCENE,y=b.SHARE_SCENE,R=b.RAPTOR_CUSTOM_POINT,A=b.AUTO_TURN_EVENT,B=b.WELFARE_AERA_LITE_PATH,U=b.USER_CATEGORY,D=b.ONLINE_STATUS,N=require("../../utils/util.js"),_=N.debounce,E=N.imageUrlFormat,L=N.formatHeat,H=N.formatScore,V=N.getFullPagePath,W=N.errorReport,O=N.safeStringify,q=N.eventStore,F=N.EVENT_CONSTANTS,j=N.splitNovelScene,G=N.getRiskParams,z=N.reportCustomPoint,K=N.getSystemInfoSync,Y=N.getPlatform,J=require("../../utils/novelPage.js"),Q=require("../../hooks/leaveHook.js"),X=require("./utils/novelCanvas.js"),Z=require("./utils/novelShareCanvas.js"),$=require("../../utils/tabManager.js").novelSwitchTab,ee=require("../welfareArea/index/utils/util.js").getBaseRiskParams,te=require("../../utils/novelLogin.js"),re=te.novelCheckLogin,ne=te.novelGetUUID,ae=te.setTokenStatus,oe=require("./utils/someUtil/readerConstants.js"),ie=oe.HAND_MOVE,se=oe.AUTO_MOVE,de=oe.MOVE_TYPE_MAP,ce=require("../../utils/transBookStruct.js"),ue=ce.ttsSentenceToOld,he=ce.contentToNew,le=ce.oldTtsToParagraph,pe=ce.newTtsToParagraph,fe=require("../../utils/bookContentUrlUtil.js"),ve=fe.getChapterUrlInfo,ge=fe.isChapterUrlVaild,Ce=require("../../utils/formatBookContent.js"),me=Ce.formatBookContent,xe=Ce.getValidUrlOfChapter,Ie=require("../../utils/changeAudioVoiceManage.js").getNavMapAndAllChapterList,ke=require("./utils/someUtil/readerErrorReport.js"),we=require("../../utils/userCategory.js"),be=we.USER_CATEGORY_SCENE_MAP,Te=we.requestUserCategory,Pe="https://web.meituan.com/",Se="".concat(Pe,"novel/bookInfo"),Me="".concat(Pe,"novel/contents/listV2"),ye="".concat(Pe,"novel/config/get"),Re="".concat(Pe,"novel/bookshelf/getPopWindowInfo"),Ae="".concat(Pe,"novel/config/add"),Be="".concat(Pe,"novel/report"),Ue="".concat(Pe,"novel/userClickReport"),De="".concat(Pe,"novel/bookshelf"),Ne="".concat(Pe,"novel/getDistinctDelivery"),_e="".concat(Pe,"marketing/award/issue"),Ee="".concat(Pe,"novel/user/userCategory"),Le="undefined"!=typeof mmp,He={overlap:2,move:3,vertical:4},Ve={2:"overlap",3:"move",4:"vertical"},We={overlap:"覆盖",move:"平移",vertical:"上下"},Oe=He.overlap,qe=He.overlap,Fe=He.vertical,je="https://p0.meituan.net/travelcube/c97c6c0de381b5a08f18cc2541a1096180934.png",Ge="c_mtnovel_qno56p05",ze="c_mtnovel_2d2ko3q9",Ke="b_mtnovel_nuv1ti6c_mc",Ye="b_mtnovel_13hoozgh_mc",Je=M.NOVEL_UPDATE,Qe=M.ACTIVITY,Xe=M.SIGN_REMIND;J(g({data:{bookId:"",hasLoad:!1,showSetRedDot:!1,scrollTop:0,hideBottomConfig:!0,showAddToShelfModal:!1,collected:!0,blockSize:15,sliderValue:-1,sliderInfoIsVisible:!1,fontSize:0,fontScale:2,phoneLight:0,themeConfig:{},isMMP:Le,isBookValid:!0,hideTitleInMiniBar:!1,canShare:!1,volumeList:[],coverImageUrl:"",bookName:"",authorName:"",updateInfo:"",currentChapterId:0,totalWordCount:0,showHookModal:!1,READING_MODE:C,readingMode:null,showTaskOfCoin:!1,taskIdKey:"",ttzqEnv:"",userToken:"",showCouponTask:!1,sendCouponTime:0,showAudioGuide:!0,enableListen:!1,readingPercent:0,showIntroductionDialog:!1,fullIntroduction:"",introductionMore:!1,showNewUserWelfareModal:!1,showStopNewUserBackModal:!1,showStopNewUserBackType:"leave",showLeaveModal:!1,bookHeat:1,currentChapterInfo:{},showBookContentPanel:!1},onLoad:function(e){var t=this;return i(a.default.mark((function r(){var n,i,s,d,c,u,h,l,p,f,v,g,C,x,I,k,b,T,P,S,M,y,A,B,U,D,N,_,E,L,H,V,O;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return t.options=e||{},n=t.options,i=n.bookId,s=n.novelScene,d=n.bookRecommend,c=n.defaultBookId,u=n.globalId,h=n.searchId,l=n.queryId,p=n.fromLoginPage,f=n.immersiveMode,v=e.skipCover,g={searchId:h,queryId:l},s&&(t.novelScene=s,g.novelScene=s),1==+d?(wx.hideShareMenu(),t.bookRecommend=!0,t.defaultBookId=+c||2611385):(t.bookId=+i||2611385,g.bookId=t.bookId,i||W({sec_category:"免费小说-阅读器页-链接参数异常",content:"缺少bookId且无单本书推荐所需必要参数",pageUrl:t.getCurrentPageUrl()})),u&&(t.globalId=u,g.globalId=u),t.setData(o({},g)),t.setCustomData(),C=t.options,x=C.chapterId,I=C.wordIndex,k=C.h5_action,b=C.openAction,t.canHideSwipeGuide=!1,Number(x)&&(v=!0,t.needJumpToPage=!0,t.targetChapterId=Number(x),t.targetWordIndex=I||0,t.needJumpWord=!!I),t.openAction=(k||b||"").split("|"),["audio","audioWithoutAlbum"].some((function(e){return t.openAction.includes(e)}))&&(t.needOpenAudioPlayer=!0,v=!0,t.canHideSwipeGuide=!0,t.audioStartWordIndex=I||0),t.points=["FMP","before-onload","get-token","request-book-info-list","first-chapter-render","launch-FMP","launch-before-onload","book-recommend-request"],t.points.forEach((function(e){t[e]={startTime:0,endTime:0,duration:0,hasReport:!1}})),T=m(),P=T.NovelPerf,S=T.PERF_MAP,t.perfController=new P({pointNameArr:[S.routeEnvInit,S.routePageFmp,S.launchAdPageFmp,S.launchCrossPageFmp]}),t.performanceObserver=null,t.createPerformanceObserver(),t.setPointInfo("before-onload","endTime",Date.now()),t.setPointInfo("launch-before-onload","endTime",Date.now()),z(R.READER_LOAD,{novelScene:s}),p&&ae(!0),t.setPointInfo("get-token","startTime",Date.now()),r.next=27,re({initPageReport:!0,CID:Ge});case 27:return M=r.sent,y=M.token,A=M.isUserLogin,B=M.isTokenValid,t.token=y,t.isTokenValid=B,t.isUserLogin=A,t.setData({isUserLoginValid:A&&B}),r.next=37,ne();case 37:if((U=r.sent)&&(t.uuid=U),t.setPointInfo("get-token","endTime",Date.now()),t.startWhiteScreenCheckTimer(),t.setPointInfo("request-book-info-list","startTime",Date.now()),ke.updateReaderInfo({bookId:t.bookId,novelScene:t.novelScene}),t.needShowBottonConfig=!1,f||(t.needShowBottonConfig=!0),wx.showLoading({title:"正在加载"}),!t.token||!p){r.next=49;break}return r.next=49,t.syncUserInfoInReader();case 49:return r.next=51,t.pageInit(v);case 51:if(t.setData({hasLoad:!0,userToken:t.token}),wx.hideLoading(),!t.needShowBottonConfig){r.next=58;break}return r.next=56,t.getNavMap();case 56:t.needShowBottonConfig=!1,t.changeBottomConfigVisible({hideBottomConfig:!1});case 58:t.canHideSwipeGuide||t.startSwipeGuideTimer(),D=K(),N=D.mscVersion,z(R.READER_READ_MODE,{novelScene:s,readMode:He[t.data.turn],containerType:void 0!==N?"msc":"mmp"}),t.initData(),t.initAdd2Shelf(),Le&&!t.pageUnLoadTriggered&&t.enableBeforeUnload&&t.enableBeforeUnload(),t.openAction.includes("addToShelf")?t.addToShelf({needClosePage:!1,type:"auto"}):t.openAction.includes("coin")&&t.autoJumpToWelfare(),_=t.options,E=_.isttzq,L=_.taskIdKey,H=void 0===L?"":L,V=_.ttzqEnv,O=void 0===V?"":V,E&&H&&!Le&&t.setData({showTaskOfCoin:!0,taskIdKey:H,ttzqEnv:O}),t.isWelfareUserFunc(),t.getCouponGuide(),w(),t.commonPageInited();case 71:case"end":return r.stop()}}),r)})))()},recordAudioModeStatus:function(){var e=arguments,t=this;return i(a.default.mark((function r(){var n,o,i;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:{},o=n.detail,i=o.isInAudioPlayMode,t.isInAudioPlayMode=i,!i){r.next=9;break}return t.listenReadMode=t.userReadMode===Fe?qe:t.userReadMode,r.next=7,t.changeTurnMode({turn:Ve[t.listenReadMode],changeUserReadMode:!1});case 7:r.next=15;break;case 9:if(t.userReadMode!==Fe||t.userReadMode===t.listenReadMode){r.next=12;break}return r.next=12,t.changeTurnMode({turn:Ve[t.userReadMode],changeUserReadMode:!1});case 12:if(!t.novelCanvas){r.next=15;break}return r.next=15,t.novelCanvas.updateArtPageForListen({noBgColorForText:!0});case 15:t.autoTurnPage({eventType:A.inListenMode,eventValue:i}),t.hasClickedListenBtn=!0,t.isInAudioPlayMode&&t.clearAndHideSwipeShowTimer();case 18:case"end":return r.stop()}}),r)})))()},checkListenGuide:function(){var e=arguments,t=this;return i(a.default.mark((function r(){var n,o,i,s,d,c,u,h,l,p,f,v,g,C,m,x,I;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:{},o=n.checkType,(i=n.detail)&&i.checkType&&(o=i.checkType),"changeChapter"!==o||!t.isInAudioPlayMode){r.next=5;break}r.next=31;break;case 5:return s=t.data.currentChapterId,r.next=8,t.getBookId();case 8:return d=r.sent,r.next=11,t.getChapterContentUrl(s);case 11:if(r.t0=r.sent,r.t0){r.next=14;break}r.t0={};case 14:return c=r.t0,u=c.chapterUrl,h=c.useTTSSentence,l=c.isNewStructure,r.next=20,t.getChapterContent(u,d,s,h,l);case 20:if(p=r.sent,f=p.ttsSentence,Array.isArray(f)&&!(f.length<=0)){r.next=25;break}return t.setData({enableListen:!1},(function(){t.needOpenAudioPlayer=!1})),r.abrupt("return");case 25:return v=t.getCoverData(t.bookInfo),g=v.coverImageUrl,C=v.bookName,m=v.bookStatusText,r.next=28,t.getNavMap();case 28:x=r.sent,I=x.allChapterList,Array.isArray(I)&&I.length>0&&(I.forEach((function(e){var t=e||{},r=t.sentenceUrl,n=t.ttsParagraphUrl,a=t.audioUrl;e.enableListen=(ge(r)||ge(n))&&ge(a)})),t.setData({enableListen:!0,allChapterList:I,coverImageUrl:g,bookName:C,bookStatusText:m,audioStartChapterId:s,ttsSentence:f,currentChapterInfo:{ttsSentence:f,ttsChapterId:t.data.currentChapterId}},(function(){t.needOpenAudioPlayer&&(t.needOpenAudioPlayer=!1,t.openAudioPlayer())})));case 31:case"end":return r.stop()}}),r)})))()},goToChapterForAudio:function(){var e=arguments,t=this;return i(a.default.mark((function r(){var n,o,i,s,d,c;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:{},o=n.detail,t.changeListeningChapterLock=!0,i=(o||{}).chapterId,!(t.data.readingMode===C.vertical)){r.next=9;break}return r.next=7,t.goToChapter({chapterId:i}).catch((function(){}));case 7:r.next=14;break;case 9:return r.next=11,t.getCurrentIndex({chapterId:i});case 11:return s=r.sent,r.next=14,t.updateArtProvider({artIndex:s,artPage:0}).catch((function(){}));case 14:return r.t0=t,r.next=17,t.getBookId();case 17:return r.t1=r.sent,r.t2=i,r.next=21,r.t0.getChapterContent.call(r.t0,"",r.t1,r.t2,!0);case 21:d=r.sent,c=d.ttsSentence,t.setData({ttsSentence:c},(function(){t.changeListeningChapterLock=!1})),t.isPageOnStage||t.reportReadingProgress({readProcess:0,readTime:0});case 25:case"end":return r.stop()}}),r)})))()},listenWordUpdate:function(e){var t=this;return i(a.default.mark((function r(){var n,i,s,d,c,u,h,l,p,f,v,g;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(t.isInAudioPlayMode){r.next=2;break}return r.abrupt("return");case 2:if(n=(e||{}).detail,!(n||{}).listenToEnd){r.next=9;break}if(!t.novelCanvas){r.next=8;break}return r.next=8,t.novelCanvas.updateArtPageForListen({noBgColorForText:!0});case 8:return r.abrupt("return");case 9:if(t.currentSentence=n||{},i=t.currentSentence||{},s=i.sentenceChanged,d=i.currentWordIndex,c=i.endIndex,u=i.markLen,h=void 0===u?0:u,!s){r.next=17;break}if(l=t.touchStart||{},p=l.y,!t.novelCanvas){r.next=16;break}return r.next=16,t.novelCanvas.updateArtPageForListen(o(o({},t.currentSentence),{},{shouldReDraw:t.autoTurnMode||!p}));case 16:t.lastTurnedSentence=null;case 17:if(!t.isInAudioPlayMode||!t.autoTurnMode||t.audioPageTurnLock||t.changeListeningChapterLock){r.next=26;break}if(f="number"==typeof h?h:0,v=c===t.wordEndIndex?f+4:f+2,!(d>=t.wordEndIndex-v)){r.next=26;break}if(g=t.lastTurnedSentence||{},g.startIndex===t.currentSentence.startIndex){r.next=26;break}return r.next=25,t.turnPageAction({direction:"next"});case 25:t.lastTurnedSentence=t.currentSentence;case 26:t.audioPageTurnLock||t.changeListeningChapterLock||t.calculateAutoTurnMode();case 27:case"end":return r.stop()}}),r)})))()},turnPageAction:function(){var e=arguments,t=this;return i(a.default.mark((function r(){var n,o,i,s,d,c,u,h,l,p,f,v,g;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:{},o=n.direction,i=void 0===o?"":o,s=n.goToAudioWord,t.audioPageTurnLock=!0,"next"!==i){r.next=7;break}return r.next=5,t.novelCanvas.canvasUtil.drawNextPage(0,se);case 5:r.next=23;break;case 7:if("prev"!==i){r.next=12;break}return r.next=10,t.novelCanvas.canvasUtil.drawPrePage(0,se);case 10:r.next=23;break;case 12:if(!s){r.next=23;break}return d=t.currentSentence||{},c=d.currentWordIndex,u=d.currAudioIndex,r.next=16,t.novelCanvas.updateArtCurrentPage({wordIndex:c,currAudioIndex:u,isPlayAudio:!0});case 16:h=r.sent,l=h.artIndex,p=h.artPage,f=h.wordCount,v=h.wordStartIndex,g=h.wordEndIndex,t.updateCurrentInfo({currentChapterIndex:l,currentPageIndex:p,wordCount:f,wordStartIndex:v,wordEndIndex:g});case 23:t.audioPageTurnLock=!1;case 24:case"end":return r.stop()}}),r)})))()},triggerAutoTurnPage:function(e){var t=(e||{}).detail,r=void 0===t?{}:t;this.autoTurnPage(r)},autoTurnPage:function(e){var t=this;return i(a.default.mark((function r(){var n,o,i;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(o=(n=e||{}).eventType,i=n.eventValue,o!==A.inListenMode){r.next=5;break}t.inListenMode=!!i,r.next=27;break;case 5:if(o!==A.readerShow){r.next=18;break}if(t.readerShow=!!i,i){r.next=12;break}t.tempRecordOfAutoModeWhenHide=t.autoTurnMode,t.calculateAutoTurnMode({setMode:!!i}),r.next=16;break;case 12:if(!i||!t.tempRecordOfAutoModeWhenHide){r.next=16;break}return r.next=15,t.turnPageAction({goToAudioWord:!0});case 15:t.calculateAutoTurnMode({setMode:!!i});case 16:r.next=27;break;case 18:if(o!==A.audioPlayerShow){r.next=27;break}if(t.audioPlayerShow=!!i,t.setData({audioPlayerShow:t.audioPlayerShow}),i){r.next=24;break}return r.next=24,t.turnPageAction({goToAudioWord:!0});case 24:t.calculateAutoTurnMode({setMode:!i}),r.next=27;break;case 27:case"end":return r.stop()}}),r)})))()},calculateAutoTurnMode:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=Object.prototype.hasOwnProperty.call(e,"setMode");if(t)this.autoTurnMode=!!e.setMode;else{var r=this.currentSentence||{},n=r.currAudioId,a=r.startIndex,o=r.endIndex;this.currentChapterId!==n?this.autoTurnMode=!1:this.inListenMode&&this.readerShow&&!this.audioPlayerShow&&!this.changeListeningChapterLock&&(this.autoTurnMode?(a>this.wordEndIndex||o<this.wordStartIndex)&&(this.autoTurnMode=!1):(a>=this.wordStartIndex&&a<=this.wordEndIndex||o>=this.wordStartIndex&&o<=this.wordEndIndex)&&(this.autoTurnMode=!0))}},initAdd2Shelf:function(){var e=this;return i(a.default.mark((function t(){var r,n;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.turnNextPageCount=0,e.turnPrePageCount=0,e.isAdd2ShelfShowByBackend=!1,t.next=5,e.getBookId();case 5:return r=t.sent,t.next=8,e.reportUserClick(r);case 8:return t.next=10,e.requestPopWindowInfoData(r);case 10:(n=t.sent)&&(e.isAdd2ShelfShowByBackend=n.popWindow);case 12:case"end":return t.stop()}}),t)})))()},getBookId:function(){var e=this;return i(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",new Promise((function(t){e.bookId?t(e.bookId):e.requestDistinctBookInfo().then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.bookId;t(r)})).catch((function(){t()}))})).then((function(t){return e.bookId=t||e.defaultBookId,e.data.bookId!==e.bookId&&e.setData({bookId:e.bookId}),e.bookId})));case 1:case"end":return t.stop()}}),t)})))()},reportUserClick:function(e){var t=this;return new Promise((function(r){x({method:"POST",url:Ue,data:{bookViewId:e},header:{token:t.token,uuid:t.uuid},success:function(e){var t=e&&e.data||{},n=t.code,a=t.data;r(0===n&&a?a:{})},fail:function(){r({})}},{needCommonParam:!0})}))},requestPopWindowInfoData:function(e){var t=this;return new Promise((function(r){x({url:Re,data:{bookViewId:e},header:{token:t.token,uuid:t.uuid},success:function(e){var t=e&&e.data||{},n=t.code,a=t.data;r(0===n&&a?a:{})},fail:function(){r({})}},{needCommonParam:!0})}))},PVReport:function(){this.paramForPVIsReady||(this.sendReport("PV"),z(R.READER_PV_STATUS,{novelScene:this.novelScene,isPageOnStage:!!this.isPageOnStage}),this.paramForPVIsReady=!0,this.isPageOnStage||(this.sendReport("PD"),W({sec_category:"免费小说-阅读器页-快速退出PD补报",content:"novelScene: ".concat(this.novelScene),pageUrl:this.getCurrentPageUrl()})))},pageInit:function(e){var t=arguments,r=this;return i(a.default.mark((function n(){var o,i,s,d,c,u,h,l,p,f,v,g,m,x,I,k,w,b,T,P;return a.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return o=t.length>1&&void 0!==t[1]&&t[1],r.getNavMap(),n.next=4,r.getLastReadTask(o);case 4:if(i=n.sent,d=(s=i||{}).lastReadChapterId,c=s.readProcess,u=void 0===c?0:c,h="number"==typeof(h=s.lastWordProcess)&&h>=0?h:null,p=(l=i||{}).hasRead,f=l.readMode,v=l.isBookValid,!(void 0===v||v)){n.next=28;break}return e&&!d&&r.allChapterList&&r.allChapterList.length&&(d=r.allChapterList[0].chapterId,u=0),n.next=12,r.getLastReadChapterUrl();case 12:if(n.t0=n.sent,n.t0){n.next=15;break}n.t0={};case 15:return g=n.t0,m=g.chapterUrl,x=g.useTTSSentence,I=g.isNewStructure,n.next=21,r.getBookId();case 21:return k=n.sent,n.next=24,r.getChapterContent(m,k,d,x,I).catch((function(e){return e}));case 24:w=n.sent,r.lastReadChapterId=d,r.lastReadChapterContent=w,w&&w.paragraphs||r.setData({isBookValid:!1,networkError:w.isNetworkError});case 28:if(r.setPointInfo("request-book-info-list","endTime",Date.now()),r.setPointInfo("first-chapter-render","startTime",Date.now()),T=(b=Ve[+f]||Ve[Oe])?+f:Oe,r.userReadMode=T,r.readerStartChapterId=d||0,4!==T){n.next=48;break}if(r.setData({turn:"vertical",readingMode:C.vertical}),r.PVReport(),!p&&!e){n.next=42;break}return n.next=40,r.goToChapter({chapterId:d},{scrollTop:u,wordReadProcess:h});case 40:n.next=44;break;case 42:return n.next=44,r.goToCover({chapterId:d});case 44:return n.next=46,r.updateChapterHeight(r.currentChapterId);case 46:n.next=55;break;case 48:return P=p?u:0,r.currentPageIndex=P,p||e?r.currentChapterIndex=void 0:(r.currentChapterIndex=-1,r.updateCurrentInfo({currentChapterIndex:-1,currentPageIndex:P})),n.next=53,r.changeTurnMode({turn:b,wordReadProcess:h});case 53:r.PVReport(),-1===r.currentChapterIndex&&r.reportCoverInform();case 55:r.recordReadCompeleteChapter(),r.reportNavBackBtn();case 57:case"end":return n.stop()}}),n)})))()},getNavMap:function(){var e=this;return i(a.default.mark((function t(){var r,n,o,i;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.navMap){t.next=13;break}return t.next=3,e.getBookId();case 3:return r=t.sent,t.next=6,e.requestContentsData(r);case 6:if(n=t.sent){t.next=9;break}return t.abrupt("return",{navMap:{},allChapterList:[]});case 9:o=(n||{}).volumeList,i=Ie(void 0===o?[]:o),e.navMap=i,e.allChapterList=i.allChapterList;case 13:return t.abrupt("return",Promise.resolve(e.navMap));case 14:case"end":return t.stop()}}),t)})))()},requestContentsData:function(e){var t=this;return this.bookContents?Promise.resolve(this.bookContents):(this.bookContentsPromise||(this.bookContentsPromise=new Promise((function(r){x({url:Me,data:{bookId:e},success:function(n){var a=n&&n.data||{},o=a.code,i=a.data;if(0===o&&i){var s=me(i);q.emit(F.eventReaderBookContentChange,{contentData:s,bookId:e}),t.bookContents=s,t.bookContentsV2=i,r(s)}else r(void 0),t.bookContentsPromise=null},fail:function(){r(void 0),t.bookContentsPromise=null}},{needCommonParam:!0})}))),this.bookContentsPromise)},getLastReadTask:function(){var e=arguments,t=this;return i(a.default.mark((function r(){var i,s,d,c,u,h,l,p,f,v;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return i=e.length>0&&void 0!==e[0]&&e[0],r.next=3,Promise.all([t.getReaderConfig(i),t.getProgress()]);case 3:return s=r.sent,d=n(s,2),c=d[0],u=d[1],l=(h=u||{}).status,p=h.lastReadChapterId,f=h.lastReadChapterUrl,v=h.lastReadParagraphUrl,u.isBookValid=p&&(f||v)&&l!==D.OFFLINE,t.bookInfo=u,t.readerConfig=c,t.setData({isBookValid:u.isBookValid,networkError:!p,canShare:l===D.ONLINE}),r.abrupt("return",o(o({},u),c)||{});case 13:case"end":return r.stop()}}),r)})))()},getReaderConfig:function(){var e=arguments,t=this;return i(a.default.mark((function r(){var n;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=e.length>0&&void 0!==e[0]&&e[0],r.abrupt("return",new Promise((function(e){x({url:ye,data:{platform:Le?1:2},header:{token:t.token,uuid:t.uuid},success:function(r){var n=(((r||{}).data||{}).data||{}).config||{},a=n.themeName,o=n.fontSize,i=n.readMode,s=t.getValidConfig({themeName:a,fontSize:o}),d=s.themeName,c=s.fontSize;t.changeTheme({currentTarget:{dataset:{theme:d}}}),t.setData({fontSize:c}),e({fontSize:c,themeName:d,readMode:i})},fail:function(){t.changeTheme({currentTarget:{dataset:{theme:"yellow"}},isPageRefresh:n}),t.setData({fontSize:23}),e({theme:"yellow",fontSize:23,readMode:Oe})}},{needCommonParam:!0})})));case 2:case"end":return r.stop()}}),r)})))()},getProgress:function(){var e=this;return i(a.default.mark((function t(){var r,n,o,i,s;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r={},!e.bookRecommend||e.bookId){t.next=7;break}return t.next=4,e.requestDistinctBookInfo();case 4:r=t.sent,t.next=13;break;case 7:return t.next=9,e.getBookId();case 9:return n=t.sent,t.next=12,e.requestBookInfoData(n);case 12:r=t.sent;case 13:return i=(o=r||{}).error,s=o.status,i||Le||(s===D.ONLINE?wx.showShareMenu():wx.hideShareMenu()),t.abrupt("return",r);case 16:case"end":return t.stop()}}),t)})))()},requestDistinctBookInfo:function(){var e=this,t=function(t){return W({sec_category:"免费小说-阅读器页-单本书推荐异常",content:t,pageUrl:e.getCurrentPageUrl()}),new Promise(function(){var t=i(a.default.mark((function t(r){var n;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.bookId=e.defaultBookId,(n=e.requestBookInfoData(e.bookId)).error&&(e.getBookInfoPromise=null),r(n);case 4:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}())};return this.getBookInfoPromise||(this.getBookInfoPromise=new Promise((function(r){var n=Y(),a=(e.options||{}).recommendScene,o=void 0===a?4:a;x({url:Ne,data:{sceneCode:e.novelScene,ab:!0,os:n,recommendScene:Number(o)||4},header:{token:e.token,uuid:e.uuid},success:function(n){var a=(n||{}).data,o=a||{},i=o.code,s=o.data;if(0===i&&s){var d=s.bookId,c=s.globalId;d&&c&&(e.bookId=d,e.globalId=c,e.setData({globalId:c})),r(s)}else r(t(a))},fail:function(e){r(t({err:e}))}},{needCommonParam:!0})}))),this.getBookInfoPromise},requestBookInfoData:function(e){var t=this,r={bookId:e,os:Y(),ab:!0};this.needJumpToPage&&this.targetChapterId&&(r.forceChapterId=Number(this.targetChapterId));var n=new Promise((function(e){var n;x({url:Se,data:o({},r),header:{token:t.token,uuid:t.uuid},success:(n=i(a.default.mark((function t(r){var n,o,i;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=r&&r.data||{},o=n.code,i=n.data,0!==o||!i){t.next=5;break}return e(i),t.abrupt("return");case 5:e({error:!0,errorMessage:"book-info-not-valid, res: ".concat(O(n))});case 6:case"end":return t.stop()}}),t)}))),function(e){return n.apply(this,arguments)}),fail:function(t){e({error:!0,errorMessage:"book-info-request-fail, err: ".concat(O(t))})}},{needCommonParam:!0})})),s=n.error,d=n.errorMessage;return s&&(W({sec_category:"免费小说-阅读器页-书籍信息异常",content:d,pageUrl:this.getCurrentPageUrl()}),wx.showToast({title:"网络异常，请稍后再试",icon:"none"})),n},rpx2px:function(e){var t=this.data.windowWidth;return parseInt(e*t/750,10)},getChapterContentByIndex:function(){var e=arguments,t=this;return i(a.default.mark((function r(){var n,o,i,s,d,c,u,h,l,p,f,v,g,C,m,x,I,k;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=e.length>0&&void 0!==e[0]?e[0]:{},o=n.chapterIndex,r.next=3,t.getBookId();case 3:return i=r.sent,r.next=6,t.getNavMap();case 6:return s=r.sent,d=s.allChapterList||[],c=d[o]||{},u=c.chapterId,r.next=11,t.getChapterContentUrl(u);case 11:if(r.t0=r.sent,r.t0){r.next=14;break}r.t0={};case 14:return h=r.t0,l=h.chapterUrl,p=h.useTTSSentence,f=h.isNewStructure,r.next=20,t.getChapterContent(l,i,u,p,f);case 20:return v=r.sent,g=v.title,C=void 0===g?{}:g,m=v.paragraphs,x=void 0===m?{}:m,I=v.wordCount,k=void 0===I?0:I,r.abrupt("return",{title:C,chapterId:u,wordCount:k,paragraphs:x});case 28:case"end":return r.stop()}}),r)})))()},getLastReadChapterUrl:function(){var e=this;return i(a.default.mark((function t(){var n,i,d,c,u,h,l,p,f;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.bookInfo,i=n.lastReadChapterId,d=n.lastReadChapterUrl,c=n.lastReadParagraphUrl,u=n.lastReadAudioInfoMap,h=xe({chapterItem:{chapterId:i,chapterUrl:d,paragraphUrl:c,audioInfoMap:u}}),l=h.audioUrl,p=r(h,s),f=ve(p),t.abrupt("return",o({audioUrl:l,chapterId:i},f));case 4:case"end":return t.stop()}}),t)})))()},getChapterContentUrl:function(e){var t=this;return i(a.default.mark((function n(){var i,s,c,u,h,l,p,f;return a.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(e){n.next=2;break}return n.abrupt("return",{});case 2:return n.next=4,t.getNavMap();case 4:return i=n.sent,s=i.navMap,c=s[e]||{},u=c.curr,l=(h=u||{}).audioUrl,p=r(h,d),f=ve(p),n.abrupt("return",o({audioUrl:l,chapterId:e},f));case 10:case"end":return n.stop()}}),n)})))()},getChapterContent:function(e,t,r){var n=this,a=arguments.length>3&&void 0!==arguments[3]&&arguments[3],i=arguments.length>4&&void 0!==arguments[4]&&arguments[4];if(!e)return Promise.resolve({chapterId:r,isNetworkError:!0});this.chapterContentCache||(this.chapterContentCache=[]);var s=this.chapterContentCache.findIndex((function(t){return t&&t.chapterUrl===e}));if(s>-1)return this.chapterContentCache[s];var d=Date.now();return new Promise((function(s,c){x({url:e,data:{bookId:t},header:{token:n.token},success:function(t){var c=t&&t.data||{},u={};if(i)if(a){var h=ue(c).sentences,l=pe(c);u=o(o({},l),{},{ttsSentence:h})}else u=c;else if(a){var p=c.sentences,f=le(c);u=o(o({},f),{},{ttsSentence:p})}else u=he(c);u.chapterId=r,u.chapterUrl=e,s(u),n.chapterContentCache.length>=5&&n.chapterContentCache.shift(),n.chapterContentCache.push(u);var v=a?"book-reader-chapter-TTS-request-data":"book-reader-chapter-request-data";n.reportEveryTime({key:v,duration:Date.now()-d})},fail:function(){c({isNetworkError:!0})}})}))},initNovelCanvas:function(){var e=arguments,t=this;return i(a.default.mark((function r(){var n,i,s,d,c,u,h,l,p,f,v,g,x,I,k,w,b,T,P,S,M,y,A,B,U,D,N,_;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=e.length>0&&void 0!==e[0]?e[0]:{},i=n.mode,s=void 0===i?Oe:i,d=n.wordReadProcess,c=t.data,u=c.barHeightInMMP,h=c.canvasSideMargin,l=c.statusBarHeight,p=c.fontSize,t.turnType=s,f=K(),v=f.pixelRatio,g=f.screenWidth,x=f.screenHeight,I=f.windowWidth,k=f.mscVersion,w=f.safeArea,ke.updateReaderInfo({screenWidth:g,screenHeight:x,dpr:v,windowWidth:I,fontSize:p,containerType:void 0!==k?"msc":"mmp"}),r.next=9,t.getNode("#novelCanvas");case 9:if(b=r.sent,T=b[0]&&b[0].node){r.next=15;break}return ke.reportEveryTime(R.READER_CANVAS_NULL),wx.showToast({title:"出错了，请稍后再试~",icon:"none"}),r.abrupt("return");case 15:return v=v>=3?3:v,t.scale=v,t.isMinScreen=x/g<.78,P=t.getProperWidthHeight({canvasWidth:b[0].width,canvasHeight:b[0].height,screenWidth:g,screenHeight:x,dpr:v,windowWidth:I}),S=P.renderAreaWidth,M=P.renderAreaHeight,T.width=S*v,T.height=M*v,t.renderArea={renderAreaWidth:S,renderAreaHeight:M},y=w&&w.bottom||x,t.safeBottom=y*t.scale,t.bottomConfigY=T.height-t.rpx2px(254)*v,t.setConfigY=T.height-t.rpx2px(640)*v,A=t.getDynamicThemeConfig(),t.novelCanvas=new X(o(o({rect:{top:(l+u)*v,bottom:t.rpx2px(108)*v,left:h*v,right:h*v}},A),{},{scale:v,barHeight:u*v,canvas:T,currentChapterIndex:t.currentChapterIndex,currentPageIndex:t.currentPageIndex||0,wordReadProcess:d,turnType:s,currentChapterId:t.currentChapterId||t.lastReadChapterId,pullChapterData:t.pullChapterData,afterSplitChapterHook:t.afterSplitChapterHook,getPageProgressInfo:t.getPageProgressInfo,onPageTurn:t.onPageTurn})),r.next=30,t.novelCanvas.init().catch((function(){return{}}));case 30:if(!t.needJumpToPage||!t.needJumpWord){r.next=33;break}return r.next=33,t.novelCanvas.updateArtCurrentPage({wordIndex:t.targetWordIndex});case 33:t.needJumpToPage=!1,t.needJumpWord=!1,B=Date.now(),t.setPointInfo("FMP","endTime",B),t.setPointInfo("launch-FMP","endTime",B),t.setPointInfo("first-chapter-render","endTime",B),U=m(),D=U.getFmpPointName,N=D(t.novelScene),_=N.fmpPointName,t.perfController.setPointAndReport(_,{endTime:B},!0),t.initListener(),t.checkWhiteContent(C.horizontal);case 44:case"end":return r.stop()}}),r)})))()},pullChapterData:function(e,t){var r=this;return i(a.default.mark((function n(){var o;return a.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(o=null,t!==r.lastReadChapterId||!r.lastReadChapterContent){n.next=6;break}o=r.lastReadChapterContent,r.lastReadChapterContent=null,n.next=9;break;case 6:return n.next=8,r.getChapterContentByIndex({chapterIndex:e});case 8:o=n.sent;case 9:return n.abrupt("return",{chapterContent:o});case 10:case"end":return n.stop()}}),n)})))()},getPageProgressInfo:function(e,t,r){var n=this;return i(a.default.mark((function o(){var i,s,d,c,u;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(i=r,void 0!==r){a.next=7;break}return a.next=4,n.getNavMap();case 4:s=a.sent,d=s.allChapterList,i=d.length;case 7:if(c=t,void 0!==t){a.next=12;break}return a.next=11,n.getCurrentIndex({chapterId:e});case 11:c=a.sent;case 12:return u={chapStart:c/i,chapGap:1/i},a.abrupt("return",{chapterId:e,chapterIdx:c,progressInfo:u,totalNumOfChapters:i});case 14:case"end":return a.stop()}}),o)})))()},afterSplitChapterHook:function(e,t,r,n,o){var s=this;return i(a.default.mark((function i(){var d,c,u,h,l,p,f,v,g,C,m,x,I;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return c=(d=n||{}).informRegion,u=d.splitTime,r&&(s.informHotRegion=c||{}),o&&(h=o.artIndex,l=o.artPage,p=o.wordCount,f=o.wordStartIndex,v=o.wordEndIndex,-1===s.currentChapterIndex&&-1===h&&(s.currentChapterIndex=void 0),s.updateCurrentInfo({currentChapterIndex:h,currentPageIndex:l,wordCount:p,wordStartIndex:f,wordEndIndex:v})),a.next=5,s.getNavMap();case 5:if(a.t0=a.sent,a.t0){a.next=8;break}a.t0={};case 8:if(g=a.t0,C=g.allChapterList,m=C.length,void 0!==e){a.next=15;break}return a.next=14,s.getCurrentIndex({chapterId:t});case 14:e=a.sent;case 15:u>0&&(x="",e>=0&&e<m?x="chapter":-1===e&&(x="chapter-cover"),I="book-reader-".concat(x,"-split-time"),s.reportEveryTime({key:I,duration:u}));case 16:case"end":return a.stop()}}),i)})))()},onPageTurn:function(e,t,r,n){var o=arguments,s=this;return i(a.default.mark((function i(){var d,c,u;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:d=o.length>4&&void 0!==o[4]?o[4]:0,c=o.length>5&&void 0!==o[5]?o[5]:0,u=o.length>6&&void 0!==o[6]?o[6]:ie,s.updateCurrentInfo({currentChapterIndex:e,currentPageIndex:t,wordCount:r,wordStartIndex:d,wordEndIndex:c}),s.recordReadCompeleteChapter(),s.recordTurnPageCount(n),s.isShowGuide(),s.recordUserAction(),s.clearAndHideSwipeShowTimer(),s.sendReport("MC",Ke,{button_name:1===n?"向后翻页":"向前翻页",type:We[s.data.turn],status:de[u]});case 10:case"end":return a.stop()}}),i)})))()},recordReadCompeleteChapter:function(){var e=this;return i(a.default.mark((function t(){var r;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.hasReadCompleteChapter){t.next=2;break}return t.abrupt("return");case 2:if(-1!==e.currentChapterIndex){t.next=4;break}return t.abrupt("return");case 4:r=e.currentChapterId,e.getIsChapterStartPage()&&(e.isReadCompeleteChapterBegin=r),e.getIsChapterEndPage()&&e.isReadCompeleteChapterBegin===r&&(e.hasReadCompleteChapter=!0);case 7:case"end":return t.stop()}}),t)})))()},isShowGuide:function(){this.hasGuided||this.hasClickedListenBtn||this.turnNextPageCount-this.turnPrePageCount!=2||(this.setData({showGuide:!0}),this.sendReport("MV","b_mtnovel_13hoozgh_mv",{type:"中间区域"}),this.hasGuided=!0)},recordUserAction:function(){this.isNewUserActioned=!0},recordTurnPageCount:function(e){1===e?this.turnNextPageCount+=1:this.turnPrePageCount+=1},initNovelShareCanvas:function(){var e=this;return i(a.default.mark((function t(){var r,n,o,i,s,d,c,u,h,l;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getNode("#share-canvas");case 2:if(r=t.sent,n=r[0]&&r[0].node){t.next=6;break}return t.abrupt("return");case 6:o=n.getContext("2d",{alpha:!1}),i=K(),s=i.pixelRatio,d=i.screenWidth,c=i.screenHeight,u=e.getProperWidthHeight({canvasWidth:r[0].width,canvasHeight:r[0].height,screenWidth:d,screenHeight:c}),h=u.renderAreaWidth,l=u.renderAreaHeight,n.width=h*s,n.height=l*s,o.fillStyle="#F6F1E8",o.fillRect(0,0,n.width,n.height),o.scale(s,s),e.shareCanvas=new Z({canvas:n,ctx:o,scale:s,comp:e});case 15:case"end":return t.stop()}}),t)})))()},getProperWidthHeight:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e||{},r=t.canvasWidth,n=t.canvasHeight,a=t.screenWidth,o=t.screenHeight,i=r,s=n;if(isNaN(i)||isNaN(s)||i<100||s<100){this.updateCanvasWrongInfo({happendTime:Date.now(),happend:!0});var d={canvasWidthHeight:"".concat(i,"_").concat(s),screenWidthHeight:"".concat(a,"_").concat(o)};ke.reportEveryTime(R.READER_CANVAS_WRONG_AREA,d),ke.errorReport({sec_category:"免费小说-阅读器页-canvas宽高异常",content:d,pageUrl:this.getCurrentPageUrl()}),(isNaN(a)||isNaN(o)||a<100||o<100)&&ke.errorReport({sec_category:"免费小说-阅读器页-screen宽高异常",content:d,pageUrl:this.getCurrentPageUrl()}),i=a,s=o}return{renderAreaWidth:i,renderAreaHeight:s}},updateCanvasWrongInfo:function(e){"object"!==t(this.canvasWrongInfo)&&(this.canvasWrongInfo={}),"object"===t(e)&&Object.assign(this.canvasWrongInfo,e);var r=this.canvasWrongInfo,n=r.happend,a=r.happendTime,o=r.jsInitedTime,i=r.canvasCoverdTime;if(n&&a&&o&&i){Object.assign(this.canvasWrongInfo,{happend:!1});var s=i-a,d=i-o,c={getNodeGap:s,renderGap:d};ke.reportEveryTime(R.READER_CANVAS_WRONG_AREA_GAP,{gapVal:"".concat(s,"_").concat(d)}),ke.errorReport({sec_category:"免费小说-阅读器页-canvas宽高异常的数据gap",content:c,pageUrl:this.getCurrentPageUrl()})}},getDynamicThemeConfig:function(){var e=this.data,t=e.themeConfig,r=void 0===t?{}:t,n=e.fontSize,a=e.canvasSideMargin,o=e.statusBarHeight,i=this.getCoverData(this.bookInfo),s=this.scale;this.navBarHeight=o+this.rpx2px(80);var d=this.renderArea.renderAreaHeight,c=p(this.rpx2px,s,o,r,i,this.isMinScreen);return c.basic.score.nameRectInfo=void 0,c.introContent.introductionMore=void 0,{navBar:{x:this.rpx2px(38)*s,y:(this.rpx2px(24)+o)*s,width:this.rpx2px(42)*s,height:this.rpx2px(42)*s,theme:r.name,bottomY:(this.rpx2px(88)+o)*s},windowWidth:this.data.windowWidth,windowHeight:this.data.windowHeight,themeConfig:r,fontSize:n*s,pageTitleFontSize:(n+2)*s,fontColor:r.fontColor,bgColor:r["background-color"],shadowColor:r.shadowColor,lineHeight:2*n*s,gapBetweenPara:this.rpx2px(12)*s,coverConfig:c,bottomBar:{top:(d-this.rpx2px(60))*s,left:a*s,right:a*s,fontSize:this.rpx2px(24)*s,color:"black"===r.name?"rgba(255,255,255,0.5)":"rgba(0,0,0,0.35)"},listenBgColor:r.highlightBgColor||""}},updateArtProvider:function(e){var t=this;return i(a.default.mark((function r(){var n,o,i,s,d,c;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(t.novelCanvas){r.next=2;break}return r.abrupt("return");case 2:return r.next=4,t.novelCanvas.updateArtProvider(e);case 4:n=r.sent,o=n.artIndex,i=n.artPage,s=n.wordCount,d=n.wordStartIndex,c=n.wordEndIndex,t.updateCurrentInfo({currentChapterIndex:o,currentPageIndex:i,wordCount:s,wordStartIndex:d,wordEndIndex:c});case 11:case"end":return r.stop()}}),r)})))()},updateCurrentInfo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.currentChapterIndex,r=e.currentPageIndex,n=void 0===r?0:r,a=e.wordCount,o=void 0===a?0:a,i=e.wordStartIndex,s=void 0===i?0:i,d=e.wordEndIndex,c=void 0===d?0:d;if(this.currentPageIndex=n,this.wordStartIndex=s,this.wordEndIndex=c,t>=-1&&this.currentChapterIndex!==t&&this.allChapterList){this.currentChapterIndex=t;var u=t>=0?t:0,h=this.allChapterList[u]||{},l=h.chapterId,p=h.chapterName;this.currentChapterId=l,this.setData({currentChapterId:this.currentChapterId,chapterName:-1===t?"":p,prevChapterExist:t>0,nextChapterExist:t<this.allChapterList.length-1}),this.checkListenGuide({checkType:"changeChapter"})}if(this.currentChapterId){var f=this.readingHistory[this.currentChapterId];if(f){var v=f.pageMax;n>v&&(f.pageMax=n,f.readingWordCount+=o)}else o>0&&(this.readingHistory[this.currentChapterId]={pageInit:n,pageMax:n,readingWordCount:o});this.calculateAutoTurnMode()}-1===t&&this.reportCoverInform()},getNode:function(e){var t=this;return new Promise((function(r){t.createSelectorQuery().select(e).fields({node:!0,size:!0}).exec((function(e){r(e)}))}))},initListener:function(){this.touchStart={},this.touchLast={},this.touchCurrent={},this.touchEnd={},this.isClick=!0,this.isTurnNext=!0},isCanvasTouchEnable:function(){return!(this.showBookContentPanel||this.data.showAddToShelfModal||this.data.showHookModal||this.data.showCouponModal||this.data.showCouponTask)},canvasTouchStart:function(e){if(this.isCanvasTouchEnable()){var t=e.touches[0]||{},r=t.x,n=t.y,a=t.pageX,o=t.pageY,i=(r||n?r:a)*this.scale,s=(r||n?n:o)*this.scale;this.touchStart={x:i,y:s}}},recordAudioPlayerStatus:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.detail,r=t.showPlayer,n=void 0!==r&&r;this.showPlayer=n},canvasTouchMove:function(e){if(!this.showPlayer&&this.isCanvasTouchEnable()){var t=this.data,r=t.readingMode,n=t.hideBottomConfig;if(r!==C.vertical){var a=e.touches[0]||{},o=a.x,i=a.y,s=a.pageX,d=a.pageY,c=(o||i?o:s)*this.scale,u=(o||i?i:d)*this.scale;if(this.touchLast=this.touchCurrent,this.touchCurrent={time:+new Date,x:c,y:u},!Le&&!n){var h=this.setVisible?this.setConfigY:this.bottomConfigY;if("undefined"===h)return;if(this.touchStart.y>h||u>h)return}if(this.novelCanvas&&this.novelCanvas.canvasUtil&&this.novelCanvas.canvasUtil.currentTextArt){var l=this.novelCanvas.canvasUtil.width,p=this.touchCurrent.x-this.touchStart.x;if((p>10||p<-10)&&(this.isClick&&(this.isTurnNext=!(p>10)),this.isClick=!1),this.isClick)(c>.65*l||c<.35*l)&&this.lightHideBottomConfig();else if(!this.preventTurnPage)switch(this.lightHideBottomConfig(),this.turnType){case 1:this.isTurnNext?this.novelCanvas.canvasUtil.dragNextPage(this.touchCurrent):this.novelCanvas.canvasUtil.dragPrePage(this.touchCurrent);break;case 2:this.isTurnNext?p<0?this.novelCanvas.canvasUtil.dragNextPage(p):this.novelCanvas.canvasUtil.dragNextPage(0):p<l?this.novelCanvas.canvasUtil.dragPrePage(p-l):this.novelCanvas.canvasUtil.dragPrePage(0);break;case 3:this.isTurnNext?this.novelCanvas.canvasUtil.dragNextPage(this.touchCurrent.x-l):this.novelCanvas.canvasUtil.dragPrePage(this.touchCurrent.x-l)}}}}},canvasTouchEnd:function(e){var t=this;if(this.isCanvasTouchEnable()){var r=this.data,n=r.readingMode,a=r.hideBottomConfig,o=this.preventTurnPage;if(this.preventTurnPage=!1,n!==C.vertical&&a){var i=e.changedTouches[0]||{},s=i.x,d=i.y,c=i.pageX,u=i.pageY,h=(s||d?s:c)*this.scale,l=(s||d?d:u)*this.scale;if(this.touchEnd={x:h,y:l},this.novelCanvas&&this.novelCanvas.canvasUtil&&this.novelCanvas.canvasUtil.currentTextArt){var p,f=this.novelCanvas.canvasUtil.width,v=!1;if(this.touchStart.y>this.safeBottom&&(this.touchStart.x!==this.touchEnd.x||this.touchStart.y!==this.touchEnd.y)&&(v=!0),this.isClick){if(l<this.navBarHeight*this.scale||v)return;if(-1===this.currentChapterIndex)if(this.novelCanvas.triggerCoverEvent({x:h,y:l}))return;var g={1:this.touchEnd,2:void 0,3:void 0}["".concat(this.turnType)];h>.65*f?p=this.notLoadNextChapter()?this.reloadChapter("next"):this.novelCanvas.canvasUtil.drawNextPage(g):h<.35*f&&(p=this.notLoadPreChapter()?this.reloadChapter("prev"):this.novelCanvas.canvasUtil.drawPrePage(g)),Promise.resolve(p).then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.costTime;r&&t.reportEveryTime({key:"book-reader-click-draw-cost-time",duration:r})}))}else{var m=h-f,x=Math.abs(m)>.08*f;switch(this.turnType){case 1:this.isTurnNext?x?p=this.notLoadNextChapter()?this.reloadChapter("next"):this.novelCanvas.canvasUtil.drawNextPage(this.touchEnd):(this.novelCanvas.canvasUtil.currentTextArt.movePage(1),p=this.novelCanvas.canvasUtil.drawPrePage(this.touchEnd)):x?p=this.notLoadPreChapter()?this.reloadChapter("prev"):this.novelCanvas.canvasUtil.drawPrePage(this.touchEnd):(this.novelCanvas.canvasUtil.currentTextArt.movePage(-1),p=this.novelCanvas.canvasUtil.drawNextPage(this.touchEnd));break;case 2:var I=(this.touchCurrent.x-this.touchLast.x)/(this.touchCurrent.time-this.touchLast.time),k=h-this.touchStart.x;this.isTurnNext?!o&&k<0&&I<=0&&!v?p=this.notLoadNextChapter()?this.reloadChapter("next"):this.novelCanvas.canvasUtil.drawNextPage(k):(this.novelCanvas.canvasUtil.currentTextArt.movePage(1),p=this.novelCanvas.canvasUtil.drawPrePage(k<-f?-f:k)):!o&&k>0&&I>=0&&!v?p=this.notLoadPreChapter()?this.reloadChapter("prev"):this.novelCanvas.canvasUtil.drawPrePage(k-f):(this.novelCanvas.canvasUtil.currentTextArt.movePage(-1),p=this.novelCanvas.canvasUtil.drawNextPage(k<f?k-f:0));break;case 3:this.isTurnNext?x?p=this.notLoadNextChapter()?this.reloadChapter("next"):this.novelCanvas.canvasUtil.drawNextPage(m):(this.novelCanvas.canvasUtil.currentTextArt.movePage(1),p=this.novelCanvas.canvasUtil.drawPrePage(m)):x?p=this.notLoadPreChapter()?this.reloadChapter("prev"):this.novelCanvas.canvasUtil.drawPrePage(m):(this.novelCanvas.canvasUtil.currentTextArt.movePage(-1),p=this.novelCanvas.canvasUtil.drawNextPage(m))}Promise.resolve(p).then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.costTime;r&&t.reportEveryTime({key:"book-reader-drag-draw-cost-time",duration:r})}))}this.isClick=!0,this.touchStart={},this.touchLast={},this.touchCurrent={},this.touchEnd={}}}}},canvasTouchCancel:function(e){this.isCanvasTouchEnable()&&this.canvasTouchEnd(e)},onShow:function(){var e=this;return i(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.isPageOnStage=!0,e.paramForPVIsReady&&e.sendReport("PV"),"number"==typeof e.currentChapterIndex&&(e.readerStartChapterIdx=e.currentChapterIndex),e.readingHistory={},e.readStartTime=Date.now(),e.didReport=!1,q.emit(F.eventReaderPageShow,{from:"pageEmit"}),e.autoTurnPage({eventType:A.readerShow,eventValue:!0}),e.popTimerPaused=!1,t.next=11,e.checkLoginStatusChange();case 11:2===e.guideType&&e.getCouponGuide();case 12:case"end":return t.stop()}}),t)})))()},onHide:function(){this.isPageOnStage=!1,this.didReport=!0,this.recordWhenPageHide(),this.paramForPVIsReady&&this.sendReport("PD"),this.reportMetrics(this.points),q.emit(F.eventReaderPageHide,{from:"pageEmit"}),this.autoTurnPage({eventType:A.readerShow,eventValue:!1}),this.popTimerPaused=!0,this.destroyObserver(),this.historyReadTime+=Date.now()-this.readStartTime},onUnload:function(){wx.hideLoading(),this.isPageOnStage=!1,this.pageUnLoadTriggered=!0,this.clearRefreshScreenBrightTimer(),this.didReport||(this.recordWhenPageHide(),this.paramForPVIsReady&&this.sendReport("PD"),this.reportMetrics(this.points)),this.destroyObserver(),Q(this,this.novelScene,"bookReader"),this.clearAndHideSwipeShowTimer(),this.commonPageDestory()},recordWhenPageHide:function(){var e=this;return i(a.default.mark((function t(){var r,n,o,i,s,d;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.data.isBookValid){t.next=2;break}return t.abrupt("return");case 2:if(r=Date.now()-e.readStartTime,n=e.getReadProgress(),o=e.getReadWordProgress(),i=e.getIsChapterEndPage(),e.reportReadingProgress({readProcess:n,wordReadProcess:o,readTime:r,isChapterEndPage:i}),s=e.calculateReadingWordCount(),d=s.wordCount,e.sendReport("MV","b_mtnovel_qnhvi45f_mv",{read_num:d,type:We[e.data.turn]}),"number"==typeof e.readerStartChapterIdx){t.next=13;break}return t.next=12,e.getCurrentIndex({chapterId:e.readerStartChapterId||0});case 12:e.readerStartChapterIdx=t.sent;case 13:e.sendReport("MV","b_mtnovel_qegbg4eh_mv",{entry_num:e.readerStartChapterIdx+1,exit_num:e.currentChapterIndex+1});case 14:case"end":return t.stop()}}),t)})))()},getReadProgress:function(){if(this.isInAudioPlayMode&&this.userReadMode===Fe&&this.listenReadMode===qe){var e=this.data,t=e.windowHeight-(e.statusBarHeight+e.barHeightInMMP+this.rpx2px(30));return this.currentPageIndex*t}return this.data.readingMode===C.vertical?this.data.showCover?this.lastScrollTop-this.data.coverHeight>0?this.lastScrollTop-this.data.coverHeight:0:this.lastScrollTop:this.currentPageIndex},getReadWordProgress:function(){var e=this.isInAudioPlayMode&&this.userReadMode===Fe&&this.listenReadMode===qe,t=this.data.readingMode===C.vertical;return e||t?-999:this.wordStartIndex||0},getIsChapterStartPage:function(){var e=!1;if(this.data.readingMode===C.vertical){0===this.lastScrollTop&&(e=!0)}else{if(!this.novelCanvas)return!1;e=0===this.currentPageIndex}return e},getIsChapterEndPage:function(){var e=!1;if(this.data.readingMode===C.vertical){var t=this.data.windowHeight;if(!this.readingHistory||!this.readingHistory[this.currentChapterId])return!1;var r=this.readingHistory[this.currentChapterId].chapterHeight;this.lastScrollTop+t>=r&&(e=!0)}else{if(!this.novelCanvas)return!1;e=this.currentPageIndex>=this.novelCanvas.artProvider.getCurrentChapterPages()-1}return e},initData:function(){var e=this;return i(a.default.mark((function t(){var r,n,o,i,s;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.sliderToastTimer=null,e.getGuideFromStorage(),r=e.bookInfo||{},n=r.bookName,o=r.collected,i=r.authorName,s=r.coverImageUrl,e.setData({bookName:n,collected:o,authorName:i,coverImageUrl:E(s,102,136)}),e.historyReadTime=0,e.readStartTime=Date.now();case 6:case"end":return t.stop()}}),t)})))()},getValidWordCount:function(e){return e?(e=Number((e/1e4).toFixed(1)))===Math.floor(e)?Math.floor(e):e:0},getCoverData:function(e){var t=e.introduction,r=void 0===t?"":t,n=e.wordCount,a=e.score,o=e.heat,i=e.coverImageUrl,s=e.bookName,d=e.authorName,c=e.bookStatus,u=e.collected,h={1:"连载中",2:"暂停",3:"已完结"}["".concat(c)],l=(r=I(r))&&r.length>=100?"".concat(r.slice(0,100),"..."):r;return n=this.getValidWordCount(n),o=L(o),a=H(a),i=E(i,102,136),{bookName:s,authorName:d,bookStatusText:h,introduction:l,fullIntroduction:r,introductionMore:r&&r.length>=100,totalWordCount:n,score:a,heat:o,coverImageUrl:i,collected:u,showCover:!0}},initCoverData:function(){var e=this,t=this.getCoverData(this.bookInfo);this.setData(o({},t),(function(){var t=e.createSelectorQuery();t.select(".cover-wrap").boundingClientRect(),t.exec((function(t){var r=(t&&t[0]||{}).height;e.setData({coverHeight:r})})),e.updateScrollViewContentHeight()}))},requestUserCategory:function(){var e=this;return new Promise((function(t,r){x({url:Ee,data:{},header:{token:e.token,uuid:e.uuid},success:function(e){var n=e&&e.data||{},a=n.code,o=n.data;0===a&&o?t(o):r({})},fail:function(){r({})}},{needCommonParam:!0})}))},isWelfareUserFunc:function(){var e=this;return Te("".concat(be.WELFARE_SCENE)).then((function(t){return!!(t.categories||[]).some((function(e){return e.type===U.WELFATE_USER}))&&(e.isWelfareUser=!0,!0)}))},viewScroll:_((function(e){this.updateInfoWhenScroll(e)}),(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.detail||{},r=t.scrollTop,n=0;if(this.readingHistory&&this.readingHistory[this.currentChapterId]&&(n=this.readingHistory[this.currentChapterId].chapterHeight||0),this.fontChangeLock)this.fontChangeLock=!1;else if(this.chapterContentLock)this.chapterContentLock=!1;else{var a=this.scrollViewContentHeight-this.data.windowHeight;if(this.data.hideBottomConfig||this.showBookContentPanel||n&&!(r<a)||this.changeBottomConfigVisible({hideBottomConfig:!0}),this.data.showCover){var o=this.data.hideTitleInMiniBar;r>200&&o?this.setData({hideTitleInMiniBar:!1}):r<100&&!o&&this.setData({hideTitleInMiniBar:!0})}this.lastScrollTop=r}})),updateInfoWhenScroll:function(){var e=arguments,t=this;return i(a.default.mark((function r(){var n,i,s,d,c,u,h,l,p,f,v,g;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:{},i=n.detail||{},s=i.scrollTop,!t.readingHistory||!t.readingHistory[t.currentChapterId]){r.next=11;break}if(d=t.data.windowHeight,c=t.readingHistory[t.currentChapterId],u=c.scrollTopMax,h=c.chapterHeight,l=c.scrollTopInit,p=c.chapterWordCount,s>u&&(f=s-l,v=s+d>=h?f+d:f,g=h>0?v/h>=1?1:v/h:0,t.readingHistory[t.currentChapterId]=o(o({},t.readingHistory[t.currentChapterId]),{},{scrollTopMax:s,readingWordCount:Math.floor(g*p)})),h){r.next=9;break}return r.next=9,t.updateChapterHeight(t.currentChapterId);case 9:r.next=12;break;case 11:t.currentChapterId&&(t.readingHistory[t.currentChapterId]={chapterWordCount:t.data.wordCount,scrollTopInit:s,scrollTopMax:s,chapterHeight:0,readingWordCount:0});case 12:t.recordUserAction(),t.recordReadCompeleteChapter();case 14:case"end":return r.stop()}}),r)})))()},getChapterHeight:function(){var e=this;return new Promise((function(t){var r=e.createSelectorQuery();r.select("#chapter-content").boundingClientRect(),r.exec((function(e){var r=e&&e[0]||{},n=r.height,a=r.top;t({height:n,top:a})}))}))},updateChapterHeight:function(e){var t=this;return i(a.default.mark((function r(){var n,i;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,t.getChapterHeight();case 2:n=r.sent,i=n.height,e&&(t.readingHistory[e]=o(o({},t.readingHistory[e]),{},{chapterHeight:i})),t.updateScrollViewContentHeight();case 6:case"end":return r.stop()}}),r)})))()},calculateReadingWordCount:function(){var e=this,t=0;return Object.keys(this.readingHistory||{}).forEach((function(r){var n=e.readingHistory[r].readingWordCount;t+=n})),{wordCount:t}},reportReadingProgress:function(){var e=arguments,t=this;return i(a.default.mark((function r(){var n,o,i,s,d,c,u,h,l,p,f;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=e.length>0&&void 0!==e[0]?e[0]:{},o=n.wordReadProcess,i=void 0===o?0:o,s=n.readProcess,d=void 0===s?0:s,c=n.readTime,u=void 0===c?0:c,h=n.isChapterEndPage,l=void 0!==h&&h,r.next=3,t.getBookId();case 3:return p=r.sent,x({url:Be,method:"POST",header:{token:t.token,uuid:t.uuid},data:{bookId:p,chapterId:+t.currentChapterId,readWordProcess:i,readProcess:d,readTime:u,readChapterEnd:l}},{needCommonParam:!0}),r.next=7,t.getCurrentIndex({chapterId:t.currentChapterId});case 7:f=r.sent,q.emit(F.eventRefreshShelf,{bookId:p,chapterId:+t.currentChapterId,readChapterEnd:l,chapterIndex:f,readTime:Date.now(),chapterName:t.allChapterList&&t.allChapterList[f]&&t.allChapterList[f].chapterName});case 9:case"end":return r.stop()}}),r)})))()},getValidConfig:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t={themeName:"yellow",fontSize:23};if(e.themeName){var r=e.themeName;l(r)&&(t.themeName=r)}if(e.fontSize){var n=e.fontSize;n>=15&&n<=40&&(t.fontSize=n)}return t},reportReaderConfig:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};x({url:Ae,data:{platform:Le?1:2,config:e},method:"POST",header:{token:this.token,uuid:this.uuid}},{needCommonParam:!0})},getGuideFromStorage:function(){try{this.hasGuided=wx.getStorageSync("novel-reader-guide")}catch(e){this.hasGuided=!0}},closeGuideLeft:function(){this.closeGuide(),this.sendReport("MC",Ye,{type:"左侧空白区域"})},closeGuideRight:function(){this.closeGuide(),this.sendReport("MC",Ye,{type:"右侧空白区域"})},closeGuide:function(){this.setData({showGuide:!1}),wx.setStorage({key:"novel-reader-guide",data:!0})},closeGuideAndOpenConfig:function(){this.closeGuide(),this.sendReport("MC",Ye,{type:"中间区域"}),this.changeBottomConfigVisible({hideBottomConfig:!1})},goToPrevChapterInBtn:function(){this.goToPrevChapter(),this.sendReport("MC",Ke,{button_name:"向前翻页",type:We[this.data.turn]})},goToNextChapterInBtn:function(){this.goToNextChapter(),this.sendReport("MC",Ke,{button_name:"向后翻页",type:We[this.data.turn]})},goToPrevChapterInConfig:function(){var e=this;return i(a.default.mark((function t(){var r,n,o,i,s;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data,n=r.readingMode,o=r.prevChapterExist,i=n===C.vertical,!o){t.next=14;break}if(i?(s=e.prevChapter.chapterId,e.showSliderToast({findChapterId:s})):e.showSliderToast({findChapterIndex:e.currentChapterIndex-1}),e.clearSliderToastTimer(),e.sliderToastTimer=setTimeout((function(){e.setData({sliderInfoIsVisible:!1})}),2e3),!i){t.next=11;break}return t.next=9,e.goToPrevChapter();case 9:t.next=13;break;case 11:return t.next=13,e.updateArtProvider({artIndex:e.currentChapterIndex-1,artPage:0});case 13:e.updateSliderValue();case 14:case"end":return t.stop()}}),t)})))()},goToNextChapterInConfig:function(){var e=this;return i(a.default.mark((function t(){var r,n,o,i,s;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data,n=r.readingMode,o=r.nextChapterExist,i=n===C.vertical,!o){t.next=14;break}if(i?(s=e.nextChapter.chapterId)&&e.showSliderToast({findChapterId:s}):e.showSliderToast({findChapterIndex:e.currentChapterIndex+1}),e.clearSliderToastTimer(),e.sliderToastTimer=setTimeout((function(){e.setData({sliderInfoIsVisible:!1})}),2e3),!i){t.next=11;break}return t.next=9,e.goToNextChapter();case 9:t.next=13;break;case 11:return t.next=13,e.updateArtProvider({artIndex:e.currentChapterIndex+1,artPage:0});case 13:e.updateSliderValue();case 14:case"end":return t.stop()}}),t)})))()},goToPrevChapter:function(){var e=this;return i(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.prevChapter){t.next=3;break}return t.next=3,e.goToChapter(e.prevChapter);case 3:case"end":return t.stop()}}),t)})))()},goToNextChapter:function(){var e=this;return i(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.nextChapter){t.next=3;break}return t.next=3,e.goToChapter(e.nextChapter);case 3:case"end":return t.stop()}}),t)})))()},goToChapter:function(){var e=arguments,t=this;return i(a.default.mark((function r(){var n,i,s,d,c,u,h,l,p,f,v,g,C,x,I,k,w,b,T,P,S,M,y,R,A,B,U,D,N,_,E;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:{},i=n.chapterId,s=n.detail,d=e.length>1&&void 0!==e[1]?e[1]:{},c=d.showCover,u=void 0!==c&&c,h=d.scrollTop,l=void 0===h?0:h,p=d.wordReadProcess,s&&s.chapterId&&(i=s.chapterId),s&&s.needHideBottomConfig&&t.changeBottomConfigVisible({hideBottomConfig:!0}),f=null,i!==t.lastReadChapterId||!t.lastReadChapterContent){r.next=10;break}f=t.lastReadChapterContent,t.lastReadChapterContent=null,r.next=30;break;case 10:return r.next=12,t.getChapterContentUrl(i);case 12:if(r.t0=r.sent,r.t0){r.next=15;break}r.t0={};case 15:return v=r.t0,g=v.chapterUrl,C=v.useTTSSentence,x=v.isNewStructure,r.t1=t,r.t2=g,r.next=23,t.getBookId();case 23:return r.t3=r.sent,r.t4=i,r.t5=C,r.t6=x,r.next=29,r.t1.getChapterContent.call(r.t1,r.t2,r.t3,r.t4,r.t5,r.t6);case 29:f=r.sent;case 30:return k=(I=f).title,w=I.paragraphs,b=I.wordCount,T=void 0===b?0:b,P=(k||{}).text,S=void 0===P?"":P,M=t.getRenderData({chapterName:S,paragraphs:w,wordReadProcess:p,scrollTop:l}),R=(y=M||{}).chapterCt,A=y.contentPosition,B=void 0===A?{}:A,"number"!=typeof p&&(t.lastScrollTop=l),t.chapterContentLock=!0,t.currentChapterId=i,t.setData(o({chapterName:S,chapterContent:R,showCover:u,wordCount:T,scrollTop:l,currentChapterId:i},B),(function(){var e=Date.now();t.setPointInfo("FMP","endTime",e),t.setPointInfo("launch-FMP","endTime",e),t.setPointInfo("first-chapter-render","endTime",e);var r=(0,m().getFmpPointName)(t.novelScene).fmpPointName;if(t.perfController.setPointAndReport(r,{endTime:e},!0),p&&B.scrollIntoViewId){var n=t.createSelectorQuery();n.select(".scroll-view-content").boundingClientRect(),n.exec((function(e){var r=(e&&e[0]||{}).top;t.lastScrollTop=Math.abs(r)}))}})),r.next=40,t.getNavMap();case 40:return U=r.sent,D=U.navMap,N=D[i]||{},_=N.prev,E=N.next,t.prevChapter=_,t.nextChapter=E,t.setData({prevChapterExist:!!_,nextChapterExist:!!E,hideTitleInMiniBar:!1}),r.next=48,t.getCurrentIndex({chapterId:i});case 48:return t.currentChapterIndex=r.sent,i&&!t.readingHistory[i]&&(t.readingHistory[i]={chapterWordCount:T,scrollTopInit:l,scrollTopMax:l,chapterHeight:0,readingWordCount:0}),t.checkListenGuide({checkType:"changeChapter"}),r.abrupt("return",{chapterId:i,wordCount:T});case 52:case"end":return r.stop()}}),r)})))()},goToChapterById:function(){var e=arguments,t=this;return i(a.default.mark((function r(){var n,o,i;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:{},o=n.detail,!(t.data.readingMode===C.vertical)){r.next=7;break}return r.next=5,t.goToChapter({detail:o});case 5:r.next=13;break;case 7:return r.next=9,t.getCurrentIndex({chapterId:o.chapterId});case 9:return i=r.sent,r.next=12,t.updateArtProvider({artIndex:i,artPage:0});case 12:t.lightHideBottomConfig();case 13:t.recordReadCompeleteChapter();case 14:case"end":return r.stop()}}),r)})))()},getCurrentIndex:function(){var e=arguments,t=this;return i(a.default.mark((function r(){var n,o,i,s;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:{},o=n.chapterId,i=0,!(t.allChapterList&&t.allChapterList.length>0)){r.next=6;break}r.t0={allChapterList:t.allChapterList},r.next=9;break;case 6:return r.next=8,t.getNavMap();case 8:r.t0=r.sent;case 9:return s=r.t0,(s.allChapterList||[]).some((function(e,t){return(e||{}).chapterId===o&&(i=t,!0)})),r.abrupt("return",i);case 13:case"end":return r.stop()}}),r)})))()},goToCover:function(e){var t=this;return i(a.default.mark((function r(){var n,o,i,s,d,c,u,h,l,p;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(o=(n=e||{}).chapterId,i=n.chapterUrl,s=n.detail,d=(s||{}).needHideBottomConfig,t.data.readingMode!==C.vertical){r.next=21;break}if(t.initCoverData(t.bookInfo),!o||!i){r.next=9;break}return r.next=7,t.goToChapter({chapterId:o,chapterUrl:i,detail:{needHideBottomConfig:d}},{showCover:!0});case 7:r.next=18;break;case 9:return r.next=11,t.getNavMap();case 11:if(c=r.sent,u=c.navMap,h=(void 0===u?{}:u).head||{},l=h.chapterId,p=h.chapterUrl,!l||!p){r.next=18;break}return r.next=18,t.goToChapter({chapterId:l,chapterUrl:p,detail:{needHideBottomConfig:d}},{showCover:!0});case 18:t.setData({hideTitleInMiniBar:!0}),r.next=26;break;case 21:if(!t.novelCanvas){r.next=26;break}return r.next=24,t.updateArtProvider({artIndex:-1,artPage:0});case 24:t.setData({hideTitleInMiniBar:!1}),t.lightHideBottomConfig();case 26:t.reportCoverInform();case 27:case"end":return r.stop()}}),r)})))()},gotoScore:function(){wx.navigateTo({url:"/pages/community/bookComment/index?bookId=".concat(this.bookId)})},gotoPageDetail:function(){var e=Le?"/pages/community/bookIntroduction/index?bookId=".concat(this.bookId):"plugin://novel/community/bookIntroduction?bookId=".concat(this.bookId);wx.navigateTo({url:e})},openIntroductionDialog:function(){var e=this;this.bookInfo&&this.setData({showIntroductionDialog:!0,fullIntroduction:I(this.bookInfo.introduction)},(function(){e.sendReport("MV","b_mtnovel_gdcjxqij_mv")}))},hideIntroductionDialog:function(){var e=this;this.setData({showIntroductionDialog:!1},(function(){e.sendReport("MC","b_mtnovel_gdcjxqij_mc")}))},reportCoverInform:function(){if(!this.reportInformBtn){this.reportInformBtn=!0,this.sendReport("MV","b_mtnovel_bk9df6uy_mv"),this.sendReport("MV","b_mtnovel_2419e8b2_mv");var e=this.getCoverData(this.bookInfo);e&&e.introductionMore&&this.sendReport("MV","b_mtnovel_fvuqvo50_mv");var t=this.data.readingMode===C.vertical;this.sendReport("MV","b_mtnovel_ka7ucetz_mv",{type:t?"上滑引导":"左滑引导"})}},updateSliderValue:function(){var e=this,t=0;(this.allChapterList||[]).some((function(r,n){return(r||{}).chapterId===e.currentChapterId&&(t=n,!0)})),this.setData({sliderValue:t})},lightHideBottomConfig:function(){this.data.hideBottomConfig||(this.setData({hideBottomConfig:!0,sliderInfoIsVisible:!1}),this.clearRefreshScreenBrightTimer())},changeBottomConfigVisible:function(){var e=arguments,t=this;return i(a.default.mark((function r(){var n,o,i,s,d,c,u,h,l,p,f,v,g,m,x,I,k,w,b;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:{},!t.preventShowConfigOnce){r.next=4;break}return t.preventShowConfigOnce=!1,r.abrupt("return");case 4:if(o=t.data.readingMode===C.vertical,i=t.data,s=i.hideBottomConfig,d=i.windowWidth,c=i.windowHeight,u=i.statusBarHeight,o){r.next=25;break}if(h=(n||{}).detail,p=(l=h||{}).x,f=l.y,!(-1!==t.currentChapterIndex&&f&&f<u+t.rpx2px(80))){r.next=12;break}return t.onNavBackBtnClick(),r.abrupt("return");case 12:if(!p){r.next=18;break}if(!(p>2*(v=d&&d/3)||p<v)){r.next=18;break}return t.lightHideBottomConfig(),r.abrupt("return");case 18:if(-1!==t.currentChapterIndex){r.next=25;break}if(g=t.informHotRegion||{},m=g.top,x=g.bottom,m=m||.66*c,x=x||c,!(f*t.scale>=m&&f*t.scale<=x)){r.next=25;break}return t.goToUserInform(),r.abrupt("return");case 25:I=Object.prototype.hasOwnProperty.call(n,"hideBottomConfig"),k=!1;try{w=wx.getStorageSync("novel-set-reddot")}catch(e){w=!1}(b=I?n.hideBottomConfig:!s)||w||!t.turnNextPageCount&&!t.turnPrePageCount||(k=!0),t.allChapterList&&t.allChapterList.length>0&&(t.setData({sliderMax:t.allChapterList.length-1,sliderInfoIsVisible:!1,hideBottomConfig:I?n.hideBottomConfig:!s,showSetRedDot:k,readingPercent:t.caclulateReadingPercent()},(function(){if(n.showBookContentsImmediately){var e=t.selectComponent("#readerConfig");e&&e.showBookContents()}})),t.updateSliderValue(),t.clearRefreshScreenBrightTimer()),b||t.clearAndHideSwipeShowTimer(),t.reportBottomConfig(),t.reportAddToShelf();case 34:case"end":return r.stop()}}),r)})))()},reportBottomConfig:function(){this.reportBottomConfigMv||this.data.hideBottomConfig||(this.reportBottomConfigMv=!0,this.sendReport("MV","b_mtnovel_s34oo6bi_mv",{button_name:"目录",sub_title:""}),this.sendReport("MV","b_mtnovel_s34oo6bi_mv",{button_name:"夜间",sub_title:""}),this.sendReport("MV","b_mtnovel_s34oo6bi_mv",{button_name:"设置",sub_title:this.data.showSetRedDot?"字号":""}))},reportAddToShelf:function(){this.data.collected||this.reportAddToShelfMv||this.data.hideBottomConfig||(this.reportAddToShelfMv=!0,this.sendReport("MV","b_mtnovel_0dlughf5_mv"))},reportNavBackBtn:function(){this.reportNavBackBtnMv||(this.reportNavBackBtnMv=!0,this.sendReport("MV","b_mtnovel_co9rqrau_mv"))},hideRedDot:function(){this.setData({showSetRedDot:!1})},showSliderToast:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.findChapterId,r=e.findChapterIndex;this.clearSliderToastTimer();var n={},a=this.allChapterList.length>0?this.allChapterList.length-1:1;(this.allChapterList||[]).some((function(e,o){var i=e||{},s=i.chapterName;return(i.chapterId===t||r===o)&&(n={chapterName:s,percent:Math.round(100*o/a)},!0)}));var i=this.data.sliderInfoIsVisible,s=i?{toastInfo:n}:{toastInfo:n,sliderInfoIsVisible:!0};this.setData(o({},s))},dragSlider:function(e){var t=(e&&e.detail||{}).value,r=void 0===t?0:t;this.showSliderToast({findChapterIndex:r})},changeContent:function(e){var t=this;return i(a.default.mark((function r(){var n,o,i,s,d,c,u,h,l,p,f;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e&&e.detail||{},o=n.value,i=void 0===o?0:o,s=n.inhaleOriginPoint,d=void 0!==s&&s,c=t.allChapterList[i]||{},u=c.chapterId,h=c.chapterUrl,!u){r.next=25;break}if(!(t.data.readingMode===C.vertical)){r.next=17;break}if(!d){r.next=13;break}return r.next=8,t.caclulateOriginProcess();case 8:return l=r.sent,r.next=11,t.goToChapter({chapterId:u,chapterUrl:h},{scrollTop:l});case 11:r.next=15;break;case 13:return r.next=15,t.goToChapter({chapterId:u,chapterUrl:h});case 15:r.next=23;break;case 17:return r.next=19,t.caclulateOriginProcess();case 19:return p=r.sent,f=d?p:0,r.next=23,t.updateArtProvider({artIndex:i,artPage:f});case 23:t.updateSliderValue(),t.showSliderToast({findChapterId:u});case 25:t.clearSliderToastTimer(),t.sliderToastTimer=setTimeout((function(){t.setData({sliderInfoIsVisible:!1})}),2e3),d&&(t.originProcess=null);case 28:case"end":return r.stop()}}),r)})))()},clearSliderToastTimer:function(){this.sliderToastTimer&&clearTimeout(this.sliderToastTimer)},changeFontSize:function(e){var t=this;return i(a.default.mark((function r(){var n,o,i;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.detail.value,o=t.data.readingMode===C.vertical,t.setData({fontSize:n},(function(){o&&t.updateChapterHeight(t.currentChapterId)})),t.fontChangeLock=!0,o){r.next=9;break}return i=t.getDynamicThemeConfig(),t.novelCanvas.updateCanvas(i),r.next=9,t.updateArtProvider({artIndex:t.currentChapterIndex,artPage:t.currentPageIndex,setting:i});case 9:t.reportReaderConfig({fontSize:n});case 10:case"end":return r.stop()}}),r)})))()},changeThemeFromConfig:function(e){this.changeTheme(e.detail)},changeTheme:function(e){var t=this;return i(a.default.mark((function r(){var n,i,s,d,c,u,p,v,g,m,x,I,k,w,b,T,P,S;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(i=(n=e||{}).currentTarget,s=n.type,d=n.isPageRefresh,c=void 0!==d&&d,u=i&&i.dataset||{},p=u.theme,v=h(p),g=t.data.themeConfig.fontColor,m=v.fontColor,x=o(o({},v),{},{name:p}),t.needShowBottonConfig?t.setData({themeConfig:x,hideBottomConfig:!1}):t.setData({themeConfig:x}),"black"!==p)t.latestLightTheme=p,wx.setStorage({key:"novel-latest-light",data:p});else{I="";try{I=wx.getStorageSync("novel-latest-light"),l(I)||(I="yellow")}catch(e){I="yellow"}t.latestLightTheme=I}if(t.data.readingMode===C.vertical||!t.novelCanvas){r.next=20;break}if(k=t.getDynamicThemeConfig(),-1!==t.currentChapterIndex){r.next=14;break}return r.next=14,t.novelCanvas.updateCoverThemeImage(k.coverConfig);case 14:w=0,400,b=function(e,t,r,n){return r*(e/=n)*e*e+t},T=function(e){k.fontColor=e,!c&&t&&t.novelCanvas&&t.novelCanvas.updateCanvasAndRepaint&&t.novelCanvas.updateCanvasAndRepaint(k)},P=function(){var e=f(g),t=f(m),r=Math.floor(b(w,e[0],t[0]-e[0],400)),n=Math.floor(b(w,e[1],t[1]-e[1],400)),a=Math.floor(b(w,e[2],t[2]-e[2],400)),o=b(w,e[3],t[3]-e[3],400),i="rgba(".concat([r,n,a,o].join(),")");T(i)},g&&m?S=setInterval((function(){P(),(w+=40)>=400&&(T(m),clearInterval(S))}),40):setTimeout((function(){T(m)}),400);case 20:"tap"===s&&t.reportReaderConfig({themeName:p});case 21:case"end":return r.stop()}}),r)})))()},changeWhiteBlackTheme:function(){var e=(this.data.themeConfig||{}).name;e="black"===e?this.latestLightTheme:"black",this.changeTheme({currentTarget:{dataset:{theme:e}},type:"tap"}),this.sendReport("MC","b_mtnovel_s34oo6bi_mc",{button_name:"夜间",sub_title:""})},changeTurnEvent:function(e){var t=(e||{}).detail,r=(t||{}).type,n=(t&&t.dataset||{}).turn,a=void 0===n?"":n;this.changeTurnMode({turn:a,type:r})},changeTurnMode:function(e){var t=this;return i(a.default.mark((function r(){var n,i,s,d,c,u,h,l,p,f,v,g,m,x,I,k,w,b,T,P,S,M,y,A;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.turn,i=void 0===n?"":n,s=e.type,d=e.changeUserReadMode,c=void 0===d||d,u=e.wordReadProcess,(h=t.data.turn)!==i||"tap"!==s){r.next=4;break}return r.abrupt("return");case 4:if(1===(l=He[i])&&(l=2),"tap"!==s){r.next=12;break}if(!t.isInAudioPlayMode||l!==Fe){r.next=10;break}return wx.showToast({icon:"none",title:"听书模式仅支持覆盖或平移的翻页方式"}),r.abrupt("return");case 10:t.reportReaderConfig({readMode:l}),z(R.READER_USER_CHANGE_SET,{novelScene:t.novelScene,turnChange:"".concat(h," to ").concat(i)});case 12:if(!l){r.next=34;break}if(p=t.data,f=p.windowHeight,v=p.statusBarHeight,g=p.barHeightInMMP,m=f-(v+g+t.rpx2px(30)),!(l<4)){r.next=22;break}return t.data.readingMode===C.vertical&&t.currentChapterId&&t.readingHistory[t.currentChapterId]&&(x=t.readingHistory[t.currentChapterId],I=x.scrollTopInit,k=x.scrollTopMax,w=Math.floor((I||0)/m),t.currentPageIndex=Math.floor((k||0)/m),t.readingHistory[t.currentChapterId]=o(o({},t.readingHistory[t.currentChapterId]),{},{pageInit:w,pageMax:t.currentPageIndex})),r.next=19,t.initNovelCanvas({mode:l,wordReadProcess:u});case 19:t.setData({turn:i,readingMode:C.horizontal}),r.next=34;break;case 22:if(4!==l){r.next=34;break}if(t.setData({turn:i,readingMode:C.vertical}),-1!==t.currentChapterIndex){r.next=29;break}return r.next=27,t.goToCover();case 27:r.next=34;break;case 29:return b=t.allChapterList[t.currentChapterIndex],T=b.chapterId,P=b.chapterUrl,S=b.wordCount,M=t.currentPageIndex*m,t.currentChapterId&&t.readingHistory[t.currentChapterId]&&(y=t.readingHistory[t.currentChapterId].pageInit,A=(void 0===y?0:y)*m,t.readingHistory[t.currentChapterId]=o(o({},t.readingHistory[t.currentChapterId]),{},{scrollTopInit:A,scrollTopMax:M,chapterHeight:0,chapterWordCount:S})),r.next=34,t.goToChapter({chapterId:T,chapterUrl:P},{scrollTop:M});case 34:i&&h&&t.sendReport("MC","b_mtnovel_m3zk9od2_mc",{button_name:We[i],type:We[h]}),c&&(t.userReadMode=l);case 36:case"end":return r.stop()}}),r)})))()},setCustomData:function(){var e=this;this.readerShow=!0;var t=m().globalApp;t.getSysInfo((function(r){var n=r||{},a=n.statusBarHeight,o=n.windowWidth,i=n.windowHeight,s=t.getMenuRect(r),d=Math.floor(16/(750/o)),c=Math.floor(50/(750/o)),u=Math.floor(88/(750/o)),h=s.top,l=s.height,p=h+l+d,f={customTop:h,customHeight:l,headBottom:d,shelfTop:c,statusBarHeight:a,customBarHeight:p,barHeightInMMP:u,windowWidth:o,windowHeight:i,coverBorderHeight:Math.floor(12/(750/o)),canvasSideMargin:Math.floor(48/(750/o)),fontScale:750/o,contentPadding:Le?u+a:p};e.setData(f),e.setInitialRenderingCache(f)}))},onBeforeUnload:function(){this.closeAudioPlayer()||(this.preventTurnPage=!0,this.sendReport("MC","b_mtnovel_co9rqrau_mc",{type:2}),Le&&this.navBack())},openAudioPlayer:function(){var e=this.selectComponent("#audio-player");return!!e&&e.tapListen({type:"autoPlay"})},closeAudioPlayer:function(){var e=this.selectComponent("#audio-player");return!!e&&e.hiddenAudioPlayer()},back:function(){var e=getCurrentPages()||[],t=this.novelScene||"",r=this.options,n=r.from,a=void 0===n?"":n,o=r.pageFrom;r.directlyBack?wx.navigateBack():1===e.length||this.bookRecommend&&"welfare"!==o&&!["0223","0204"].includes(t)?$({url:Le?"/pages/index/index?novelScene=".concat(t,"&from=").concat(a):"plugin://novel/index?novelScene=".concat(t,"&from=").concat(a)}):wx.navigateBack()},onNavBackBtnClick:function(){this.sendReport("MC","b_mtnovel_co9rqrau_mc",{type:1}),this.navBack()},navBack:function(){var e=arguments,t=this;return i(a.default.mark((function r(){var n,o;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:{},o=n.force,!(void 0!==o&&o)){r.next=4;break}return t.back(),r.abrupt("return");case 4:if(!t.isForceBack){r.next=7;break}return t.back(),r.abrupt("return");case 7:t.shouldShowLeaveModal()?(t.doShowLeaveModal(),t.isSkipLeaveModal=!0):t.shouldShowStopNewUserBackModal()?(t.doShowStopNewUserBackModal(),t.isForceBack=!0):t.shouldShowAdd2ShelfModal()?(t.doShowAdd2ShelfModal(),t.isForceBack=!0):t.back();case 8:case"end":return r.stop()}}),r)})))()},shouldShowLeaveModal:function(){if(this.isSkipLeaveModal)return!1;if(!this.token)return!1;if(!this.isWelfareUser)return!1;try{var e=wx.getStorageSync("novel-leave-date");if(!e)return!0;e=parseInt(e,10);var t=Date.now();if(Math.floor(t/864e5)!==Math.floor(e/864e5))return!0;var r=wx.getStorageSync("novel-leave-count");if(!r)throw{msg:"leaveCount 应该被set storage过"};return(r=parseInt(r,10))<3}catch(e){return!1}},doShowLeaveModal:function(){this.setData({showLeaveModal:!0})},shouldShowStopNewUserBackModal:function(){return!!this.isNewUser&&(this.newUserTimer&&(clearTimeout(this.newUserTimer),this.newUserTimer=void 0),!0)},doShowStopNewUserBackModal:function(){this.setData({showStopNewUserBackType:"leave",showStopNewUserBackModal:!0})},doShowAdd2ShelfModal:function(){this.setData({bookHeat:L(this.bookInfo.heat),showAddToShelfModal:!0}),this.sendReport("MV","b_mtnovel_x5jt44x2_mv",{button_name:"下次再说"}),this.sendReport("MV","b_mtnovel_x5jt44x2_mv",{button_name:"立即加入"})},shouldShowAdd2ShelfModal:function(){if(!this.data.isBookValid||!this.bookInfo||!this.data.hasLoad)return!1;var e=this.data.collected;return(void 0===e||!e)&&(!!(this.historyReadTime+(Date.now()-this.readStartTime)>=6e4||this.hasReadCompleteChapter)||!!this.isAdd2ShelfShowByBackend)},addToShelfWithSubs:function(){var e=this;return i(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,k([Je,Qe,Xe],"阅读器页右上角-加入书架",e.novelScene);case 2:e.onClickAddToShelf();case 3:case"end":return t.stop()}}),t)})))()},onClickAddToShelf:function(e){this.recordUserAction();var t=((e||{}).detail||{}).needClosePage;this.addToShelf({needClosePage:t,type:"clickBtn"})},addToShelf:function(e){var t=this;return i(a.default.mark((function n(){var i,s,d,u,h;return a.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(i=e.needClosePage,s=e.type,!t.addToShelfLock&&!t.data.collected){n.next=3;break}return n.abrupt("return");case 3:return t.addToShelfLock=!0,i||"clickBtn"!==s||t.sendReport("MC","b_mtnovel_0dlughf5_mc"),n.next=7,ee();case 7:if(n.t0=n.sent,n.t0){n.next=10;break}n.t0={};case 10:return d=n.t0,u=d.fingerprint,h=r(d,c),n.t1=x,n.t2=De,n.next=17,t.getBookId();case 17:n.t3=n.sent,n.t4=[n.t3],n.t5=u,n.t6={bookViewIds:n.t4,fingerprint:n.t5},n.t7=o({token:t.token,uuid:t.uuid},h),n.t8=function(e){t.addToShelfLock=!1;var r=(e||{}).data.code;0===r&&t.setData({collected:!0,showAddToShelfModal:!1}),wx.showToast({title:0===r?"已加入书架":"加入失败，请稍后再试",icon:0===r?"success":"none",mask:!0}),i&&setTimeout((function(){t.navBack()}),1e3)},n.t9=function(){t.addToShelfLock=!1,wx.showToast({title:"网络异常，请稍后再试",icon:"none"})},n.t10={url:n.t2,data:n.t6,method:"POST",useSign:!0,mtSecuritySign:!0,header:n.t7,success:n.t8,fail:n.t9},n.t11={needCommonParam:!0},(0,n.t1)(n.t10,n.t11);case 27:case"end":return n.stop()}}),n)})))()},closeAddToShelfModal:function(e){var t=(e&&e.detail||{}).navBack;this.setData({showAddToShelfModal:!1}),t&&this.navBack()},hideHookModal:function(){this.setData({showHookModal:!1}),this.popTimerInit=!0},getCouponGuide:function(){this.setData({getGuideTag:Date.now()})},saveTaskInfo:function(e){var t=(e||{}).detail||{},r=t.activityId,n=t.curTaskId,a=t.guideType;this.activityId=r,this.curTaskId=n,this.guideType=a,this.setData({activityId:r,curTaskId:n,showCouponGuide:1===a||2===a}),1===a&&this.getLocalCity()},getLocalCity:function(){var e=this;this.cityId||m().citySDK.getLocalCity().then((function(t){var r=(t||{}).id;e.cityId=r||999999})).catch((function(){e.cityId=999999})).then((function(){999999===e.cityId&&z("free_novel_reader_unknown_city",{novelScene:e.novelScene,channel:S})}))},getCouponInfo:function(){var e=this;return i(a.default.mark((function t(){var r,n,i,s;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=j(e.novelScene),n=r.terminalCode,i=r.sceneValue,t.next=3,G();case 3:if(t.t0=t.sent,t.t0){t.next=6;break}t.t0={};case 6:s=t.t0,x({url:_e,method:"POST",data:o({sceneValue:i,terminalCode:n,activityId:e.data.activityId,taskId:e.data.curTaskId,cityId:e.cityId},s),header:{token:e.token,uuid:e.uuid},useSign:!0,mtSecuritySign:!0,success:function(t){var r=(t||{}).data||{},n=r.code,a=r.data;if(0===n&&a){var o=(a||{}).awardInfo,i=void 0===o?{}:o;i.success=!0,i.requestError=!1,i.novelScene=e.novelScene,e.setData({awardInfo:i})}else{var s={success:!1,requestError:!1};s.reasonCode=6005===n?1:6007===n?2:3,s.novelScene=e.novelScene,s.activityId=e.data.activityId,s.taskId=e.data.curTaskId,e.setData({awardInfo:s})}},fail:function(){e.setData({awardInfo:{requestError:!0}})},complete:function(){e.sendCoupon()}},{needCommonParam:!0});case 8:case"end":return t.stop()}}),t)})))()},sendCoupon:function(){this.setData({showCouponModal:!0})},closeCouponModal:function(){var e=this;this.setData({showCouponModal:!1},(function(){e.getCouponGuide()}))},showCouponModalEvent:function(e){var t=(e||{}).detail,r=void 0===t?{}:t;this.setData({showCouponModal:!0,awardInfo:o(o({},r),{},{success:!(!r||!r.success)})})},showCouponTaskEvent:function(e){var t=(e||{}).detail||{},r=t.currentTime,n=t.remainingTime;this.setData({showCouponTask:!0,currentTime:r,remainingTime:n})},hideCouponTask:function(){this.setData({showCouponTask:!1}),q.emit(F.eventReaderTaskHide,{from:"taskModalEmit"})},closeLeaveModal:function(e){this.setData({showLeaveModal:!1}),e&&e.detail&&e.detail.isReturn&&(this.shouldShowStopNewUserBackModal()?(this.doShowStopNewUserBackModal(),this.isForceBack=!0):this.shouldShowAdd2ShelfModal()?(this.doShowAdd2ShelfModal(),this.isForceBack=!0):this.back())},closeNewUserWelfareModal:function(){var e=this;this.setData({showNewUserWelfareModal:!1}),this.isNewUserActioned=!1,this.newUserTimer=setTimeout((function(){e&&e.setData&&(e.isNewUserActioned||(e.setData({showStopNewUserBackType:"stay",showStopNewUserBackModal:!0}),e.isShowedStopNewUserBackModal=!0))}),1e3*this.newUserInactivityTimeout)},closeStopNewUserBackModal:function(){this.setData({showStopNewUserBackModal:!1})},goToUserInform:function(){this.sendReport("MC","b_mtnovel_bk9df6uy_mc"),wx.navigateTo({url:Le?"/pages/inform/index":"plugin://novel/inform"})},triggerLxReportForListen:function(e){var t=e&&e.detail||{},r=t.method,n=t.bid,a=t.valLab,o=void 0===a?{}:a,i=t.tag,s=t.reportEveryTime,d=t.useVirtuleCid,c=void 0!==d&&d;Array.isArray(this.listentLxMVRecord)||(this.listentLxMVRecord=[]),r&&n&&(!s&&"MV"===r&&this.listentLxMVRecord.includes(n)||(this.sendReport(r,n,o,i,!1,c),this.listentLxMVRecord.push(n)))},triggerSendReport:function(e){var t=e.detail||{},r=t.method,n=t.bid,a=t.vallab,o=void 0===a?{}:a,i=t.tag;r&&n&&this.sendReport(r,n,o,i)},sendReport:function(e,t){var r=arguments,n=this;return i(a.default.mark((function i(){var s,d,c,u,h,l,p,f,v,g,C,x,I;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(s=r.length>2&&void 0!==r[2]?r[2]:{},d=r.length>3?r[3]:void 0,c=r.length>4&&void 0!==r[4]&&r[4],u=r.length>5&&void 0!==r[5]&&r[5],n.lxSDK||(h=m(),l=h.lxSDK,n.lxSDK=l),p=n.options,f=p.queryId,v=p.searchId,g=p.keyword,C={item_id:-999,pageinfo:n.novelScene||"",global_id:n.globalId||-999,query_id:f||-999,search_id:v||-999,keyword:g||-999,page_id:u?ze:Ge},!n.bookId){a.next=11;break}Object.assign(C,{item_id:n.bookId,book_id:n.bookId}),a.next=19;break;case 11:if(c){a.next=19;break}return a.next=14,n.getBookId();case 14:if(a.t0=a.sent,a.t0){a.next=17;break}a.t0=-999;case 17:x=a.t0,Object.assign(C,{item_id:x,book_id:x});case 19:a.t1=e,a.next="PV"===a.t1?22:"MC"===a.t1?25:"MV"===a.t1?28:"PD"===a.t1?30:32;break;case 22:return I={custom:o(o(o({},s),C),{},{category_id:n.novelScene,type:We[n.data.turn]})},n.lxSDK.pageView(Ge,I,{category:"mtnovel"}),a.abrupt("break",32);case 25:return d&&(d.oldCtx&&n.lxSDK.clearTag(d.oldCtx),n.lxSDK.setTagWithCtx(d.ctx,d.key,d.value)),n.lxSDK.moduleClick(t,Object.assign(s,C),{cid:u?ze:Ge,category:"mtnovel"}),a.abrupt("break",32);case 28:return n.lxSDK.moduleView(t,Object.assign(s,C),{cid:u?ze:Ge,category:"mtnovel"}),a.abrupt("break",32);case 30:return n.lxSDK.pageDisappear(),a.abrupt("break",32);case 32:case"end":return a.stop()}}),i)})))()},createPerformanceObserver:function(){var e=this;if(wx.getPerformance){var t=wx.getPerformance();this.performanceObserver=t.createObserver((function(t){var r=t.getEntries(),n=r.length>0?r[0]:{},a=n.startTime,i=n.name,s=n.navigationStart;e.setPointInfo("FMP","startTime",a),e.setPointInfo("before-onload","startTime",a);var d=m(),c=d.PERF_MAP,u=d.getFmpPointName;if("appLaunch"===i)e.setPointInfo("launch-FMP","startTime",a),e.setPointInfo("launch-before-onload","startTime",a);else if("route"===i){var h=u(e.novelScene),l=h.fmpPointName,p=h.pageLength,f={startTime:a,pageName:"free-novel-reader",novelScene:e.novelScene};1===p?e.perfController.setPointAndReport(l,f):(e.perfController.setPointAndReport(c.routeEnvInit,o(o({},f),{},{endTime:s}),!0),e.perfController.setPointAndReport(l,o(o({},f),{},{startTime:s})))}e.destroyObserver(["performanceObserver"])})),this.performanceObserver.observe({entryTypes:["navigation"]})}},reportMetrics:function(e){var t=this,r=m().globalApp,n=function(e){var n=t[e]||{},a=n.startTime,o=n.endTime,i=n.hasReport;if(a&&o&&!i&&T){t[e].duration=o-a;var s=(r||{}).monitor;s&&s.report&&(s.report("custom-pref",{page:T,key:e,value:t[e].duration},!0),t[e].hasReport=!0)}};Array.isArray(e)?e.forEach((function(e){return n(e)})):n(e)},triggerReportEveryTime:function(e){var t=e.detail||{},r=t.key,n=t.duration;this.reportEveryTime({key:r,duration:n})},reportEveryTime:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.key,r=e.duration,n=m(),a=n.globalApp,o=a||{},i=o.monitor;i&&i.report&&t&&r&&i.report("custom-pref",{page:T,key:t,value:r},!0)},setPointInfo:function(e,t,r){this[e]&&(this[e][t]||(this[e][t]=r))},destroyObserver:function(e){var t=this,r=["performanceObserver","canvasObserver"];e&&e.length&&(r=e),r.forEach((function(e){t[e]&&t[e].disconnect()}))},getCurrentPageUrl:function(){var e=getCurrentPages(),t=(e[e.length-1]||{}).options;return V(Le?"pages/reader/index":"plugin://novel/reader",void 0===t?{}:t)},onPullDownRefresh:function(){wx.stopPullDownRefresh&&wx.stopPullDownRefresh()},onShareAppMessage:function(){var e=this;return i(a.default.mark((function t(){var r,n,o,i,s;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.recordUserAction(),r="plugin://novel/reader?bookId=".concat(e.bookId,"&novelScene=").concat(y),e.lxSDK&&e.lxSDK.moduleView("b_group_r5f6pnss_mv",{cid:Ge,trace:{item_id:e.bookId},pageinfo:e.novelScene},{cid:"c_group_ctwekdqv",category:"group"}),t.prev=3,t.next=6,e.initNovelShareCanvas();case 6:return n=e.getCoverData(e.bookInfo),o=n.bookName,i=void 0===o?"":o,t.next=10,e.shareCanvas.getShareImageUrl(n);case 10:return s=t.sent,t.abrupt("return",e.data.isMMP?{type:1,appId:"gh_870576f3c6f9",title:"我正在看这本好书《".concat(i,"》"),path:"/free-novel/pages/jump?targetPath=".concat(encodeURIComponent(r),"&lch=").concat(P),imageUrl:s}:{title:"我正在看这本好书《".concat(i,"》"),path:"/free-novel/pages/jump?targetPath=".concat(encodeURIComponent(r),"&lch=").concat(P),imageUrl:s});case 14:return t.prev=14,t.t0=t.catch(3),t.abrupt("return",e.data.isMMP?{type:1,appId:"gh_870576f3c6f9",title:"你的好友邀请你一起阅读海量免费小说，全部免费",path:"/free-novel/pages/jump?targetPath=".concat(encodeURIComponent(r),"&lch=").concat(P),imageUrl:je}:{title:"你的好友邀请你一起阅读海量免费小说，全部免费",path:"/free-novel/pages/jump?targetPath=".concat(encodeURIComponent(r),"&lch=").concat(P),imageUrl:je});case 17:case"end":return t.stop()}}),t,null,[[3,14]])})))()},autoJumpToWelfare:function(){var e=this;return i(a.default.mark((function t(){var r,n,o,i;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,re({initPageReport:!0,CID:Ge});case 2:r=t.sent,n=r.isUserLogin,o=r.isTokenValid,n&&o?wx.navigateTo({url:B}):(i=e.selectComponent("#login-reminder"))&&i.loginAndRefresh();case 6:case"end":return t.stop()}}),t)})))()}})); 
 			}); 
	require("pages/reader/index.js");
 		global.__wxRoute = '__plugin__/wx4550a456696a513a/pages/welfareArea/detail/index';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/pages/welfareArea/detail/index.js';	define("pages/welfareArea/detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault");require("../../../@babel/runtime/helpers/Arrayincludes");var e=t(require("../../../@babel/runtime/regenerator")),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../utils/novelPage.js"),n=require("../index/utils/util.js").lxReport,o=(require("../../../utils/audio-manager/instance.js").getAudioManagerIns,require("../../../utils/audio-manager/constants.js").LISTEN_PAGE_MAP),s="".concat("https://web.meituan.com/","novel/marketing/coin/list"),r="".concat("https://web.meituan.com/","novel/marketing/withdraw/list"),l=require("../../../utils/request.js"),c=require("../index/utils/constants.js").PHONE_NUMBER,u="c_mtnovel_sl6pcggx",h="b_mtnovel_ikj3ic4l_mv",d="b_mtnovel_kw8jufj9_mv";i({data:{statusBarHeight:20,navBarHeight:44,totalHeight:64,detailType:1,hasShownAll:!1,showLoading:!0,recordList:[],failModal:!1,failModalType:"default",networkFail:!1,noData:!1,listenPageInfo:o.coinDetail,phoneNumber:c},onLoad:function(){var t=this;return a(e.default.mark((function a(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.hideShareMenu(),t.initNavBarStyle(),e.next=4,t.initNovelUserInfo();case 4:t.init();case 5:case"end":return e.stop()}}),a)})))()},onShow:function(){n(u,"PV")},init:function(){var t=this;this.getList("coinLog",1).then((function(e){t.formatUserPointLog("coinLog",e)})),n(u,"MV",h,"mtnovel")},goBack:function(){wx.navigateBack()},formatDate:function(t,e){var a=function(t){return t>9?t:"0".concat(t)},i=new Date(t),n=i.getFullYear(),o=i.getMonth()+1,s=i.getDate(),r=i.getHours(),l=i.getMinutes();return"title"===e?"".concat(n,"年").concat(o,"月"):"".concat(n,"-").concat(a(o),"-").concat(a(s)," ").concat(a(r),":").concat(a(l))},prevent:function(){},getList:function(t,e,a){var i=this;this.setData({networkFail:!1,showLoading:!0}),this[t]||(this[t]=[]);var n=this[t];if(n[a])return Promise.resolve(n[a]);this.requestFlag=!0;var o=1===e?s:r;return new Promise((function(t){l({url:o,data:{lastId:a},method:"POST",success:function(e){var a=e.data,n=a.code,o=a.data,s=[];if(0===n&&o)return(s=o).length?(s.forEach((function(t){t.createTime=i.formatDate(t.createTime)})),void t(s)):(t({}),void i.setData({noData:!0}));t({}),i.setData({networkFail:!0})},fail:function(){t({}),i.setData({networkFail:!0})}})}))},formatUserPointLog:function(t,e,a){if(this.requestFlag=!1,this.setData({showLoading:!1}),e&&e.length>0){this[t]||(this[t]=[]),this[t][a]=e;var i=(null==e?void 0:e.length)<20;this.setData({recordList:this.data.recordList.concat(e),hasShownAll:i})}else this.setData({hasShownAll:!0})},initNavBarStyle:function(){var t=this;wx.getSystemInfo({success:function(e){var a=e||{},i=a.system,n=void 0===i?"":i,o=a.statusBarHeight,s=void 0===o?20:o,r=n.includes("iOS")?44:48,l=s+r;t.setData({totalHeight:l,navBarHeight:r,statusBarHeight:s})}})},onClickFailReason:function(t){var e=(t&&t.currentTarget||{}).dataset,a=e.failCode;2===e.status&&(1280===a?this.setData({failModal:!0,failModalType:"notRealName"}):1281===a?this.setData({failModal:!0,failModalType:"statusError"}):this.setData({failModal:!0,failModalType:"default"}))},onClickTab:function(t){var e=this,a=((t&&t.currentTarget||{}).dataset||{}).detailType,i=this.data,o=i.detailType,s=i.showLoading;a===o||s||this.setData({detailType:a,recordList:[],hasShownAll:!1,showLoading:!0},(function(){wx.pageScrollTo({scrollTop:0,duration:0});var t="cashLog",i=d;1===a&&(t="coinLog",i=h),n(u,"MV",i,"mtnovel"),e.getList(t,a).then((function(a){e.formatUserPointLog(t,a)}))}))},onReachBottom:function(){var t=this,e=this.data,a=e.detailType,i=e.showLoading,n=e.hasShownAll,o=e.recordList,s="coinLog";if(!i&&(s=1===a?"coinLog":"cashLog",!this.requestFlag&&!n)){var r=o[o.length-1].id;this.getList(s,a,r).then((function(e){t.formatUserPointLog(s,e,r)}))}},clickCloseButton:function(){this.setData({failModal:!1})},retryButton:function(){var t=this,e=this.data.detailType,a="coinLog";a=1===e?"coinLog":"cashLog",this.getList(a,e).then((function(e){t.formatUserPointLog(a,e)}))},makeCall:function(){wx.makePhoneCall({phoneNumber:"95017"})},onShowToast:function(t){wx.hideLoading(),wx.hideToast(),wx.showToast({title:t,icon:"none",duration:1e3})}}); 
 			}); 
	require("pages/welfareArea/detail/index.js");
 		global.__wxRoute = '__plugin__/wx4550a456696a513a/pages/welfareArea/index/index';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/pages/welfareArea/index/index.js';	define("pages/welfareArea/index/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault")(require("../../../@babel/runtime/regenerator")),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../utils/novelPage.js"),t=require("../../../utils/constants.js").channel,a=(require("../../../utils/audio-manager/instance.js").getAudioManagerIns,require("../../../utils/audio-manager/constants.js").LISTEN_PAGE_MAP),o=require("./utils/util.js").lxReport,i=require("../../../utils/novelLogin.js").novelLogin,u="c_mtnovel_nztcclp6";r({data:{componentVisible:!1,listenPageInfo:a.welfare},onLoad:function(){var r=this;return n(e.default.mark((function n(){var a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(wx.hideShareMenu(),!t||"yx"!==t){e.next=13;break}return e.next=4,i();case 4:if(!(a=e.sent)){e.next=9;break}r.token=a,e.next=11;break;case 9:return wx.navigateBack(),e.abrupt("return");case 11:e.next=15;break;case 13:return e.next=15,r.initNovelUserInfo();case 15:r.setData({componentVisible:!0});case 16:case"end":return e.stop()}}),n)})))()},onShow:function(){o(u,"PV","","mtnovel",{custom:{org:"tab页"}})},onHide:function(){o(u,"PD","","mtnovel")},onUnload:function(){o(u,"PD","","mtnovel")},onPullDownRefresh:function(){},onShareAppMessage:function(e){var n=e||{},r=n.from,t=(n.target||{}).id;if("button"===r&&"audio-player-share"===t){var a=this.selectComponent("#audio-player");if(a);}return null},onPageScroll:function(){}}); 
 			}); 
	require("pages/welfareArea/index/index.js");
 		global.__wxRoute = '__plugin__/wx4550a456696a513a/pages/welfareArea/lite/index';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/pages/welfareArea/lite/index.js';	define("pages/welfareArea/lite/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault")(require("../../../@babel/runtime/regenerator")),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../utils/novelPage.js"),t=require("../../../utils/constants.js").channel,a=(require("../../../utils/audio-manager/instance.js").getAudioManagerIns,require("../../../utils/audio-manager/constants.js").LISTEN_PAGE_MAP),o=require("../index/utils/util.js").lxReport,i=require("../../../utils/novelLogin.js").novelLogin,u="c_mtnovel_nztcclp6";r({data:{componentVisible:!1,listenPageInfo:a.welfare},onLoad:function(r){var a=this;return n(e.default.mark((function n(){var o,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((o=r.wordIndex)&&(a.audioStartWordIndex=o||0),wx.hideShareMenu(),!t||"yx"!==t){e.next=15;break}return e.next=6,i();case 6:if(!(u=e.sent)){e.next=11;break}a.token=u,e.next=13;break;case 11:return wx.navigateBack(),e.abrupt("return");case 13:e.next=17;break;case 15:return e.next=17,a.initNovelUserInfo();case 17:a.setData({componentVisible:!0});case 18:case"end":return e.stop()}}),n)})))()},onShow:function(){o(u,"PV","","mtnovel",{custom:{org:"独立页"}})},onHide:function(){o(u,"PD","","mtnovel")},onUnload:function(){o(u,"PD","","mtnovel")},onPullDownRefresh:function(){},onShareAppMessage:function(e){var n=e||{},r=n.from,t=(n.target||{}).id;if("button"===r&&"audio-player-share"===t){var a=this.selectComponent("#audio-player");if(a);}return null},onPageScroll:function(){}}); 
 			}); 
	require("pages/welfareArea/lite/index.js");
 		global.__wxRoute = '__plugin__/wx4550a456696a513a/search/pages/search/index';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/search/pages/search/index.js';	define("search/pages/search/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../utils/searchConstant.js"),i=require("../../../utils/novelPage.js"),r=require("../../../utils/novelData.js"),o=require("../../../utils/index.js"),s=require("../../../utils/request.js"),n=require("../../../utils/util.js"),c=n.getFullPagePath,h=n.getSystemInfoSync,l=n.imageUrlFormat,d=n.formatScore,u=n.sendLxReport,g=require("../../../utils/tabManager.js").novelSwitchTab,p=require("../../utils/searchUtils.js"),v=p.getNavHeight,b=p.throttle,f=p.setHistorySearchList,y=p.setSearchFocus,m=require("../../../utils/string.js").introContentHandle,k=(require("../../../utils/audio-manager/instance.js").getAudioManagerIns,require("../../../utils/audio-manager/constants.js").LISTEN_PAGE_MAP),D=2,w=3,_="c_mtnovel_oj4m3vwk",I="b_mtnovel_4vrqfprj_mv",x="b_mtnovel_4vrqfprj_mc",L="b_mtnovel_c6wy1wx9_mv",S="b_mtnovel_j0mclcq0_mv",q="b_mtnovel_j0mclcq0_mc",R="b_mtnovel_941tn9wj_mv",P="b_mtnovel_941tn9wj_mc",C="b_mtnovel_txqagy4f_mv",V="undefined"!=typeof mmp,B=V?"/pages/reader/index":"plugin://novel/reader",O=V?"/pages/index/index":"plugin://novel/index",H=/<span.*?>/,N=/<\/span.*?>/,A=24,M=7;i({data:{navHeight:64,searchBarData:{placeholder:a.PLACEHOLDER_STR,inputValue:"",focus:!1,location:""},queryPramas:{},keyword:"",options:{},pageDataList:[],pageHeightList:[],showLoading:!0,errorPageVisible:!1,pageType:"",hasShowAll:!1,listenPageInfo:k.search},onLoad:function(e){wx.hideShareMenu();var t=o().globalApp;this.globalApp=t;var a=e.globalId,i=e.queryId,r=e.searchId,s=e.keyword,n=void 0===s?"":s,c=e.placeholder,h=void 0===c?"":c;n=decodeURIComponent(n),h=decodeURIComponent(h),this.placeholder=h,this.searchId=r,this.globalId=a,this.queryId=i||"",this.keyword=n,this.pageDataList=[],this.lxPageDataList=[],this.pageNum=0,this.totalNum=0,this.setData({keyword:n,options:e,"searchBarData.inputValue":n}),this.adapterNavigationBar(),this.searchBook(),this.lxReport("MV",R,{keyword:n,search_id:this.searchId})},onShow:function(){this.lxReport("PV","",{custom:{keyword:this.data.keyword,query_id:this.queryId,search_id:this.searchId}})},onHide:function(){this.lxReport("PD")},onUnload:function(){this.closeObserver("bookObserver"),this.closeObserver("pageObserver"),this.lxReport("PD")},onReachBottom:b((function(){this.searchBook()}),600),adapterNavigationBar:function(){var e=this;v().then((function(t){var a=(t||{}).navHeight;e.setData({navHeight:a||64})}))},onSearchBarConfirm:function(i){var r,o=i.detail,s=o.target,n=o.currentTarget,c=s.dataset.pos||n.dataset.pos;if(!("searchIcon"===c&&V)&&(this.data.searchBarData.inputValue&&(r=this.data.searchBarData.inputValue),r)){f({query:r});var h=a.LX_SEARCH_CID.SEARCH_RESULT_SEARCH_ICON_MC,l=a.LX_SEARCH_CID.searchResultPV,d={keyword:r,button_name:a.SEARCH_CLICK_POS[c],search_id:this.searchId,global_id:this.globalId},g=e({},a.LX_SEARCH_CID.searchEduPV,t(t({},d),{},{bid:h}));u({method:"MC",bid:h,valLab:d,cid:l,tag:{ctx:this,key:"mtnovel",value:g}}),this.setData({keyword:r}),this.onClickRetryBtn()}},refreshSearchResult:function(e){if(e.detail){var t=e.detail;this.setData({keyword:t,"searchBarData.inputValue":t}),this.onClickRetryBtn()}},onSearchResultFocusTap:function(){this.setData({"searchBarData.focus":!1})},onKeyInput:function(e){e.detail.value?this.setData({"searchBarData.inputValue":e.detail.value}):this.handleInputBack()},onDelInputTap:function(){this.handleInputBack()},handleInputBack:function(){y(!0),wx.navigateBack()},onSearchBarFocused:function(){this.lxReport("MV",C,{button_name:a.SEARCH_CLICK_POS.searchInput,search_id:this.searchId,keyword:this.data.keyword}),this.lxReport("MC",P,{keyword:this.data.keyword,search_id:this.searchId}),this.setData({"searchBarData.focus":!0})},searchBook:function(){var t=this,a=this.data,i=a.keyword;if(!a.hasShowAll&&!this.isReqLoading){this.isReqLoading=!0;var r=this.pageNum,o=void 0===r?0:r;s({url:"".concat("https://web.meituan.com/").concat("novel/search/searchBook"),data:{pageNum:o,queryWord:i,queryId:this.queryId,pageSize:10},method:"GET",success:function(a){if(a&&a.data){var r=a.data,s=r.code,n=r.data;if(0===s&&n){var c=n.queryId,h=void 0===c?"":c,u=n.queryRst,g=n.bookList,p=g&&g.length;if(t.queryId=h,u===D&&0===t.pageNum)t.setData({showLoading:!1,errorPageVisible:!0,pageType:"noData"},(function(){t.lxReport("MV",L,{keyword:i,query_id:h,type:"无结果",search_id:t.searchId}),t.lxReport("MV",S,{keyword:i,query_id:h})}));else if(u===w)t.setData({showLoading:!1,errorPageVisible:!0,pageType:"sensitiveWord"},(function(){t.lxReport("MV",L,{keyword:i,query_id:h,type:"敏感词"})}));else if(p>0){var v;g.forEach((function(e){e.bookName='<p class="book-title">'.concat(m(e.bookName),"</p>"),e.authorName='<p class="book-author">'.concat(m(e.authorName),"</p>");var a=t.handleIntro(e.introduction);e.introduction='<p class="book-introduction">'.concat(m(a),"</p>"),e.score=d(e.score),e.coverImageUrl=l(e.coverImageUrl,132,176)})),t.setData((e(v={showLoading:!1,hasShowAll:p<10},"pageDataList[".concat(o,"]"),g),e(v,"pageHeightList[".concat(o,"]"),"".concat(228*p,"rpx")),v),(function(){t.pageDataList[o]=g,t.updateLxPageDataList(g,o,h,t.globalId),t.totalNum+=p,t.calcPageHeight(o),t.pageNum+=1,t.initPageObserver(),t.initBookObserver()}))}else 0===t.pageNum?t.setData({showLoading:!1,errorPageVisible:!0,pageType:"noData"},(function(){t.lxReport("MV",L,{keyword:i,query_id:h,type:"无结果"}),t.lxReport("MV",S,{keyword:i,query_id:h})})):t.setData({showLoading:!1,hasShowAll:!0})}}},fail:function(){0===t.pageNum?t.setData({showLoading:!1,errorPageVisible:!0,pageType:"networkError"},(function(){t.lxReport("MV",L,{keyword:i,query_id:t.queryId||"",type:"网络异常"})})):t.setData({showLoading:!1})},complete:function(){t.isReqLoading=!1,t.setData({"searchBarData.focus":!1})}},{needCommonParam:!0})}},getSpanLength:function(e){try{if(!this.hasGetSpanLength){this.hasGetSpanLength=!0;var t=e.match(H);t&&t[0]&&t[0].length&&(A=t[0].length);var a=e.match(N);a&&a[0]&&a[0].length&&(M=a[0].length)}}catch(e){A=24,M=7}},handleIntro:function(e){try{this.getSpanLength();var t=e&&e.length,a=e.search(H),i=e.search(N),r=43+A+M,o=e.match(/<span class="highlight">(.+?)<\/span>/),s=o&&o[1],n=s&&s.length||0;if(t<=r||0===n)return e;var c=e;if(a+A+n>43){var h="...",l="";if(t-M-i<31-n){var d=r-2;l=e.slice(-d,-1)+e.slice(-1)}else{var u=a-12,g=u>0?u:0;h=u>0?h:"",l=e.slice(g)}c=h+l}return H.test(c)&&N.test(c)?c:e}catch(t){return e}},updateLxPageDataList:function(e,t,a,i){var r=this,o=this.data.keyword,s=e.map((function(e,t){var s=e.bookViewId;return{valLab:{index:r.totalNum+t,keyword:o,item_id:s,query_id:a,global_id:i||-999,search_id:r.searchId},bookViewId:s,hasReport:!1}}));this.lxPageDataList[t]=s},calcPageHeight:function(t){var a=this,i=".page-height-".concat(t),r=wx.createSelectorQuery();r.select(i).boundingClientRect(),r.exec((function(i){var r=(i||{}).height;r&&a.setData(e({},"pageHeightList[".concat(t,"]"),"".concat(r,"px")))}))},onClickBook:b((function(e){var t=((e||{}).currentTarget||{}).dataset||{},a=t.pageIndex,i=void 0===a?-1:a,o=t.cardIndex,s=void 0===o?-1:o;if(i>-1&&s>-1){var n=(this.lxPageDataList[i]||[])[s]||{},h=n.valLab,l=n.bookViewId;this.lxReport("MC",x,h,!0);var d="".concat(B).concat(B&&B.indexOf("?")>-1?"&":"?","bookId=").concat(l,"&novelScene=").concat(r.novelScene,"&globalId=").concat(this.globalId),u=c(d,{keyword:this.data.keyword,queryId:this.queryId||"",searchId:this.searchId});wx.navigateTo({url:u})}}),600),onClickStoreBtn:b((function(){this.lxReport("MC",q,{keyword:this.data.keyword,query_id:this.queryId||"",type:"无结果"},!0);var e=c(O,{novelScene:r.novelScene});g({url:e})}),600),initBookObserver:function(){var e=this;this.closeObserver("bookObserver"),this.bookObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport(),this.bookObserver.observe(".book-card-container",(function(t){if(t&&t.intersectionRatio>0){var a=t.dataset||{},i=a.pageIndex,r=void 0===i?-1:i,o=a.cardIndex,s=void 0===o?-1:o;if(r>-1&&s>-1){var n=(e.lxPageDataList[r]||[])[s]||{},c=n.valLab;n.hasReport||(e.lxReport("MV",I,c),n.hasReport=!0)}}}))},initPageObserver:function(){var t=this,a=h().windowHeight;this.closeObserver("pageObserver"),this.pageObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({top:3*a,bottom:3*a}),this.pageObserver.observe(".page-observer",(function(a){if(a){var i=a.intersectionRatio,r=(a.dataset||{}).pageIndex,o=void 0===r?-1:r;if(o>-1)if(i>0){var s=t.pageDataList[o];s&&s.length>0&&t.setData(e({},"pageDataList[".concat(o,"]"),s))}else t.setData(e({},"pageDataList[".concat(o,"]"),[]))}}))},closeObserver:function(e){this[e]&&(this[e].disconnect(),this[e]=null)},lxReport:function(a){var i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n=arguments.length>3&&void 0!==arguments[3]&&arguments[3];if(!this.lxSDK){var c=o(),h=c.lxSDK;this.lxSDK=h}var l=r.novelScene;"PV"===a?s.custom=t(t({},s.custom||{}),{},{pageinfo:l}):s.pageinfo=l;var d={cid:_,category:"mtnovel"};switch(a){case"PV":this.lxSDK.pageView(_,s,d);break;case"PD":this.lxSDK.pageDisappear(s);break;case"MV":this.lxSDK.moduleView(i,s,d);break;case"MC":n&&(this.lxSDK.clearTag(this),this.lxSDK.setTagWithCtx(this,"mtnovel",e({},_,t({bid:i},s)))),this.lxSDK.moduleClick(i,s,d)}},onClickRetryBtn:function(){var e=this;this.setData({pageDataList:[],pageHeightList:[],showLoading:!0,errorPageVisible:!1,pageType:"",hasShowAll:!1},(function(){e.pageDataList=[],e.lxPageDataList=[],e.pageNum=0,e.totalNum=0,e.searchBook()}))}}); 
 			}); 
	require("search/pages/search/index.js");
 		global.__wxRoute = '__plugin__/wx4550a456696a513a/search/pages/searchEdu/index';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx4550a456696a513a/search/pages/searchEdu/index.js';	define("search/pages/searchEdu/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var a=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../utils/searchConstant.js"),r=(require("../../../utils/audio-manager/instance.js").getAudioManagerIns,require("../../../utils/audio-manager/constants.js").LISTEN_PAGE_MAP),s=require("../../utils/searchUtils.js"),c=require("../../../utils/util.js"),i=c.sendLxReport,h=c.getFullPagePath,d=require("../../../utils/novelPage.js"),o="undefined"!=typeof mmp,u=s.setHistorySearchList,l=s.getSearchFocus,n=s.setSearchFocus,_=s.getSearchNavStatus,C=s.setSearchNavStatus;d({data:{searchBarData:{placeholder:t.PLACEHOLDER_STR,inputValue:"",focus:!1},searchId:"",options:{},listenPageInfo:r.searchEdu},onLoad:function(a){var e=a.placeholder,r=a.searchId,s=a.globalId;this.searchId=r,this.globalId=s,e?i({method:"MV",bid:t.LX_SEARCH_CID.SEARCH_EDU_REC_WORD_MV,cid:t.LX_SEARCH_CID.searchEduPV,valLab:{keyword:e,global_id:s}}):e=t.PLACEHOLDER_STR,this.placeholder=e,this.setData({"searchBarData.placeholder":e,"searchBarData.focus":!0,searchId:r,globalId:s})},onShow:function(){var a=this,e=l(),r=_();(e||r)&&setTimeout((function(){a.setData({"searchBarData.inputValue":"","searchBarData.focus":!0},(function(){e&&n(!1),r&&C(!1)}))}),500),i({method:"PV",cid:t.LX_SEARCH_CID.searchEduPV,valLab:{custom:{search_id:this.searchId}}})},onHide:function(){this.setData({"searchBarData.focus":!1}),i({method:"PD",cid:t.LX_SEARCH_CID.searchEduPV})},onKeyInput:function(a){var e=((a||{}).detail||{}).value;e&&e.trim()&&this.setData({"searchBarData.inputValue":e.trim()})},onSearchBarConfirm:function(r){var s=r.detail,c=s.target,d=s.currentTarget,l=c.dataset.pos||d.dataset.pos;if(!("searchIcon"===l&&o)){var n,_=this.data.searchBarData,C=_.placeholder,E=_.inputValue;if(E?n=E:C&&C!==t.PLACEHOLDER_STR&&(n=C),n){u({query:n});var I=t.LX_SEARCH_CID.searchEduSearchIconMC,D={keyword:n,button_name:t.SEARCH_CLICK_POS[l],search_id:this.searchId,global_id:this.globalId},S={ctx:this,key:"mtnovel",value:a({},t.LX_SEARCH_CID.searchEduPV,e(e({},D),{},{bid:I}))};i({method:"MC",bid:I,valLab:D,cid:t.LX_SEARCH_CID.searchEduPV,tag:S});var L=o?t.PAGE_PATH.result:t.PAGE_PATH.wxSearchResult,b=this.placeholder||"",R=h(L,{keyword:encodeURIComponent(n),searchId:this.searchId,placeholder:encodeURIComponent(b)});wx.navigateTo({url:R})}else wx.showToast({title:"请输入要查找的信息",icon:"none",duration:2e3})}},onDelInputTap:function(){i({method:"MC",bid:t.LX_SEARCH_CID.searchBarDeleteIconMC,valLab:{keyword:this.data.searchBarData.inputValue},cid:t.LX_SEARCH_CID.searchEduPV}),this.setData({"searchBarData.inputValue":"","searchBarData.focus":!0})},onSearchBarFocused:function(){this.data.searchBarData.focus||this.setData({"searchBarData.focus":!0}),i({method:"MV",bid:t.LX_SEARCH_CID.searchBarDeleteIconMV,cid:t.LX_SEARCH_CID.searchEduPV}),i({method:"MV",bid:t.LX_SEARCH_CID.searchEduSearchIconMV,cid:t.LX_SEARCH_CID.searchEduPV,valLab:{button_name:t.SEARCH_CLICK_POS.searchInput,search_id:this.searchId,global_id:this.globalId}});var r={keyword:this.data.searchBarData.placeholder,search_id:this.searchId},s=a({},t.LX_SEARCH_CID.searchEduPV,e(e({},r),{},{bid:t.LX_SEARCH_CID.searchEduSearchBarMC}));i({method:"MC",bid:t.LX_SEARCH_CID.searchEduSearchBarMC,cid:t.LX_SEARCH_CID.searchEduPV,valLab:r,tag:{ctx:this,key:"mtnovel",value:s}})},clickLabelItem:function(r){var s=r.detail||{},c=s.bid,h=s.reportParams,d=void 0===h?{}:h,o=a({},t.LX_SEARCH_CID.searchEduPV,e(e({},d),{},{bid:c}));c&&i({method:"MC",bid:c,valLab:d,tag:{ctx:this,key:"mtnovel",value:o},cid:t.LX_SEARCH_CID.searchEduPV})}}); 
 			}); 
	require("search/pages/searchEdu/index.js");
 	
			;global.publishDomainComponents({"plugin://wx4550a456696a513a/book-feed":"plugin-private://wx4550a456696a513a/components/public/book-feed/index","plugin://wx4550a456696a513a/recommend-for-entertainment":"plugin-private://wx4550a456696a513a/components/public/recommend-for-entertainment/index","plugin://wx4550a456696a513a/novel-mine":"plugin-private://wx4550a456696a513a/components/public/novel-mine/index","plugin://wx4550a456696a513a/index":"plugin-private://wx4550a456696a513a/pages/index/index","plugin://wx4550a456696a513a/bookShelf":"plugin-private://wx4550a456696a513a/pages/bookShelf/index","plugin://wx4550a456696a513a/bookHistory":"plugin-private://wx4550a456696a513a/pages/bookHistory/index","plugin://wx4550a456696a513a/bookHighScore":"plugin-private://wx4550a456696a513a/pages/bookHighScore/index","plugin://wx4550a456696a513a/reader":"plugin-private://wx4550a456696a513a/pages/reader/index","plugin://wx4550a456696a513a/inform":"plugin-private://wx4550a456696a513a/pages/inform/index","plugin://wx4550a456696a513a/changeTaste":"plugin-private://wx4550a456696a513a/pages/changeTaste/index","plugin://wx4550a456696a513a/searchEdu":"plugin-private://wx4550a456696a513a/search/pages/searchEdu/index","plugin://wx4550a456696a513a/search":"plugin-private://wx4550a456696a513a/search/pages/search/index","plugin://wx4550a456696a513a/welfareArea/index":"plugin-private://wx4550a456696a513a/pages/welfareArea/index/index","plugin://wx4550a456696a513a/welfareArea/detail":"plugin-private://wx4550a456696a513a/pages/welfareArea/detail/index","plugin://wx4550a456696a513a/welfareArea/lite":"plugin-private://wx4550a456696a513a/pages/welfareArea/lite/index",});
				module.exports = function() {
		return require('export.js')
	}
			});
	requirePlugin("plugin://wx4550a456696a513a");
/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx99=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx99 || [];
__WXML_GLOBAL__.ops_set.$gwx99=z;
__WXML_GLOBAL__.ops_init.$gwx99=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx99";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx99();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("free-novel/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../@babel/runtime/helpers/interopRequireWildcard").default,r=(0,require("../@babel/runtime/helpers/interopRequireDefault").default)(require("../npm/@mtfe/mt-weapp-event/lib/index.js")),t=e(require("../utils/pt-report")),n=require("../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("free-novel",{privacyMode:!1}),i=require("../npm/@analytics/wechat-sdk/lib/index.js"),o=require("../npm/@dp/owl-wxapp/es6/index.js").owl,u=require("../npm/@mtfe/mt-weapp-city/index.js"),p={base64:require("../npm/crypto-js/enc-base64.js"),utf8:require("../npm/crypto-js/enc-utf8.js")},s=require("../npm/@mtfe/wx-rc-finger/dist/finger.js"),l=require("./utils/performance"),a=l.NovelPerf,m=l.PERF_MAP,c=l.getFmpPointName,f=getApp();module.exports={wx:n,lxSDK:i,owl:o,cyptJS:p,fingerSDK:s,globalApp:f,getTokenInWx:function(){var e=f.globalData.token;return e?Promise.resolve(e):f.silentLogin().then((function(e){var r=(e||{}).token;return Promise.resolve(r)})).catch((function(){return Promise.resolve()}))},getTokenSilentInWx:function(){return f.getAuthInfo()},reLoginInWx:function(){return f.silentLogin().then((function(e){var r=e.token;return r?Promise.resolve(r):Promise.resolve()})).catch((function(){return Promise.resolve()}))},ptReport:t,event:r.default,citySDK:u,NovelPerf:a,PERF_MAP:m,getFmpPointName:c};
},{isPage:false,isComponent:false,currentFile:'free-novel/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("free-novel/utils/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").wx;module.exports={globalApp:getApp(),wx:e};
},{isPage:false,isComponent:false,currentFile:'free-novel/utils/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("free-novel/utils/performance.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/typeof"),n=require("../../@babel/runtime/helpers/classCallCheck"),t=require("../../@babel/runtime/helpers/createClass"),o=require("../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js"),i={launchEnvInit:"free-novel-launch-env-init",launchPageFmp:"free-novel-launch-page-fmp",get routeEnvInit(){var e="free-novel-route-env-init",n=getCurrentPages();n.length>1&&(n[n.length-2]||(e="".concat(e,"-innner")));return e},get routePageFmp(){var e="free-novel-route-page-fmp",n=getCurrentPages();n.length>1&&(n[n.length-2]||(e="".concat(e,"-innner")));return e},launchAdEnvInit:"free-novel-launch-ad-env-init",launchAdMiddleCost:"free-novel-launch-ad-middle-cost",launchAdPageFmp:"free-novel-launch-ad-Page-fmp",launchCrossEnvInit:"free-novel-launch-cross-env-init",launchCrossMiddleCost:"free-novel-launch-cross-middle-cost",launchCrossPageFmp:"free-novel-launch-cross-Page-fmp",adNovelScenes:["0207","0212"]},r=function(){function i(e){n(this,i),this.points={};var t=(e||{}).pointNameArr;this.initPoint(t)}return t(i,[{key:"initPoint",value:function(e){var n=this;Array.isArray(e)&&e.forEach((function(e){n.points[e]={hasReported:!1}}))}},{key:"setPoint",value:function(n,t){var o=arguments.length>2&&void 0!==arguments[2]&&arguments[2];if("string"==typeof n&&"object"===e(this.points[n])&&"object"===e(t)){var i=this.points[n].hasReported,r=void 0!==i&&i;o&&r||Object.assign(this.points[n],t)}}},{key:"addPoint",value:function(n){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=t.forceReport,r=void 0!==i&&i,a="string"==typeof n?this.points[n]:void 0;if("object"===e(a)&&o.metrics){var s=a||{},l=s.startTime,c=s.endTime;isNaN(l)||isNaN(c)||(o.metrics.add(n,{pageName:a.pageName||"free-novel",key:n,value:c-l,novelScene:a.novelScene||"unknown"}),a.hasReported=!0,r&&this.forceReport())}}},{key:"setPointAndReport",value:function(n,t){var o=arguments.length>2&&void 0!==arguments[2]&&arguments[2];if("string"==typeof n&&"object"===e(this.points[n])){var i=this.points[n].hasReported,r=void 0!==i&&i;o&&r||(this.setPoint(n,t,o),this.addPoint(n,{forceReport:!0}))}}},{key:"forceReport",value:function(){try{o.metrics&&o.metrics.tools&&"function"==typeof o.metrics.tools.forceReport&&o.metrics.tools.forceReport()}catch(e){}}}]),i}();module.exports={NovelPerf:r,PERF_MAP:i,getMiddlePointName:function(e){return i.adNovelScenes.includes(e)?{envInitName:i.launchAdEnvInit,middleCost:i.launchAdMiddleCost}:{envInitName:i.launchCrossEnvInit,middleCost:i.launchCrossMiddleCost}},getFmpPointName:function(e){var n=getCurrentPages(),t=Array.isArray(n)&&n.length;return{fmpPointName:1===t?i.adNovelScenes.includes(e)?i.launchAdPageFmp:i.launchCrossPageFmp:i.routePageFmp,pageLength:t}}};
},{isPage:false,isComponent:false,currentFile:'free-novel/utils/performance.js'});$gwx99_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx99_XC_0 || [];
function gz$gwx99_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx99_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx99_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx99_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx99_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx99_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx99_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx99_XC_0=true;
var x=['./free-novel/pages/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx99_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx99_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx99_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['free-novel/pages/index.wxml'] = [$gwx99_XC_0, './free-novel/pages/index.wxml'];else __wxAppCode__['free-novel/pages/index.wxml'] = $gwx99_XC_0( './free-novel/pages/index.wxml' );
	;__wxRoute = "free-novel/pages/index";__wxRouteBegin = true;__wxAppCurrentFile__="free-novel/pages/index.js";define("free-novel/pages/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").wx;(0,require("../../npm/@mtfe/archer/dist/es6/index.js").page)({onLoad:function(){},goToNovel:function(){e.navigateTo({url:"plugin://novel/reader?bookId=261938"})},goToNovel2:function(){e.navigateTo({url:"plugin://novel/reader?bookId=261955"})},goToIndex:function(){e.navigateTo({url:"plugin://novel/index"})}});
},{isPage:true,isComponent:true,currentFile:'free-novel/pages/index.js'});require("free-novel/pages/index.js");$gwx99_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx99_XC_1 || [];
function gz$gwx99_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx99_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx99_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx99_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx99_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx99_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx99_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx99_XC_1=true;
var x=['./free-novel/pages/jump.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx99_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx99_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx99_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['free-novel/pages/jump.wxml'] = [$gwx99_XC_1, './free-novel/pages/jump.wxml'];else __wxAppCode__['free-novel/pages/jump.wxml'] = $gwx99_XC_1( './free-novel/pages/jump.wxml' );
	;__wxRoute = "free-novel/pages/jump";__wxRouteBegin = true;__wxAppCurrentFile__="free-novel/pages/jump.js";define("free-novel/pages/jump.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/typeof"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,o=require("../../npm/@mtfe/archer/dist/es6/index.js").page,i=require("../util.js"),a=i.owl,s=i.lxSDK,c=require("../utils/performance"),p=c.NovelPerf,l=c.getMiddlePointName,g=getApp(),m="c_mtnovel_eshe8a89",d=function(e){try{return JSON.stringify(e)}catch(e){return"数据异常，JSON.stringify处理失败"}};o({data:{showInfo:!1,loginStatus:"点击阅读免费小说"},onLoad:function(o){var i=this;return t(e().mark((function t(){var a,c,u,f,h,v,y;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n.showLoading({title:"正在加载小说"}),a=(o||{}).targetPath,i.targetPath=decodeURIComponent(a),i.novelScene=i.getNovelScene(i.targetPath),i.middlePointName=l(i.novelScene),c=i.middlePointName,u=c.envInitName,f=c.middleCost,i.reportParams={},i.didReportMV=!1,i.perfController=new p({pointNameArr:[u,f]}),i.createPerformanceObserver(),h="string"==typeof i.targetPath?i.targetPath:"",i.pageType=h.includes("reader")?"投放阅读器":"投放书城",s.pageView(m,{custom:{type:i.pageType,pageinfo:i.novelScene}},{category:"mtnovel"}),v="string"==typeof i.targetPath?i.targetPath.match(/bookId=(\d+)&/):[],y=Array.isArray(v)&&v.length>1?v[1]:"noBookId",i.reportCustomOnce("free_novel_jump_pv",{targetPath:y,novelScene:i.novelScene}),!h.includes("reader")){e.next=20;break}return n.hideLoading(),i.goToNovel({fromType:"nonLogin"}),e.abrupt("return");case 20:g.login().then((function(){n.hideLoading();var e="function"==typeof getCurrentPages&&getCurrentPages();Array.isArray(e)&&1===e.length&&(i.reportLoginEnd(),i.didReportMV=!0,s.moduleView("b_mtnovel_m0eyqr0j_mv",{type:i.pageType,pageinfo:i.novelScene,status:0},{cid:m,category:"mtnovel"}),i.goToNovel({fromType:"silentLogin"}))})).catch((function(e){n.hideLoading(),i.setData({showInfo:!0});var t="object"===r(e)?e:{},o=t.code,a=t.errCode,c=t.errType,p=t.desc,l=t.msg;i.errorReport({sec_category:"免费小说-小程序外投中间页-登录异常",content:d({code:o,errCode:a,errType:c,desc:p,msg:l})}),i.reportLoginEnd(),i.didReportMV=!0,s.moduleView("b_mtnovel_m0eyqr0j_mv",{type:i.pageType,pageinfo:i.novelScene,status:2},{cid:m,category:"mtnovel"})}));case 21:case"end":return e.stop()}}),t)})))()},onShow:function(){(this.pageIsHidden=!1,this.showTime&&this.showTime>=1)&&(g.globalData.token?(this.goToNovel({fromType:"pageLogin"}),this.setData({showInfo:!1})):this.setData({showInfo:!0}));this.showTime=this.showTime?this.showTime+1:1},onHide:function(){this.pageIsHidden=!0,isNaN(this.pageHideTimestamp)&&!this.didReportMV&&(this.pageHideTimestamp=Date.now())},getNovelScene:function(e){if("string"==typeof e){var r=e.match(/novelScene=(\d+)/);return Array.isArray(r)&&r[1]?r[1]:""}return""},goToNovel:function(e){var r=this,t=(e||{}).fromType,o={fromType:t=t||"userLogin",novelScene:this.novelScene,pageIsHidden:this.pageIsHidden};this.reportCustomOnce("free_novel_jump_login",o),n.redirectTo({url:this.targetPath,success:function(){r.reportCustomOnce("free_novel_jump_login_success",o)},fail:function(e){r.setData({showInfo:!0}),r.reportCustomOnce("free_novel_jump_login_fail",o),r.errorReport({sec_category:"免费小说-小程序外投中间页-跳转小说失败",content:d({targetPath:r.targetPath,pageIsHidden:r.pageIsHidden,fromType:t,err:e})}),n.showToast({title:"跳转失败，请稍后再试~",icon:"none"})}})},errorReport:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.sec_category,t=e.content;a&&a.error&&a.error.pushError&&a.error.pushError({sec_category:r,content:t,category:"jsError",level:"info",pageUrl:this.getCurrentPageUrl()},!0)},getCurrentPageUrl:function(){var e=getCurrentPages(),r=(e[e.length-1]||{}).options;return function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},t=e,n=Object.keys(r);if(n.length>0){var o=!0;n.forEach((function(e){t="".concat(t+(o?"?":"&")+e,"=").concat(r[e]),o=!1}))}return t}("free-novel/pages/jump",void 0===r?{}:r)},reportCustomOnce:function(e,r){e&&(this.reportParams[e]||(a&&"function"==typeof a.setMetric&&a.setMetric(e,1,r),this.reportParams[e]=!0))},createPerformanceObserver:function(){var e=this;if(n.getPerformance){var r=n.getPerformance();this.performanceObserver=r.createObserver((function(r){var t,n,o=r.getEntries();Array.isArray(o)&&o.forEach((function(e){var r=e||{},o=r.startTime,i=r.name,a=r.moduleName;"appLaunch"===i?n=o:"evaluateScript"===i&&"string"==typeof a&&a.includes("free-novel")&&isNaN(t)&&(t=o)}));var i=e.middlePointName,a=i.envInitName,s=i.middleCost;e.perfController.setPointAndReport(a,{pageName:"free-novel-jump",novelScene:e.novelScene,startTime:n,endTime:t}),e.perfController.setPointAndReport(s,{pageName:"free-novel-jump",startTime:t,novelScene:e.novelScene}),e.performanceObserver.disconnect()})),this.performanceObserver.observe({entryTypes:["navigation","script"]})}},reportLoginEnd:function(){var e=this.middlePointName.middleCost;this.perfController.setPointAndReport(e,{endTime:Date.now()})},onUnload:function(){this.performanceObserver&&this.performanceObserver.disconnect()}});
},{isPage:true,isComponent:true,currentFile:'free-novel/pages/jump.js'});require("free-novel/pages/jump.js");$gwx99_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx99_XC_2 || [];
function gz$gwx99_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx99_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx99_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx99_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx99_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx99_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx99_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx99_XC_2=true;
var x=['./free-novel/pages/login.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx99_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx99_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx99_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['free-novel/pages/login.wxml'] = [$gwx99_XC_2, './free-novel/pages/login.wxml'];else __wxAppCode__['free-novel/pages/login.wxml'] = $gwx99_XC_2( './free-novel/pages/login.wxml' );
	;__wxRoute = "free-novel/pages/login";__wxRouteBegin = true;__wxAppCurrentFile__="free-novel/pages/login.js";define("free-novel/pages/login.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,i=require("../../npm/@mtfe/archer/dist/es6/index.js").page,e=getApp();i({data:{info:{title:"完成登录以获得更好的免费小说体验哦😁",tip:"若未完成登录，请点击按钮重试",btnText:"登录"},showInfo:!0,loginStatus:"登录中..."},onLoad:function(t){var i=t.pagePath;this.pagePath=i?decodeURIComponent(i):"",this.login()},onShow:function(){var i=this;this.showTime&&this.showTime>=1&&(e.globalData.token?this.setData({showInfo:!1,loginStatus:"已登录"},(function(){t.redirectTo({url:i.pagePath})})):this.setData({showInfo:!0}));this.showTime=this.showTime?this.showTime+1:1},login:function(){e.login()}});
},{isPage:true,isComponent:true,currentFile:'free-novel/pages/login.js'});require("free-novel/pages/login.js");